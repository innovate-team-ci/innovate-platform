-- ============================================================================
-- Innovate - 2/3 : règles métier côté base + sécurité par ligne (RLS)
-- Principe : le navigateur n’est jamais cru sur parole. Les plafonds des formules, la validation
-- des paiements, la publication des offres et les droits sur les profils sont appliqués
-- ICI, pas seulement dans l'interface. Ce fichier peut être rejoué : il remplace les
-- fonctions, déclencheurs et règles qu'il définit.
-- ============================================================================

-- 0. Repartir d'un ensemble de règles propre (rejouable)
do $$
declare r record;
begin
  for r in select schemaname, tablename, policyname from pg_policies where schemaname = 'public' loop
    execute format('drop policy %I on %I.%I', r.policyname, r.schemaname, r.tablename);
  end loop;
end $$;

-- ---------------------------------------------------------------------------
-- 1. Fonctions d'aide (security definer : elles lisent les tables sans être bloquées par la RLS)
-- ---------------------------------------------------------------------------
create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.profiles p
                 where p.id = auth.uid() and p.role = 'super_admin' and p.account_status = 'active');
$$;

create or replace function public.has_role(p_role text) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.profiles p
                 where p.id = auth.uid() and p.role = p_role and p.account_status = 'active');
$$;

create or replace function public.setting(p_key text, p_default text default '') returns text
language sql stable security definer set search_path = '' as $$
  select coalesce((select s.setting_value from public.app_settings s where s.setting_key = p_key), p_default);
$$;

-- Les abonnements sont-ils appliqués ? (même règle que inv_paywall_active du site PHP)
create or replace function public.paywall_active() returns boolean
language sql stable security definer set search_path = '' as $$
  select public.setting('paywall_enabled', '1') <> '0'
     and exists (select 1 from public.plans p
                 where p.is_active and p.code <> 'free_trial'
                   and (p.price_week > 0 or p.price_month > 0 or p.price_year > 0));
$$;

-- Niveau d'un compte : 0 gratuit, 1 Essentiel / Entreprise, 2 Premium / Entreprise Premium.
-- Source : admin, paid (formule active), trial (essai), launch (paiements pas ouverts), free.
create or replace function public.account_tier(p_user uuid)
returns table (tier_rank integer, tier_source text, tier_period text)
language plpgsql stable security definer set search_path = '' as $$
declare p public.profiles;
begin
  select * into p from public.profiles where id = p_user;
  if not found then return query select 0, 'free'::text, null::text; return; end if;
  if p.role = 'super_admin' then return query select 2, 'admin'::text, null::text; return; end if;
  if p.subscription_status = 'active' and p.plan_code in ('starter','professional','business','business_plus')
     and (p.plan_ends_at is null or p.plan_ends_at > now()) then
    return query select case when p.plan_code in ('professional','business_plus') then 2 else 1 end,
                        'paid'::text, coalesce(p.plan_period, 'month');
    return;
  end if;
  if p.trial_ends_at is not null and p.trial_ends_at > now() then
    return query select 1, 'trial'::text, null::text; return;
  end if;
  if not public.paywall_active() then return query select 1, 'launch'::text, null::text; return; end if;
  return query select 0, 'free'::text, null::text;
end $$;

-- Droits d'un recruteur (null = illimité, 0 = aucun), lus dans la table des formules.
create or replace function public.recruiter_limits(p_user uuid)
returns table (max_offers integer, max_contacts integer, max_visible_apps integer, tier_rank integer)
language plpgsql stable security definer set search_path = '' as $$
declare t record; pl public.plans; v_code text;
begin
  select * into t from public.account_tier(p_user);
  v_code := case t.tier_rank when 2 then 'business_plus' when 1 then 'business' else 'free_recruiter' end;
  select * into pl from public.plans where code = v_code;
  if found then
    return query select pl.max_offers, pl.max_contacts, pl.max_visible_apps, t.tier_rank;
  else
    return query select case t.tier_rank when 0 then 1 when 1 then 5 else null end,
                        case t.tier_rank when 0 then 0 when 1 then 5 else 25 end,
                        case t.tier_rank when 0 then 5 else null end, t.tier_rank;
  end if;
end $$;

