-- ============================================================================
-- Innovate - 3/3 : données de départ (formules, réglages) et stockage de fichiers
-- Les valeurs reprennent exactement celles du site PHP v9 (inc/schema.php).
-- Rejouable : ne remplace jamais un prix ou un réglage déjà modifié à la main.
-- ============================================================================

-- Réglages par défaut. Paiement : Wave uniquement, validation manuelle par l'équipe.
insert into public.app_settings (setting_key, setting_value) values
  ('trial_days', '7'), ('registration_open', '1'), ('maintenance_mode', '0'), ('paywall_enabled', '1'),
  ('offers_auto_publish', '0'), ('trial_max_offers', '2'), ('trial_max_contacts', '2'),
  ('pay_name', ''), ('pay_wave', ''), ('pay_wave_link', ''), ('pay_note', '')
on conflict (setting_key) do nothing;

-- Les six formules : un palier gratuit permanent par public, puis deux formules payantes.
insert into public.plans (code, name, audience, price_week, price_month, price_year, currency, features,
                          is_active, sort_order, max_offers, max_contacts, max_visible_apps, highlight) values
 ('free_candidate', 'Gratuit', 'candidate', 0, 0, 0, 'XOF',
  $f$1 CV enregistré, 3 modèles
1 lettre de motivation par mois
Téléchargement PDF avec filigrane discret
Toutes les offres ; suivi des 5 dernières candidatures
Profil dans le catalogue standard$f$, true, 0, null, null, null, false),
 ('starter', 'Essentiel', 'candidate', 700, 2500, 25000, 'XOF',
  $f$Jusqu’à 5 CV enregistrés, 11 modèles
PDF, Word, texte, page web et image, sans filigrane
5 lettres de motivation par mois
Alertes de nouvelles offres
Correspondance entre vos compétences et les offres
Historique complet et notifications de statut$f$, true, 1, null, null, null, false),
 ('professional', 'Premium', 'candidate', 1500, 5000, 50000, 'XOF',
  $f$Tout l’Essentiel
CV et lettres illimités, les 20 modèles
Studio : portfolio, cartes, affiches et logos
Dictée vocale : vous parlez, Innovate rédige 3 versions de votre lettre
Analyse de CV, adaptation à une offre, préparation d’entretien
Profil mis en avant dans le catalogue, badge Premium
Statistiques sur la visibilité du profil$f$, true, 2, null, null, null, true),
 ('free_recruiter', 'Gratuit', 'recruiter', 0, 0, 0, 'XOF',
  $f$1 offre active
Consultation des 5 premières candidatures par offre
Gestion basique des candidatures
Notification à chaque candidature reçue
Tableau de bord simple$f$, true, 0, 1, 0, 5, false),
 ('business', 'Entreprise', 'recruiter', 5000, 15000, 150000, 'XOF',
  $f$Jusqu’à 5 offres en même temps
Toutes les candidatures
Catalogue des talents et 5 mises en relation par mois
Statuts : présélectionné, entretien, retenu, refusé
Favoris
Statistiques de base : vues et candidatures$f$, true, 3, 5, 5, null, false),
 ('business_plus', 'Entreprise Premium', 'recruiter', 10000, 35000, 350000, 'XOF',
  $f$Offres illimitées
25 mises en relation par mois
Offres mises en avant en tête de liste
Statistiques détaillées : taux de candidature par offre
Support prioritaire
Bientôt : présélection assistée, équipe de plusieurs recruteurs$f$, true, 4, null, 25, null, true)
on conflict (code) do nothing;

-- ---------------------------------------------------------------------------
-- Stockage de fichiers (Supabase Storage)
--   media          public  : images et vidéos des actualités (écriture : administrateurs)
--   org-documents  privé   : justificatifs d'organisation, dossier <id organisation>/
--   applications   privé   : CV joints aux candidatures, dossier <id candidat>/
-- ---------------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types) values
  ('media', 'media', true, 52428800,
     array['image/jpeg','image/png','image/webp','image/gif','video/mp4','video/webm','video/quicktime']),
  ('org-documents', 'org-documents', false, 10485760,
     array['application/pdf','image/jpeg','image/png']),
  ('applications', 'applications', false, 10485760,
     array['application/pdf','image/jpeg','image/png','application/vnd.openxmlformats-officedocument.wordprocessingml.document'])
on conflict (id) do update set public = excluded.public, file_size_limit = excluded.file_size_limit,
                               allowed_mime_types = excluded.allowed_mime_types;

do $$
declare r record;
begin
  for r in select policyname from pg_policies where schemaname = 'storage' and tablename = 'objects' and policyname like 'innovate\_%' loop
    execute format('drop policy %I on storage.objects', r.policyname);
  end loop;
end $$;

-- media : lecture publique par adresse ; écriture réservée aux administrateurs
create policy innovate_media_admin on storage.objects for all to authenticated
  using (bucket_id = 'media' and public.is_admin()) with check (bucket_id = 'media' and public.is_admin());

-- org-documents : le propriétaire de l'organisation, dans son dossier ; les administrateurs peuvent lire
create policy innovate_orgdocs_own_read on storage.objects for select to authenticated
  using (bucket_id = 'org-documents' and (storage.foldername(name))[1] =
         (select o.id::text from public.organizations o where o.owner_id = auth.uid()));
create policy innovate_orgdocs_own_write on storage.objects for insert to authenticated
  with check (bucket_id = 'org-documents' and public.has_role('recruiter') and (storage.foldername(name))[1] =
         (select o.id::text from public.organizations o where o.owner_id = auth.uid()));
create policy innovate_orgdocs_own_delete on storage.objects for delete to authenticated
  using (bucket_id = 'org-documents' and (storage.foldername(name))[1] =
         (select o.id::text from public.organizations o where o.owner_id = auth.uid()));
create policy innovate_orgdocs_admin on storage.objects for select to authenticated
  using (bucket_id = 'org-documents' and public.is_admin());

-- applications : le candidat gère son dossier ; un recruteur lit les CV des candidats dont il peut voir la candidature
create policy innovate_apps_own_read on storage.objects for select to authenticated
  using (bucket_id = 'applications' and (storage.foldername(name))[1] = auth.uid()::text);
create policy innovate_apps_own_write on storage.objects for insert to authenticated
  with check (bucket_id = 'applications' and public.has_role('candidate') and (storage.foldername(name))[1] = auth.uid()::text);
create policy innovate_apps_own_delete on storage.objects for delete to authenticated
  using (bucket_id = 'applications' and (storage.foldername(name))[1] = auth.uid()::text);
create policy innovate_apps_employer on storage.objects for select to authenticated
  using (bucket_id = 'applications' and
         case when (storage.foldername(name))[1] ~ '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
              then public.can_see_applicant(((storage.foldername(name))[1])::uuid) else false end);
create policy innovate_apps_admin on storage.objects for select to authenticated
  using (bucket_id = 'applications' and public.is_admin());