-- Niveau du compte connecté (utilisé par les règles d'accès, qui s'exécutent avec les droits de l'appelant).
create or replace function public.my_tier_rank() returns integer
language sql stable security definer set search_path = '' as $$
  select t.tier_rank from public.account_tier(auth.uid()) t;
$$;

create or replace function public.org_is_verified(p_user uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.organizations o where o.owner_id = p_user and o.status = 'verified');
$$;

create or replace function public.offers_in_use(p_user uuid) returns integer
language sql stable security definer set search_path = '' as $$
  select count(*)::int from public.job_offers o where o.employer_id = p_user and o.status in ('published','pending');
$$;

create or replace function public.contacts_in_use(p_user uuid) returns integer
language sql stable security definer set search_path = '' as $$
  select count(*)::int from public.contact_requests c where c.user_id = p_user and c.created_at > now() - interval '30 days';
$$;

-- Candidature visible par le recruteur connecté ? Formule Gratuit : seulement les N premières par offre.
create or replace function public.application_visible(p_app bigint) returns boolean
language plpgsql stable security definer set search_path = '' as $$
declare a public.job_applications; v_emp uuid; v_lim integer; v_pos integer;
begin
  select * into a from public.job_applications where id = p_app;
  if not found then return false; end if;
  select o.employer_id into v_emp from public.job_offers o where o.id = a.offer_id;
  if v_emp is distinct from auth.uid() then return false; end if;
  select l.max_visible_apps into v_lim from public.recruiter_limits(auth.uid()) l;
  if v_lim is null then return true; end if;
  select count(*)::int into v_pos from public.job_applications x
   where x.offer_id = a.offer_id and (x.created_at, x.id) <= (a.created_at, a.id);
  return v_pos <= v_lim;
end $$;

-- Ce candidat a-t-il postulé à une offre de moi, et la candidature m'est-elle visible ?
create or replace function public.can_see_applicant(p_user uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from public.job_applications a join public.job_offers o on o.id = a.offer_id
    where a.user_id = p_user and o.employer_id = auth.uid() and public.application_visible(a.id));
$$;

-- Nom public d'un talent : « Prénom I. » ou le nom complet (même règle que talent_public_name du PHP).
create or replace function public.display_name(p_name text, p_mode text) returns text
language sql immutable set search_path = '' as $$
  select case
    when p_mode = 'full' then p_name
    else (regexp_split_to_array(btrim(p_name), '\s+'))[1]
         || case when cardinality(regexp_split_to_array(btrim(p_name), '\s+')) > 1
                 then ' ' || upper(left((regexp_split_to_array(btrim(p_name), '\s+'))[cardinality(regexp_split_to_array(btrim(p_name), '\s+'))], 1)) || '.'
                 else '' end
  end;
$$;

-- Fonctions internes (jamais appelables depuis le navigateur)
create or replace function public.push_notification(p_user uuid, p_title text, p_body text, p_kind text, p_link text)
returns void language sql security definer set search_path = '' as $$
  insert into public.user_notifications (user_id, title, body, kind, link)
  values (p_user, left(p_title, 180), p_body, coalesce(p_kind, 'info'), p_link);
$$;

create or replace function public.notify_admins(p_title text, p_body text, p_link text) returns void
language sql security definer set search_path = '' as $$
  insert into public.user_notifications (user_id, title, body, kind, link)
  select p.id, left(p_title, 180), p_body, 'admin', p_link
  from public.profiles p where p.role = 'super_admin' and p.account_status = 'active';
$$;

create or replace function public.log_audit(p_type text, p_desc text, p_target uuid, p_meta jsonb) returns void
language sql security definer set search_path = '' as $$
  insert into public.audit_events (actor_user_id, event_type, description, target_user_id, metadata)
  values (auth.uid(), p_type, left(p_desc, 255), p_target, p_meta);
$$;

-- ---------------------------------------------------------------------------
-- 2. Déclencheurs
-- ---------------------------------------------------------------------------
create or replace function public.touch_updated_at() returns trigger language plpgsql set search_path = '' as $$
begin new.updated_at := now(); return new; end $$;

do $$
declare t text;
begin
  foreach t in array array['workspaces','user_profiles','organizations','job_offers','job_applications',
                           'plans','talent_profiles','contact_requests','news_posts'] loop
    execute format('drop trigger if exists trg_touch on public.%I', t);
    execute format('create trigger trg_touch before update on public.%I for each row execute function public.touch_updated_at()', t);
  end loop;
end $$;

-- 2.1 Création d'un compte Supabase Auth -> profil + essai. Le rôle « super_admin » ne peut JAMAIS venir du navigateur.
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = '' as $$
declare v_role text; v_name text; v_days integer; v_raw text;
begin
  if public.setting('registration_open', '1') = '0' then
    raise exception 'registration_closed' using errcode = 'P0001';
  end if;
  v_role := case when new.raw_user_meta_data ->> 'role' = 'recruiter' then 'recruiter' else 'candidate' end;
  v_name := left(coalesce(nullif(btrim(new.raw_user_meta_data ->> 'name'), ''), nullif(split_part(coalesce(new.email, ''), '@', 1), ''), 'Utilisateur'), 80);
  v_raw  := public.setting('trial_days', '7');
  v_days := case when v_raw ~ '^[0-9]{1,3}$' then greatest(1, least(90, v_raw::int)) else 7 end;
  insert into public.profiles (id, email, name, role, trial_started_at, trial_ends_at)
  values (new.id, new.email, v_name, v_role, now(), now() + make_interval(days => v_days))
  on conflict (id) do nothing;
  insert into public.user_profiles (user_id) values (new.id) on conflict (user_id) do nothing;
  return new;
end $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

create or replace function public.sync_user_email() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  update public.profiles set email = new.email where id = new.id and email is distinct from new.email;
  return new;
end $$;

drop trigger if exists on_auth_user_email_changed on auth.users;
create trigger on_auth_user_email_changed after update of email on auth.users
  for each row execute function public.sync_user_email();

-- 2.2 Un utilisateur ne peut changer que son nom : jamais son rôle, sa formule, son essai ou son statut.
create or replace function public.protect_profile() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null or public.is_admin() then return new; end if;   -- service, éditeur SQL ou admin
  if new.id is distinct from old.id or new.legacy_id is distinct from old.legacy_id
     or new.email is distinct from old.email or new.role is distinct from old.role
     or new.account_status is distinct from old.account_status or new.created_at is distinct from old.created_at
     or new.last_login_at is distinct from old.last_login_at
     or new.trial_started_at is distinct from old.trial_started_at or new.trial_ends_at is distinct from old.trial_ends_at
     or new.plan_code is distinct from old.plan_code or new.subscription_status is distinct from old.subscription_status
     or new.plan_ends_at is distinct from old.plan_ends_at or new.plan_period is distinct from old.plan_period then
    raise exception 'protected_columns' using errcode = '42501';
  end if;
  return new;
end $$;

drop trigger if exists trg_protect_profile on public.profiles;
create trigger trg_protect_profile before update on public.profiles
  for each row execute function public.protect_profile();

-- 2.3 Offres : publication soumise à validation, organisation vérifiée, plafond d'offres actives.
create or replace function public.guard_job_offer() returns trigger
language plpgsql security definer set search_path = '' as $$
declare v_auto boolean; v_lim integer; v_live_old boolean;
begin
  if auth.uid() is null or public.is_admin() or current_setting('innovate.skip_guard', true) = '1' then return new; end if;
  if not public.has_role('recruiter') then raise exception 'forbidden' using errcode = '42501'; end if;
  v_auto := public.setting('offers_auto_publish', '0') = '1';

  if tg_op = 'INSERT' then
    new.employer_id := auth.uid(); new.source := 'recruiter'; new.views := 0;
    new.review_note := null; new.published_at := null;
    select o.id, o.name into new.org_id, new.company from public.organizations o where o.owner_id = auth.uid();
    if new.org_id is null then raise exception 'organization_required' using errcode = 'P0001'; end if;
    v_live_old := false;
  else
    if new.employer_id <> old.employer_id then raise exception 'forbidden' using errcode = '42501'; end if;
    new.source := old.source; new.views := old.views; new.org_id := old.org_id;
    new.review_note := old.review_note; new.published_at := old.published_at;
    v_live_old := old.status in ('published','pending');
    if new.status = 'rejected' and old.status <> 'rejected' then raise exception 'invalid_status' using errcode = 'P0001'; end if;
    if new.status = 'draft' and old.status <> 'draft' then raise exception 'invalid_status' using errcode = 'P0001'; end if;
  end if;

  if new.status in ('published','pending') then
    if not public.org_is_verified(auth.uid()) then raise exception 'organization_not_verified' using errcode = 'P0001'; end if;
    if not v_live_old then
      select l.max_offers into v_lim from public.recruiter_limits(auth.uid()) l;
      if v_lim is not null and public.offers_in_use(auth.uid()) >= v_lim then
        raise exception 'offer_limit_reached' using errcode = 'P0001';
      end if;
    end if;
    new.status := case when v_auto then 'published' else 'pending' end;   -- une offre envoyée ou modifiée est relue
    new.review_note := null;
    if new.status = 'published' then new.published_at := coalesce(new.published_at, now()); end if;
  elsif new.status not in ('draft','closed','rejected') then
    raise exception 'invalid_status' using errcode = 'P0001';
  end if;
  return new;
end $$;

drop trigger if exists trg_guard_offer on public.job_offers;
create trigger trg_guard_offer before insert or update on public.job_offers
  for each row execute function public.guard_job_offer();

create or replace function public.after_offer_pending() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if new.status = 'pending' and (tg_op = 'INSERT' or old.status is distinct from 'pending') then
    perform public.notify_admins('Offre à valider : ' || left(new.title, 150), new.company, '/admin/offres?statut=pending');
  end if;
  return new;
end $$;

drop trigger if exists trg_offer_pending on public.job_offers;
create trigger trg_offer_pending after insert or update of status on public.job_offers
  for each row execute function public.after_offer_pending();

-- 2.4 Candidatures
create or replace function public.guard_application() returns trigger
language plpgsql security definer set search_path = '' as $$
declare v_rank integer;
begin
  if auth.uid() is null or public.is_admin() then return new; end if;
  if tg_op = 'INSERT' then
    if not public.has_role('candidate') then raise exception 'forbidden' using errcode = '42501'; end if;
    new.user_id := auth.uid(); new.status := 'submitted';
    if not exists (select 1 from public.job_offers o where o.id = new.offer_id and o.status = 'published') then
      raise exception 'offer_not_open' using errcode = 'P0001';
    end if;
  else   -- seul le recruteur de l'offre peut modifier une candidature, et seulement son statut
    if new.offer_id <> old.offer_id or new.user_id <> old.user_id or new.created_at <> old.created_at
       or new.cover_letter is distinct from old.cover_letter or new.cv_document is distinct from old.cv_document then
      raise exception 'protected_columns' using errcode = '42501';
    end if;
    if new.status = 'submitted' and old.status <> 'submitted' then raise exception 'invalid_status' using errcode = 'P0001'; end if;
    if new.status in ('shortlisted','interview','accepted') then   -- présélection, entretien, retenue : formule Entreprise
      select l.tier_rank into v_rank from public.recruiter_limits(auth.uid()) l;
      if v_rank < 1 then raise exception 'plan_required' using errcode = 'P0001'; end if;
    end if;
  end if;
  return new;
end $$;

drop trigger if exists trg_guard_application on public.job_applications;
create trigger trg_guard_application before insert or update on public.job_applications
  for each row execute function public.guard_application();

create or replace function public.after_application() returns trigger
language plpgsql security definer set search_path = '' as $$
declare o public.job_offers; t record; v_label text;
begin
  select * into o from public.job_offers where id = new.offer_id;
  if tg_op = 'INSERT' then
    perform public.push_notification(o.employer_id, 'Nouvelle candidature', o.title, 'application', '/recruteur/candidatures');
  elsif new.status is distinct from old.status then
    select * into t from public.account_tier(new.user_id);
    if t.tier_rank >= 1 and t.tier_source <> 'trial' then   -- notifications de statut : Essentiel et au-dessus
      v_label := case new.status when 'reviewing' then 'En cours d’examen' when 'shortlisted' then 'Présélectionnée'
                 when 'interview' then 'Entretien' when 'accepted' then 'Retenue' when 'rejected' then 'Non retenue' else new.status end;
      perform public.push_notification(new.user_id, 'Votre candidature a évolué', o.title || ' : ' || v_label, 'status', '/candidat/candidatures');
    end if;
  end if;
  return new;
end $$;

drop trigger if exists trg_after_application on public.job_applications;
create trigger trg_after_application after insert or update of status on public.job_applications
  for each row execute function public.after_application();

-- 2.5 Organisations : seule l'équipe passe une organisation à « vérifiée ».
create or replace function public.guard_organization() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null or public.is_admin() then return new; end if;
  if tg_op = 'INSERT' then
    if not public.has_role('recruiter') then raise exception 'forbidden' using errcode = '42501'; end if;
    new.owner_id := auth.uid(); new.status := 'incomplete'; new.is_partner := false;
    new.review_note := null; new.reviewed_at := null; new.reviewed_by := null; new.submitted_at := null;
  else
    if new.owner_id <> old.owner_id then raise exception 'forbidden' using errcode = '42501'; end if;
    new.is_partner := old.is_partner; new.review_note := old.review_note;
    new.reviewed_at := old.reviewed_at; new.reviewed_by := old.reviewed_by; new.submitted_at := old.submitted_at;
    if new.status is distinct from old.status then
      if old.status in ('incomplete','rejected') and new.status = 'pending' then new.submitted_at := now();
      else raise exception 'invalid_status' using errcode = 'P0001'; end if;
    end if;
  end if;
  return new;
end $$;

drop trigger if exists trg_guard_org on public.organizations;
create trigger trg_guard_org before insert or update on public.organizations
  for each row execute function public.guard_organization();

-- 2.6 Profil talent : toute modification de contenu repasse par la validation de l'équipe.
create or replace function public.guard_talent() returns trigger
language plpgsql security definer set search_path = '' as $$
declare v_changed boolean;
begin
  if auth.uid() is null or public.is_admin() or current_setting('innovate.skip_guard', true) = '1' then return new; end if;
  if tg_op = 'INSERT' then
    if not public.has_role('candidate') then raise exception 'forbidden' using errcode = '42501'; end if;
    new.user_id := auth.uid(); new.status := 'pending'; new.admin_note := null; new.approved_at := null; new.boost_until := null;
    new.public_id := substr(replace(gen_random_uuid()::text, '-', ''), 1, 16);
  else
    new.user_id := old.user_id; new.public_id := old.public_id; new.approved_at := old.approved_at; new.boost_until := old.boost_until;
    v_changed := old.status <> 'approved'
      or new.headline is distinct from old.headline or new.category is distinct from old.category
      or new.country is distinct from old.country or new.city is distinct from old.city
      or new.level is distinct from old.level or new.availability is distinct from old.availability
      or new.contract_wanted is distinct from old.contract_wanted or new.summary is distinct from old.summary
      or new.skills is distinct from old.skills or new.languages is distinct from old.languages
      or new.experiences is distinct from old.experiences or new.education is distinct from old.education
      or new.display_mode is distinct from old.display_mode or new.show_age is distinct from old.show_age;
    new.status := case when v_changed then 'pending' else 'approved' end;
    new.admin_note := case when v_changed then null else old.admin_note end;
    if v_changed then new.approved_at := null; end if;
  end if;
  if new.visible and new.consent_at is null then new.consent_at := now(); end if;
  return new;
end $$;

drop trigger if exists trg_guard_talent on public.talent_profiles;
create trigger trg_guard_talent before insert or update on public.talent_profiles
  for each row execute function public.guard_talent();

create or replace function public.after_talent_pending() returns trigger
language plpgsql security definer set search_path = '' as $$
declare v_name text;
begin
  if new.status = 'pending' and (tg_op = 'INSERT' or old.status is distinct from 'pending') then
    select name into v_name from public.profiles where id = new.user_id;
    perform public.notify_admins('Profil talent à valider', v_name, '/admin/talents');
  end if;
  return new;
end $$;

drop trigger if exists trg_talent_pending on public.talent_profiles;
create trigger trg_talent_pending after insert or update of status on public.talent_profiles
  for each row execute function public.after_talent_pending();

-- 2.7 Paiements Wave déclarés par l'utilisateur : le montant vient de la table des formules, jamais du navigateur.
create or replace function public.guard_payment() returns trigger
language plpgsql security definer set search_path = '' as $$
declare v_role text; pl public.plans; v_price integer;
begin
  if auth.uid() is null or public.is_admin() then return new; end if;
  select role into v_role from public.profiles where id = auth.uid() and account_status = 'active';
  if v_role not in ('candidate','recruiter') then raise exception 'forbidden' using errcode = '42501'; end if;
  select * into pl from public.plans where code = new.plan_code and is_active and audience = v_role;
  if not found or new.period is null then raise exception 'invalid_plan' using errcode = 'P0001'; end if;
  v_price := case new.period when 'week' then pl.price_week when 'month' then pl.price_month else pl.price_year end;
  if v_price is null or v_price <= 0 then raise exception 'invalid_plan' using errcode = 'P0001'; end if;
  if (select count(*) from public.payments x where x.user_id = auth.uid() and x.status = 'pending') >= 5 then
    raise exception 'too_many_pending' using errcode = 'P0001';
  end if;
  new.user_id := auth.uid(); new.amount := v_price; new.currency := pl.currency; new.provider := 'wave';
  new.status := 'pending'; new.paid_at := null; new.reviewed_by := null; new.reviewed_at := null; new.admin_note := null;
  return new;
end $$;

drop trigger if exists trg_guard_payment on public.payments;
create trigger trg_guard_payment before insert on public.payments
  for each row execute function public.guard_payment();

create or replace function public.after_payment_pending() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  perform public.notify_admins('Paiement Wave à vérifier', new.amount || ' ' || new.currency || ' - ' || coalesce(new.plan_code, ''), '/admin/paiements');
  return new;
end $$;

drop trigger if exists trg_payment_pending on public.payments;
create trigger trg_payment_pending after insert on public.payments
  for each row when (new.status = 'pending') execute function public.after_payment_pending();

-- ---------------------------------------------------------------------------
-- 3. Fonctions appelables depuis l'application (RPC)
-- ---------------------------------------------------------------------------
-- Ouvre ou prolonge une formule payante. Le temps déjà acheté n'est jamais perdu (même règle que activate_plan du PHP).
create or replace function public.activate_plan(p_user uuid, p_plan text, p_period text, p_payment bigint)
returns timestamptz language plpgsql security definer set search_path = '' as $$
declare u public.profiles; v_days integer; v_base timestamptz; v_end timestamptz;
begin
  v_days := case p_period when 'week' then 7 when 'month' then 30 when 'year' then 365 else null end;
  select * into u from public.profiles where id = p_user for update;
  if not found or v_days is null or not exists (select 1 from public.plans where code = p_plan) then
    raise exception 'invalid_plan' using errcode = 'P0001';
  end if;
  v_base := case when u.plan_code = p_plan and u.subscription_status = 'active' and u.plan_ends_at > now()
                 then u.plan_ends_at else now() end;
  v_end := v_base + make_interval(days => v_days);
  update public.profiles set plan_code = p_plan, subscription_status = 'active', plan_ends_at = v_end, plan_period = p_period
   where id = p_user;
  update public.subscriptions set status = 'ended' where user_id = p_user and status = 'active';
  insert into public.subscriptions (user_id, plan_code, status, started_at, ends_at, period, payment_id)
  values (p_user, p_plan, 'active', now(), v_end, p_period, p_payment);
  return v_end;
end $$;

-- Validation (ou refus) manuelle d'un paiement Wave par un administrateur.
create or replace function public.admin_review_payment(p_payment bigint, p_approve boolean, p_note text default null)
returns text language plpgsql security definer set search_path = '' as $$
declare pay public.payments; v_end timestamptz;
begin
  if not public.is_admin() then raise exception 'forbidden' using errcode = '42501'; end if;
  select * into pay from public.payments where id = p_payment for update;
  if not found then raise exception 'payment_not_found' using errcode = 'P0002'; end if;
  if pay.status <> 'pending' then raise exception 'already_reviewed' using errcode = 'P0001'; end if;
  if p_approve then
    if pay.plan_code is null or pay.period is null then raise exception 'payment_without_plan' using errcode = 'P0001'; end if;
    update public.payments set status = 'paid', paid_at = now(), reviewed_by = auth.uid(), reviewed_at = now(),
           admin_note = left(p_note, 255) where id = pay.id;
    v_end := public.activate_plan(pay.user_id, pay.plan_code, pay.period, pay.id);
    perform public.push_notification(pay.user_id, 'Paiement validé', 'Votre formule est active jusqu’au ' || to_char(v_end, 'DD/MM/YYYY') || '.', 'billing', '/abonnement');
    perform public.log_audit('payment.paid', 'Paiement validé #' || pay.id, pay.user_id, jsonb_build_object('plan', pay.plan_code, 'period', pay.period, 'amount', pay.amount));
    return 'paid';
  end if;
  update public.payments set status = 'rejected', reviewed_by = auth.uid(), reviewed_at = now(), admin_note = left(p_note, 255) where id = pay.id;
  perform public.push_notification(pay.user_id, 'Paiement non validé', coalesce(nullif(p_note, ''), 'Nous n’avons pas retrouvé ce paiement. Contactez-nous.'), 'billing', '/abonnement');
  perform public.log_audit('payment.rejected', 'Paiement refusé #' || pay.id, pay.user_id, null);
  return 'rejected';
end $$;

-- Offrir ou activer une formule à la main (geste commercial, correction).
create or replace function public.admin_grant_plan(p_user uuid, p_plan text, p_period text)
returns timestamptz language plpgsql security definer set search_path = '' as $$
declare v_end timestamptz;
begin
  if not public.is_admin() then raise exception 'forbidden' using errcode = '42501'; end if;
  v_end := public.activate_plan(p_user, p_plan, p_period, null);
  perform public.log_audit('plan.granted', 'Formule ' || p_plan || ' accordée', p_user, jsonb_build_object('period', p_period));
  return v_end;
end $$;

-- Suspendre ou réactiver un compte (bloque aussi la connexion côté Supabase Auth).
create or replace function public.admin_set_account_status(p_user uuid, p_status text)
returns void language plpgsql security definer set search_path = '' as $$
begin
  if not public.is_admin() then raise exception 'forbidden' using errcode = '42501'; end if;
  if p_status not in ('active','suspended') then raise exception 'invalid_status' using errcode = 'P0001'; end if;
  if p_user = auth.uid() then raise exception 'cannot_change_self' using errcode = 'P0001'; end if;
  update public.profiles set account_status = p_status where id = p_user;
  update auth.users set banned_until = case when p_status = 'suspended' then 'infinity'::timestamptz else null end where id = p_user;
  perform public.log_audit('account.' || p_status, 'Compte ' || p_status, p_user, null);
end $$;

-- Prévenir tous les candidats actifs d'une nouvelle actualité publiée.
create or replace function public.admin_notify_news(p_news bigint) returns integer
language plpgsql security definer set search_path = '' as $$
declare n public.news_posts; v_count integer;
begin
  if not public.is_admin() then raise exception 'forbidden' using errcode = '42501'; end if;
  select * into n from public.news_posts where id = p_news and status = 'published';
  if not found then raise exception 'news_not_published' using errcode = 'P0002'; end if;
  insert into public.user_notifications (user_id, title, body, kind, link)
  select p.id, left('Actualité : ' || n.title, 180), n.excerpt, 'news', '/actualites/' || n.id
  from public.profiles p where p.role = 'candidate' and p.account_status = 'active';
  get diagnostics v_count = row_count;
  return v_count;
end $$;

-- Demande de mise en relation avec des talents (formule Entreprise : quota sur 30 jours glissants).
create or replace function public.request_contact(p_company text, p_contact_name text, p_email text, p_phone text,
                                                  p_need text, p_message text, p_talents text[])
returns bigint language plpgsql security definer set search_path = '' as $$
declare v_lim integer; v_org bigint; v_id bigint;
begin
  if not public.has_role('recruiter') then raise exception 'forbidden' using errcode = '42501'; end if;
  if char_length(btrim(coalesce(p_company, ''))) not between 1 and 180
     or char_length(btrim(coalesce(p_contact_name, ''))) not between 1 and 120
     or coalesce(p_email, '') !~ '^[^@\s]+@[^@\s]+$' or char_length(p_email) > 190
     or char_length(btrim(coalesce(p_message, ''))) not between 1 and 10000
     or coalesce(cardinality(p_talents), 0) > 20 then
    raise exception 'invalid_request' using errcode = 'P0001';
  end if;
  select l.max_contacts into v_lim from public.recruiter_limits(auth.uid()) l;
  if v_lim is not null and public.contacts_in_use(auth.uid()) >= v_lim then
    raise exception 'contact_quota_reached' using errcode = 'P0001';   -- 0 = formule Gratuit : aucune mise en relation
  end if;
  select o.id into v_org from public.organizations o where o.owner_id = auth.uid();
  insert into public.contact_requests (user_id, org_id, company, contact_name, email, phone, need, message)
  values (auth.uid(), v_org, btrim(p_company), btrim(p_contact_name), btrim(p_email), left(p_phone, 40), left(p_need, 40), btrim(p_message))
  returning id into v_id;
  insert into public.contact_request_talents (request_id, talent_user_id)
  select v_id, t.user_id from public.talent_profiles t
   where t.public_id = any (coalesce(p_talents, '{}')) and t.status = 'approved' and t.visible
  on conflict do nothing;
  perform public.notify_admins('Nouvelle demande de mise en relation', left(p_company, 150), '/admin/demandes');
  return v_id;
end $$;

-- Un recruteur (formule Entreprise) consulte un profil du catalogue : on compte la visite.
create or replace function public.track_profile_view(p_public_id text) returns void
language plpgsql security definer set search_path = '' as $$
declare v_rank integer;
begin
  if not public.has_role('recruiter') then return; end if;
  select l.tier_rank into v_rank from public.recruiter_limits(auth.uid()) l;
  if v_rank < 1 then return; end if;
  insert into public.profile_views (user_id, day, n)
  select t.user_id, current_date, 1 from public.talent_profiles t
   where t.public_id = p_public_id and t.status = 'approved' and t.visible
  on conflict (user_id, day) do update set n = public.profile_views.n + 1;
end $$;

-- Compteur de vues d'une offre publiée (appelable sans compte).
create or replace function public.bump_offer_views(p_offer bigint) returns void
language plpgsql security definer set search_path = '' as $$
begin
  perform set_config('innovate.skip_guard', '1', true);
  update public.job_offers set views = views + 1 where id = p_offer and status = 'published';
  perform set_config('innovate.skip_guard', '', true);
end $$;

-- Mise en avant du profil pendant 7 jours (Premium payant uniquement).
create or replace function public.boost_my_profile() returns timestamptz
language plpgsql security definer set search_path = '' as $$
declare t record; v_until timestamptz;
begin
  if not public.has_role('candidate') then raise exception 'forbidden' using errcode = '42501'; end if;
  select * into t from public.account_tier(auth.uid());
  if t.tier_rank < 2 or t.tier_source <> 'paid' then raise exception 'plan_required' using errcode = 'P0001'; end if;
  if not exists (select 1 from public.talent_profiles where user_id = auth.uid() and status = 'approved' and visible) then
    raise exception 'profile_not_public' using errcode = 'P0001';
  end if;
  v_until := now() + interval '7 days';
  perform set_config('innovate.skip_guard', '1', true);
  update public.talent_profiles set boost_until = v_until where user_id = auth.uid();
  perform set_config('innovate.skip_guard', '', true);
  return v_until;
end $$;

-- État du compte connecté : tout ce dont l'interface a besoin pour afficher les bonnes limites.
create or replace function public.my_access() returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare p public.profiles; t record; l record; v jsonb;
begin
  select * into p from public.profiles where id = auth.uid();
  if not found then return null; end if;
  select * into t from public.account_tier(p.id);
  v := jsonb_build_object('role', p.role, 'accountStatus', p.account_status, 'planCode', p.plan_code,
        'planEndsAt', p.plan_ends_at, 'trialEndsAt', p.trial_ends_at, 'paywall', public.paywall_active(),
        'tier', jsonb_build_object('rank', t.tier_rank, 'source', t.tier_source, 'period', t.tier_period));
  if p.role = 'recruiter' then
    select * into l from public.recruiter_limits(p.id);
    v := v || jsonb_build_object('limits', jsonb_build_object('offers', l.max_offers, 'contacts', l.max_contacts, 'visibleApplications', l.max_visible_apps,
          'offersInUse', public.offers_in_use(p.id), 'contactsInUse', public.contacts_in_use(p.id)),
          'organizationVerified', public.org_is_verified(p.id));
  end if;
  return v;
end $$;

-- ---------------------------------------------------------------------------
-- 4. Vues publiques (propriétaire = migration : elles ne montrent que ce qui est listé ici)
-- ---------------------------------------------------------------------------
drop view if exists public.public_organizations;
create view public.public_organizations as
  select o.id, o.kind, o.name, o.country, o.city, o.sector, o.website, o.description, o.logo, o.is_partner
  from public.organizations o where o.status = 'verified';

-- Catalogue des talents : public (comme talents.php), noms abrégés, jamais d'identifiant de compte ni de coordonnées.
drop view if exists public.talent_catalog;
create view public.talent_catalog as
  select t.public_id,
         public.display_name(p.name, t.display_mode) as display_name,
         t.headline, t.category, t.country, t.city, t.level, t.availability, t.contract_wanted,
         t.summary, t.skills, t.languages, t.experiences, t.education,
         case when t.show_age and up.birth_date is not null then date_part('year', age(up.birth_date))::int end as age,
         (t.boost_until is not null and t.boost_until > now()) as boosted,
         (p.subscription_status = 'active' and p.plan_code = 'professional'
          and (p.plan_ends_at is null or p.plan_ends_at > now())) as premium,
         t.approved_at
  from public.talent_profiles t
  join public.profiles p on p.id = t.user_id
  left join public.user_profiles up on up.user_id = t.user_id
  where t.visible and t.status = 'approved' and p.account_status = 'active';

-- ---------------------------------------------------------------------------
-- 5. Sécurité par ligne : activée partout, aucune table n'est ouverte par défaut
-- ---------------------------------------------------------------------------
alter table public.profiles                enable row level security;
alter table public.workspaces              enable row level security;
alter table public.app_settings            enable row level security;
alter table public.user_profiles           enable row level security;
alter table public.organizations           enable row level security;
alter table public.org_documents           enable row level security;
alter table public.job_offers              enable row level security;
alter table public.job_applications        enable row level security;
alter table public.saved_offers            enable row level security;
alter table public.recruiter_favs          enable row level security;
alter table public.user_notifications      enable row level security;
alter table public.plans                   enable row level security;
alter table public.subscriptions           enable row level security;
alter table public.payments                enable row level security;
alter table public.audit_events            enable row level security;
alter table public.talent_profiles         enable row level security;
alter table public.contact_requests        enable row level security;
alter table public.contact_request_talents enable row level security;
alter table public.media_items             enable row level security;
alter table public.news_posts              enable row level security;
alter table public.contact_messages        enable row level security;
alter table public.profile_views           enable row level security;

-- profiles
create policy profiles_self_read   on public.profiles for select to authenticated using (id = auth.uid());
create policy profiles_admin_all   on public.profiles for all    to authenticated using (public.is_admin()) with check (public.is_admin());
create policy profiles_applicant   on public.profiles for select to authenticated using (public.can_see_applicant(id));
create policy profiles_self_update on public.profiles for update to authenticated using (id = auth.uid()) with check (id = auth.uid());

-- workspaces (atelier : CV, lettres, studio)
create policy workspaces_own   on public.workspaces for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy workspaces_admin on public.workspaces for select to authenticated using (public.is_admin());

-- réglages : seuls les réglages publics sont lisibles hors administration
create policy settings_public on public.app_settings for select to anon, authenticated
  using (setting_key in ('registration_open','maintenance_mode','paywall_enabled','trial_days','trial_max_offers','trial_max_contacts'));
create policy settings_pay    on public.app_settings for select to authenticated using (left(setting_key, 4) = 'pay_');
create policy settings_admin  on public.app_settings for all    to authenticated using (public.is_admin()) with check (public.is_admin());

-- user_profiles
create policy uprofiles_own       on public.user_profiles for all    to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy uprofiles_admin     on public.user_profiles for select to authenticated using (public.is_admin());
create policy uprofiles_applicant on public.user_profiles for select to authenticated using (public.can_see_applicant(user_id));

-- organisations
create policy orgs_own_read   on public.organizations for select to authenticated using (owner_id = auth.uid());
create policy orgs_own_insert on public.organizations for insert to authenticated with check (owner_id = auth.uid() and public.has_role('recruiter'));
create policy orgs_own_update on public.organizations for update to authenticated using (owner_id = auth.uid()) with check (owner_id = auth.uid());
create policy orgs_admin      on public.organizations for all    to authenticated using (public.is_admin()) with check (public.is_admin());

create policy orgdocs_own_read   on public.org_documents for select to authenticated
  using (exists (select 1 from public.organizations o where o.id = org_id and o.owner_id = auth.uid()));
create policy orgdocs_own_insert on public.org_documents for insert to authenticated
  with check (exists (select 1 from public.organizations o where o.id = org_id and o.owner_id = auth.uid()) and public.has_role('recruiter'));
create policy orgdocs_own_delete on public.org_documents for delete to authenticated
  using (exists (select 1 from public.organizations o where o.id = org_id and o.owner_id = auth.uid()));
create policy orgdocs_admin      on public.org_documents for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- offres : tout le monde lit les offres publiées ; un recruteur gère les siennes
create policy offers_public       on public.job_offers for select to anon, authenticated using (status = 'published');
create policy offers_own_read     on public.job_offers for select to authenticated using (employer_id = auth.uid());
create policy offers_own_insert   on public.job_offers for insert to authenticated with check (employer_id = auth.uid() and public.has_role('recruiter'));
create policy offers_own_update   on public.job_offers for update to authenticated using (employer_id = auth.uid()) with check (employer_id = auth.uid());
create policy offers_own_delete   on public.job_offers for delete to authenticated
  using (employer_id = auth.uid() and status = 'draft' and not exists (select 1 from public.job_applications a where a.offer_id = id));
create policy offers_admin        on public.job_offers for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- candidatures
create policy apps_own_read     on public.job_applications for select to authenticated using (user_id = auth.uid());
create policy apps_own_insert   on public.job_applications for insert to authenticated
  with check (user_id = auth.uid() and public.has_role('candidate')
              and exists (select 1 from public.job_offers o where o.id = offer_id and o.status = 'published'));
create policy apps_own_delete   on public.job_applications for delete to authenticated using (user_id = auth.uid() and status = 'submitted');
create policy apps_employer_read   on public.job_applications for select to authenticated using (public.application_visible(id));
create policy apps_employer_update on public.job_applications for update to authenticated using (public.application_visible(id)) with check (public.application_visible(id));
create policy apps_admin        on public.job_applications for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- offres enregistrées, favoris, notifications
create policy saved_own        on public.saved_offers for select to authenticated using (user_id = auth.uid());
create policy saved_own_insert on public.saved_offers for insert to authenticated
  with check (user_id = auth.uid() and exists (select 1 from public.job_offers o where o.id = offer_id and o.status = 'published'));
create policy saved_own_delete on public.saved_offers for delete to authenticated using (user_id = auth.uid());

create policy favs_own        on public.recruiter_favs for select to authenticated using (user_id = auth.uid());
create policy favs_own_insert on public.recruiter_favs for insert to authenticated
  with check (user_id = auth.uid() and public.has_role('recruiter') and public.application_visible(application_id)
              and public.my_tier_rank() >= 1);
create policy favs_own_delete on public.recruiter_favs for delete to authenticated using (user_id = auth.uid());

create policy notif_own        on public.user_notifications for select to authenticated using (user_id = auth.uid());
create policy notif_own_update on public.user_notifications for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy notif_own_delete on public.user_notifications for delete to authenticated using (user_id = auth.uid());
create policy notif_admin      on public.user_notifications for select to authenticated using (public.is_admin());

-- formules, abonnements, paiements, journal
create policy plans_public on public.plans for select to anon, authenticated using (is_active);
create policy plans_admin  on public.plans for all    to authenticated using (public.is_admin()) with check (public.is_admin());

create policy subs_own   on public.subscriptions for select to authenticated using (user_id = auth.uid());
create policy subs_admin on public.subscriptions for select to authenticated using (public.is_admin());

create policy pay_own        on public.payments for select to authenticated using (user_id = auth.uid());
create policy pay_own_insert on public.payments for insert to authenticated
  with check (user_id = auth.uid() and status = 'pending');
create policy pay_admin      on public.payments for select to authenticated using (public.is_admin());

create policy audit_admin on public.audit_events for select to authenticated using (public.is_admin());

-- catalogue de talents (la lecture publique passe par la vue talent_catalog)
create policy talent_own       on public.talent_profiles for select to authenticated using (user_id = auth.uid());
create policy talent_own_ins   on public.talent_profiles for insert to authenticated with check (user_id = auth.uid() and public.has_role('candidate'));
create policy talent_own_upd   on public.talent_profiles for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy talent_own_del   on public.talent_profiles for delete to authenticated using (user_id = auth.uid());
create policy talent_admin     on public.talent_profiles for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy contact_own   on public.contact_requests for select to authenticated using (user_id = auth.uid());
create policy contact_admin on public.contact_requests for all    to authenticated using (public.is_admin()) with check (public.is_admin());
create policy contact_talents_own on public.contact_request_talents for select to authenticated
  using (exists (select 1 from public.contact_requests c where c.id = request_id and c.user_id = auth.uid()));
create policy contact_talents_admin on public.contact_request_talents for select to authenticated using (public.is_admin());

-- contenus publics
create policy media_public on public.media_items for select to anon, authenticated using (true);
create policy media_admin  on public.media_items for all    to authenticated using (public.is_admin()) with check (public.is_admin());
create policy news_public  on public.news_posts  for select to anon, authenticated using (status = 'published');
create policy news_admin   on public.news_posts  for all    to authenticated using (public.is_admin()) with check (public.is_admin());

-- formulaire de contact : n'importe qui peut écrire, seule l'équipe peut lire
create policy msg_insert on public.contact_messages for insert to anon, authenticated with check (status = 'new');
create policy msg_admin  on public.contact_messages for all    to authenticated using (public.is_admin()) with check (public.is_admin());

create policy views_own   on public.profile_views for select to authenticated using (user_id = auth.uid());
create policy views_admin on public.profile_views for select to authenticated using (public.is_admin());

-- ---------------------------------------------------------------------------
-- 6. Droits d'accès, tous explicites.
--    Depuis mai 2026, Supabase n'accorde plus rien automatiquement aux nouvelles tables du schéma public :
--    sans ces GRANT, l'API répondrait « permission denied ». Et sur un ancien projet, les droits par défaut
--    trop larges (anon, TRUNCATE...) sont retirés ici. On part donc de zéro, puis on ouvre au cas par cas.
-- ---------------------------------------------------------------------------
grant usage on schema public to anon, authenticated, service_role;
revoke all on all tables    in schema public from anon, authenticated;
revoke all on all sequences in schema public from anon, authenticated;
revoke all on all functions in schema public from public, anon, authenticated;
grant all on all tables    in schema public to service_role;
grant all on all sequences in schema public to service_role;
grant execute on all functions in schema public to service_role;

-- utilisateurs connectés : lecture/écriture, la RLS décide ligne par ligne
grant select, insert, update, delete on all tables in schema public to authenticated;
-- certaines écritures ne passent QUE par les fonctions de la section 3
revoke insert, delete on public.profiles from authenticated;
revoke insert, update, delete on public.subscriptions, public.audit_events, public.contact_request_talents,
                                  public.profile_views, public.contact_requests from authenticated;
revoke update, delete on public.payments from authenticated;
revoke insert, update on public.user_notifications from authenticated;
grant  update (is_read) on public.user_notifications to authenticated;
-- les administrateurs modifient les demandes de contact (statut, frais, note) et suppriment les anciennes
grant update, delete on public.contact_requests to authenticated;

-- vues publiques : lecture seule. (Une vue simple est modifiable : sans ce retrait, elle contournerait la RLS.)
revoke all on public.talent_catalog, public.public_organizations from anon, authenticated;
grant select on public.talent_catalog, public.public_organizations to anon, authenticated;

-- visiteurs non connectés
grant select on public.plans, public.news_posts, public.media_items, public.app_settings to anon;
grant select (id, org_id, title, company, sector, country, city, contract_type, work_mode, description, salary_min, salary_max,
              currency, status, source, deadline, views, published_at, created_at, updated_at) on public.job_offers to anon;   -- sans coordonnées de contact
grant insert on public.contact_messages to anon;

-- fonctions : par défaut personne ; on ouvre une à une
grant execute on function public.is_admin(), public.has_role(text), public.application_visible(bigint), public.my_tier_rank(),
                         public.can_see_applicant(uuid), public.display_name(text, text) to authenticated;
grant execute on function public.my_access(), public.request_contact(text,text,text,text,text,text,text[]),
                         public.track_profile_view(text), public.boost_my_profile(),
                         public.admin_review_payment(bigint,boolean,text), public.admin_grant_plan(uuid,text,text),
                         public.admin_set_account_status(uuid,text), public.admin_notify_news(bigint) to authenticated;
grant execute on function public.bump_offer_views(bigint) to anon, authenticated;
grant execute on function public.display_name(text, text) to anon;
