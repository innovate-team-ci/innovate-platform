#!/usr/bin/env python3
"""Tests de sécurité et de règles métier des migrations Supabase, sur un PostgreSQL local jetable.
NE JAMAIS lancer contre votre vrai projet Supabase (voir run.sh). Chaque appel s'exécute comme dans Supabase : rôle anon ou authenticated + identité (JWT) de l'utilisateur."""
import json, os, sys, psycopg2

conn = psycopg2.connect(host=os.environ.get('PGHOST', 'localhost'), port=int(os.environ.get('PGPORT', '5432')),
                        user=os.environ.get('PGUSER', 'postgres'), password=os.environ.get('PGPASSWORD') or None,
                        dbname=sys.argv[1] if len(sys.argv) > 1 else 'innovate_test')
conn.set_client_encoding('UTF8')
passed = failed = 0
fails = []

class R:
    def __init__(s, ok, rows, rc, err): s.ok, s.rows, s.rc, s.err = ok, rows, rc, err
    def one(s): return s.rows[0][0] if s.rows else None

def run(who, sql, args=None):
    cur = conn.cursor()
    try:
        if who == 'anon':
            cur.execute("set local role anon")
        elif who == 'service':
            cur.execute("set local role service_role")
        elif who != 'su':
            cur.execute("set local role authenticated")
            cur.execute("select set_config('request.jwt.claims', %s, true)", (json.dumps({'sub': who, 'role': 'authenticated'}),))
        cur.execute(sql, args)
        rows = cur.fetchall() if cur.description else []
        rc = cur.rowcount
        conn.commit()
        return R(True, rows, rc, None)
    except Exception as e:
        conn.rollback()
        return R(False, [], 0, str(e).strip().replace('\n', ' '))

def check(name, cond, detail=''):
    global passed, failed
    if cond: passed += 1
    else:
        failed += 1; fails.append(name); print('  ECHEC:', name, '|', str(detail)[:230])

def denied(name, r, token=None):
    check(name, (not r.ok) and (token is None or token in (r.err or '')), r.err if not r.ok else 'a réussi alors que ça devait échouer')

def mk(email, name, role=None):
    meta = {'name': name}
    if role: meta['role'] = role
    r = run('su', "insert into auth.users (email, raw_user_meta_data) values (%s, %s) returning id", (email, json.dumps(meta)))
    assert r.ok, r.err
    return str(r.one())

def su(sql, args=None):
    r = run('su', sql, args); assert r.ok, r.err; return r

# ------------------------------------------------------------------ comptes
print('A. Création de comptes')
admin = mk('admin@test.local', 'Admin Test')
su("update public.profiles set role='super_admin' where id=%s", (admin,))
cand = {i: mk(f'cand{i}@test.local', f'Candidat Numero{i} Kone') for i in range(1, 9)}
rec1 = mk('rec1@test.local', 'Recruteur Un', 'recruiter')
rec2 = mk('rec2@test.local', 'Recruteur Deux', 'recruiter')
evil = mk('evil@test.local', 'Pirate', 'super_admin')
p = su("select role from public.profiles where id=%s", (evil,)).one()
check('un role super_admin demandé à l’inscription devient candidat', p == 'candidate', p)
check('recruteur reconnu', su("select role from public.profiles where id=%s", (rec1,)).one() == 'recruiter')
d = su("select extract(epoch from trial_ends_at - now())/86400 from public.profiles where id=%s", (cand[1],)).one()
check('essai de 7 jours posé à l’inscription', 6.9 < float(d) < 7.1, d)
check('ligne user_profiles créée', su("select count(*) from public.user_profiles where user_id=%s", (cand[1],)).one() == 1)
su("update public.app_settings set setting_value='0' where setting_key='registration_open'")
r = run('su', "insert into auth.users (email) values ('late@test.local')")
denied('inscription refusée quand elle est fermée', r, 'registration_closed')
su("update public.app_settings set setting_value='1' where setting_key='registration_open'")

# ------------------------------------------------------------------ profils
print('B. Protection des profils')
for col, val in [("role", "'super_admin'"), ("plan_code", "'professional'"), ("subscription_status", "'active'"),
                 ("trial_ends_at", "now() + interval '999 days'"), ("account_status", "'suspended'"), ("plan_ends_at", "now() + interval '9 days'")]:
    r = run(cand[1], f"update public.profiles set {col}={val} where id=%s", (cand[1],))
    denied(f'un candidat ne peut pas changer {col}', r, 'protected_columns')
r = run(cand[1], "update public.profiles set name='Nouveau Nom' where id=%s", (cand[1],)); check('un candidat peut changer son nom', r.ok and r.rc == 1, r.err)
check('un candidat ne voit que son profil', run(cand[1], "select count(*) from public.profiles").one() == 1)
denied('insertion directe dans profiles refusée', run(cand[1], "insert into public.profiles (id,name) values (gen_random_uuid(),'x')"))
r = run(cand[1], "update public.profiles set role='super_admin' where id=%s", (cand[2],)); check('modifier le profil d’un autre : 0 ligne', r.ok and r.rc == 0, r.err)
denied('anon ne lit pas profiles', run('anon', "select * from public.profiles"), 'permission denied')
denied('anon ne peut pas appeler admin_grant_plan', run('anon', "select public.admin_grant_plan(%s,'starter','month')", (cand[1],)), 'permission denied')
denied('un candidat ne peut pas appeler admin_grant_plan', run(cand[1], "select public.admin_grant_plan(%s,'starter','month')", (cand[1],)), 'forbidden')
denied('un candidat ne peut pas appeler admin_review_payment', run(cand[1], "select public.admin_review_payment(1,true)"), 'forbidden')
denied('un candidat ne peut pas suspendre', run(cand[1], "select public.admin_set_account_status(%s,'suspended')", (cand[2],)), 'forbidden')
for fn in ["public.push_notification(gen_random_uuid(),'x','y','info',null)", "public.notify_admins('x','y',null)", "public.log_audit('t','d',null,null)",
           "public.activate_plan(gen_random_uuid(),'starter','month',null)", "public.account_tier(gen_random_uuid())", "public.setting('trial_days')"]:
    denied(f'fonction interne non appelable : {fn.split("(")[0]}', run(cand[1], f"select {fn}"), 'permission denied')

# ------------------------------------------------------------------ réglages & formules
print('C. Réglages et formules')
check('anon voit les 6 formules actives', run('anon', "select count(*) from public.plans").one() == 6)
keys = sorted(x[0] for x in run('anon', "select setting_key from public.app_settings").rows)
check('anon ne voit que les réglages publics', keys == ['maintenance_mode','paywall_enabled','registration_open','trial_days','trial_max_contacts','trial_max_offers'], keys)
k2 = [x[0] for x in run(cand[1], "select setting_key from public.app_settings").rows]
check('un connecté voit aussi les infos de paiement, pas les réglages internes', 'pay_wave' in k2 and 'offers_auto_publish' not in k2, k2)
check('l’admin voit tous les réglages', run(admin, "select count(*) from public.app_settings").one() == 11)
r = run(cand[1], "update public.app_settings set setting_value='1' where setting_key='offers_auto_publish'"); check('un utilisateur ne modifie pas les réglages', r.ok and r.rc == 0)
denied('anon ne peut pas écrire dans plans', run('anon', "update public.plans set price_month=1"), 'permission denied')
r = run(cand[1], "update public.plans set price_month=1"); check('un utilisateur ne modifie pas les prix', r.ok and r.rc == 0)
check('prix Essentiel conservé', su("select price_month from public.plans where code='starter'").one() == 2500)

# ------------------------------------------------------------------ organisation et offres
print('D. Organisations et offres')
r = run(rec1, "insert into public.organizations (owner_id,name,status,is_partner) values (%s,'Acme SARL','verified',true) returning status,is_partner", (rec1,))
check('organisation créée : statut forcé à incomplete, pas partenaire', r.ok and r.rows[0] == ('incomplete', False), (r.err, r.rows))
org1 = su("select id from public.organizations where owner_id=%s", (rec1,)).one()
denied('un recruteur ne se déclare pas vérifié', run(rec1, "update public.organizations set status='verified' where owner_id=%s", (rec1,)), 'invalid_status')
r = run(rec1, "update public.organizations set status='pending', is_partner=true where owner_id=%s returning is_partner, submitted_at is not null", (rec1,))
check('envoi en vérification ok, is_partner inchangé', r.ok and r.rows[0] == (False, True), (r.err, r.rows))
denied('un candidat ne crée pas d’organisation', run(cand[1], "insert into public.organizations (owner_id,name) values (%s,'X')", (cand[1],)))
r = run(rec1, "insert into public.job_offers (employer_id,title,company,country,description,status) values (%s,'Dev','Autre','CI','desc','published')", (rec1,))
denied('publier avec une organisation non vérifiée est refusé', r, 'organization_not_verified')
r = run(rec1, "insert into public.job_offers (employer_id,title,company,country,description,status,source,views) values (%s,'Brouillon','Pirate SA','CI','d','draft','admin',99) returning company,source,views", (rec1,))
check('brouillon : entreprise, source et vues imposées par la base', r.ok and r.rows[0] == ('Acme SARL', 'recruiter', 0), (r.err, r.rows))
su("update public.organizations set status='verified' where id=%s", (org1,))
r = run(rec1, "insert into public.job_offers (employer_id,title,company,country,description,status) values (%s,'Offre A','x','CI','desc','published') returning id,status,published_at", (rec1,))
check('offre envoyée : devient pending (relecture)', r.ok and r.rows[0][1] == 'pending' and r.rows[0][2] is None, (r.err, r.rows))
offA = r.rows[0][0] if r.ok else 0
r = run(rec1, "update public.job_offers set views=999, review_note='ok' where id=%s returning views, review_note", (offA,))
check('vues et remarque ne se modifient pas à la main', r.ok and r.rows[0] == (0, None), (r.err, r.rows))
denied('on ne change pas le propriétaire d’une offre', run(rec1, "update public.job_offers set employer_id=%s where id=%s", (rec2, offA)), 'forbidden')
denied('un recruteur ne se met pas en rejected', run(rec1, "update public.job_offers set status='rejected' where id=%s", (offA,)), 'invalid_status')
check('admin reçoit une notification « offre à valider »', su("select count(*) from public.user_notifications where user_id=%s and title like 'Offre à valider%%'", (admin,)).one() >= 1)
check('anon ne voit pas l’offre en attente', run('anon', "select count(*) from public.job_offers").one() == 0)
r = run(admin, "update public.job_offers set status='published', published_at=now() where id=%s", (offA,)); check('admin publie', r.ok and r.rc == 1, r.err)
check('anon voit l’offre publiée', run('anon', "select count(*) from public.job_offers").one() == 1)
denied('anon ne lit pas les coordonnées de contact', run('anon', "select contact_email from public.job_offers"), 'permission denied')
denied('anon ne lit pas employer_id', run('anon', "select employer_id from public.job_offers"), 'permission denied')
check('anon lit titre et salaire', run('anon', "select title, salary_min from public.job_offers").ok)
check('un connecté lit les coordonnées de contact', run(cand[1], "select contact_email from public.job_offers").ok)
run('anon', "select public.bump_offer_views(%s)", (offA,)); run('anon', "select public.bump_offer_views(%s)", (offA,))
check('compteur de vues sans compte', su("select views from public.job_offers where id=%s", (offA,)).one() == 2)
r = run(rec1, "update public.job_offers set description='modifiée' where id=%s returning status", (offA,))
check('modifier une offre publiée la remet en relecture', r.ok and r.rows[0][0] == 'pending', (r.err, r.rows))
su("update public.job_offers set status='published', published_at=now() where id=%s", (offA,))
su("update public.app_settings set setting_value='1' where setting_key='offers_auto_publish'")
r = run(rec1, "insert into public.job_offers (employer_id,title,company,country,description,status) values (%s,'Offre B','x','CI','d','published') returning id,status,published_at is not null", (rec1,))
check('publication automatique si le réglage est activé', r.ok and r.rows[0][1:] == ('published', True), (r.err, r.rows)); offB = r.rows[0][0] if r.ok else 0
su("update public.app_settings set setting_value='0' where setting_key='offers_auto_publish'")
# plafonds : essai = niveau Entreprise (5 offres) ; après l'essai, Gratuit = 1 offre active
su("update public.profiles set trial_ends_at = now() - interval '1 day' where id=%s", (rec1,))
r = run(rec1, "insert into public.job_offers (employer_id,title,company,country,description,status) values (%s,'Offre C','x','CI','d','published')", (rec1,))
denied('formule Gratuit : 2e offre active refusée', r, 'offer_limit_reached')
r = run(rec1, "update public.job_offers set status='closed' where id=%s", (offB,)); check('clôturer une offre', r.ok and r.rc == 1, r.err)
su("update public.job_offers set status='closed' where id=%s", (offA,))
r = run(rec1, "insert into public.job_offers (employer_id,title,company,country,description,status) values (%s,'Offre C','x','CI','d','published') returning status", (rec1,))
check('après clôture, une nouvelle offre passe', r.ok, r.err); offC = su("select max(id) from public.job_offers").one()
su("update public.job_offers set status='published', published_at=now() where id=%s", (offC,))
su("update public.job_offers set status='published', published_at=now() where id in (%s,%s)", (offA, offB))   # 3 offres publiées pour la suite
denied('un candidat ne peut pas créer d’offre', run(cand[1], "insert into public.job_offers (employer_id,title,company,country,description) values (%s,'x','x','CI','d')", (cand[1],)))
denied('rec2 sans organisation ne peut pas créer d’offre', run(rec2, "insert into public.job_offers (employer_id,title,company,country,description) values (%s,'x','x','CI','d')", (rec2,)), 'organization_required')
r = run(rec2, "update public.job_offers set title='piraté' where id=%s", (offC,)); check('rec2 ne modifie pas l’offre de rec1', r.ok and r.rc == 0)
r = run(rec2, "delete from public.job_offers where id=%s", (offC,)); check('rec2 ne supprime pas l’offre de rec1', r.ok and r.rc == 0)

# ------------------------------------------------------------------ candidatures
print('E. Candidatures et plafond de visibilité')
r = run(cand[1], "insert into public.job_applications (offer_id,user_id,status,cover_letter) values (%s,%s,'accepted','Bonjour') returning status,user_id", (offC, cand[1]))
check('candidature : statut forcé à submitted', r.ok and r.rows[0] == ('submitted', cand[1]), (r.err, r.rows))
denied('une seule candidature par offre', run(cand[1], "insert into public.job_applications (offer_id,user_id) values (%s,%s)", (offC, cand[1])), 'uq_application')
r = run(cand[2], "insert into public.job_applications (offer_id,user_id) values (%s,%s) returning user_id", (offC, cand[1])); 
check('on ne peut pas candidater au nom d’un autre', (not r.ok) or r.rows[0][0] == cand[2], (r.err, r.rows))
su("update public.job_offers set status='draft' where id=%s", (offA,))
denied('pas de candidature sur une offre non publiée', run(cand[3], "insert into public.job_applications (offer_id,user_id) values (%s,%s)", (offA, cand[3])), 'offer_not_open')
su("update public.job_offers set status='published' where id=%s", (offA,))
denied('un recruteur ne candidate pas', run(rec2, "insert into public.job_applications (offer_id,user_id) values (%s,%s)", (offC, rec2)))
check('le recruteur est notifié de la candidature', su("select count(*) from public.user_notifications where user_id=%s and title='Nouvelle candidature'", (rec1,)).one() >= 1)
for i in range(3, 8):   # cand2 a déjà postulé (au nom forcé) plus haut
    r = run(cand[i], "insert into public.job_applications (offer_id,user_id) values (%s,%s)", (offC, cand[i])); assert r.ok, r.err
check('7 candidatures reçues', su("select count(*) from public.job_applications where offer_id=%s", (offC,)).one() == 7)
n = run(rec1, "select count(*) from public.job_applications").one()
check('formule Gratuit : le recruteur ne voit que les 5 premières candidatures', n == 5, n)
first5 = [x[0] for x in su("select user_id::text from public.job_applications where offer_id=%s order by created_at,id limit 5", (offC,)).rows]
seen = sorted(x[0] for x in run(rec1, "select user_id::text from public.job_applications").rows)
check('ce sont bien les 5 premières par ordre d’arrivée', seen == sorted(first5), seen)
hidden = cand[7]
check('profil d’un candidat caché : invisible', run(rec1, "select count(*) from public.profiles where id=%s", (hidden,)).one() == 0)
check('profil d’un candidat visible : lisible', run(rec1, "select count(*) from public.profiles where id=%s", (cand[1],)).one() == 1)
check('détails user_profiles du candidat visible', run(rec1, "select count(*) from public.user_profiles where user_id=%s", (cand[1],)).one() == 1)
check('détails user_profiles du candidat caché', run(rec1, "select count(*) from public.user_profiles where user_id=%s", (hidden,)).one() == 0)
r = run(rec1, "update public.job_applications set status='reviewing' where user_id=%s", (hidden,)); check('statut d’une candidature cachée non modifiable', r.ok and r.rc == 0)
r = run(rec1, "update public.job_applications set status='reviewing' where user_id=%s", (cand[1],)); check('statut reviewing autorisé en Gratuit', r.ok and r.rc == 1, r.err)
denied('présélection réservée à la formule Entreprise', run(rec1, "update public.job_applications set status='shortlisted' where user_id=%s", (cand[1],)), 'plan_required')
denied('le recruteur ne modifie pas la lettre', run(rec1, "update public.job_applications set cover_letter='x' where user_id=%s", (cand[1],)), 'protected_columns')
denied('le recruteur ne remet pas submitted', run(rec1, "update public.job_applications set status='submitted' where user_id=%s", (cand[1],)), 'invalid_status')
check('rec2 ne voit aucune candidature de rec1', run(rec2, "select count(*) from public.job_applications").one() == 0)
check('chaque candidat ne voit que la sienne', run(cand[2], "select count(*) from public.job_applications").one() == 1)
r = run(cand[1], "update public.job_applications set status='accepted' where user_id=%s", (cand[1],)); check('un candidat ne change pas son statut', r.ok and r.rc == 0)
check('candidat en essai : pas de notification de statut', su("select count(*) from public.user_notifications where user_id=%s and kind='status'", (cand[1],)).one() == 0)
# passage à Entreprise : plus de plafond, présélection possible
su("update public.profiles set plan_code='business', subscription_status='active', plan_period='month', plan_ends_at=now()+interval '10 days' where id=%s", (rec1,))
check('formule Entreprise : toutes les candidatures visibles', run(rec1, "select count(*) from public.job_applications").one() == 7)
r = run(rec1, "update public.job_applications set status='shortlisted' where user_id=%s", (cand[1],)); check('présélection autorisée en Entreprise', r.ok and r.rc == 1, r.err)
su("update public.profiles set trial_ends_at=now()-interval '1 day', plan_code='starter', subscription_status='active', plan_period='month', plan_ends_at=now()+interval '5 days' where id=%s", (cand[1],))
r = run(rec1, "update public.job_applications set status='interview' where user_id=%s", (cand[1],)); assert r.ok, r.err
nt = su("select title, body from public.user_notifications where user_id=%s and kind='status'", (cand[1],)).rows
check('candidat Essentiel : notifié du changement de statut', len(nt) == 1 and 'Entretien' in nt[0][1], nt)
r = run(cand[2], "delete from public.job_applications where user_id=%s", (cand[2],)); check('un candidat retire sa candidature envoyée', r.ok and r.rc == 1, r.err)
r = run(cand[1], "delete from public.job_applications where user_id=%s", (cand[1],)); check('mais pas une candidature déjà traitée', r.ok and r.rc == 0)
# favoris
r = run(rec1, "insert into public.recruiter_favs (user_id,application_id) select %s, id from public.job_applications where user_id=%s", (rec1, cand[3])); check('favori autorisé en Entreprise', r.ok and r.rc == 1, r.err)
app3 = su("select id from public.job_applications where user_id=%s", (cand[3],)).one()
denied('favori sur une candidature d’un autre recruteur', run(rec2, "insert into public.recruiter_favs (user_id,application_id) values (%s,%s)", (rec2, app3)), 'row-level security')

# ------------------------------------------------------------------ paiements
print('F. Paiements Wave et formules')
r = run(cand[2], "insert into public.payments (user_id,plan_code,period,amount,provider,status,reference,payer_phone) values (%s,'starter','month',1,'autre','paid','WAVE-REF-1','0700000000') returning user_id,amount,provider,status", (cand[1], ))
check('paiement : montant, utilisateur, fournisseur et statut imposés', r.ok and r.rows[0] == (cand[2], 2500, 'wave', 'pending'), (r.err, r.rows))
denied('formule recruteur pour un candidat', run(cand[2], "insert into public.payments (user_id,plan_code,period,amount) values (%s,'business','month',1)", (cand[2],)), 'invalid_plan')
denied('formule gratuite non payable', run(cand[2], "insert into public.payments (user_id,plan_code,period,amount) values (%s,'free_candidate','month',0)", (cand[2],)), 'invalid_plan')
denied('formule inconnue', run(cand[2], "insert into public.payments (user_id,plan_code,period,amount) values (%s,'gold','month',1)", (cand[2],)), 'invalid_plan')
denied('durée invalide', run(cand[2], "insert into public.payments (user_id,plan_code,period,amount) values (%s,'starter','decade',1)", (cand[2],)), 'check')
denied('durée absente', run(cand[2], "insert into public.payments (user_id,plan_code,amount) values (%s,'starter',1)", (cand[2],)), 'invalid_plan')
for i in range(4): run(cand[2], "insert into public.payments (user_id,plan_code,period,amount) values (%s,'starter','week',1)", (cand[2],))
denied('6e paiement en attente refusé', run(cand[2], "insert into public.payments (user_id,plan_code,period,amount) values (%s,'starter','week',1)", (cand[2],)), 'too_many_pending')
denied('un utilisateur ne valide pas son paiement', run(cand[2], "update public.payments set status='paid'"), 'permission denied')
denied('un utilisateur ne supprime pas ses paiements', run(cand[2], "delete from public.payments"), 'permission denied')
check('chacun ne voit que ses paiements', run(cand[3], "select count(*) from public.payments").one() == 0 and run(cand[2], "select count(*) from public.payments").one() == 5)
check('l’admin voit les paiements et est notifié', run(admin, "select count(*) from public.payments").one() == 5 and su("select count(*) from public.user_notifications where user_id=%s and title like 'Paiement Wave%%'", (admin,)).one() >= 5)
pays = [x[0] for x in su("select id from public.payments where user_id=%s order by id", (cand[2],)).rows]
denied('seul un admin valide un paiement', run(cand[2], "select public.admin_review_payment(%s,true)", (pays[0],)), 'forbidden')
r = run(admin, "select public.admin_review_payment(%s,true,'ok Wave')", (pays[0],)); check('validation du paiement', r.ok and r.one() == 'paid', r.err)
row = su("select plan_code, subscription_status, plan_period, extract(epoch from plan_ends_at-now())/86400 from public.profiles where id=%s", (cand[2],)).rows[0]
check('formule activée pour 30 jours', row[:3] == ('starter', 'active', 'month') and 29.9 < float(row[3]) < 30.1, row)
check('abonnement actif enregistré', su("select count(*) from public.subscriptions where user_id=%s and status='active'", (cand[2],)).one() == 1)
check('paiement marqué payé avec relecteur', su("select status, reviewed_by::text, paid_at is not null from public.payments where id=%s", (pays[0],)).rows[0] == ('paid', admin, True))
check('l’utilisateur est notifié', su("select count(*) from public.user_notifications where user_id=%s and title='Paiement validé'", (cand[2],)).one() == 1)
check('journal d’audit alimenté', su("select count(*) from public.audit_events where event_type='payment.paid'").one() == 1)
denied('double validation impossible', run(admin, "select public.admin_review_payment(%s,true)", (pays[0],)), 'already_reviewed')
r = run(admin, "select public.admin_review_payment(%s,true)", (pays[1],)); assert r.ok, r.err
row = su("select extract(epoch from plan_ends_at-now())/86400 from public.profiles where id=%s", (cand[2],)).one()
check('seconde validation (semaine) : le temps déjà acheté est conservé (30 + 7 jours)', 36.9 < float(row) < 37.1, row)
check('une seule ligne d’abonnement active', su("select count(*) from public.subscriptions where user_id=%s and status='active'", (cand[2],)).one() == 1 and su("select count(*) from public.subscriptions where user_id=%s", (cand[2],)).one() == 2)
r = run(admin, "select public.admin_review_payment(%s,false,'Introuvable')", (pays[2],)); check('refus du paiement', r.ok and r.one() == 'rejected', r.err)
check('refus : aucune formule accordée', su("select count(*) from public.payments where id=%s and status='rejected'", (pays[2],)).one() == 1)
check('journal : lecture réservée à l’admin', run(cand[2], "select count(*) from public.audit_events").one() == 0 and run(admin, "select count(*) from public.audit_events").one() >= 3)
denied('écriture dans le journal refusée', run(cand[2], "insert into public.audit_events (event_type,description) values ('x','faux')"), 'permission denied')
denied('écriture dans subscriptions refusée', run(cand[2], "insert into public.subscriptions (user_id,plan_code) values (%s,'professional')", (cand[2],)), 'permission denied')
check('lire son abonnement', run(cand[2], "select count(*) from public.subscriptions").one() == 2)
a = run(cand[2], "select public.my_access()").one()
check('my_access : niveau 1, source paid', a['tier']['rank'] == 1 and a['tier']['source'] == 'paid' and a['tier']['period'] == 'week', a)
a = run(rec1, "select public.my_access()").one()
check('my_access recruteur : limites Entreprise', a['limits']['offers'] == 5 and a['limits']['contacts'] == 5 and a['limits']['visibleApplications'] is None and a['organizationVerified'] is True, a)
a = run(rec2, "select public.my_access()").one()
check('my_access recruteur en essai', a['tier']['source'] == 'trial' and a['limits']['offers'] == 5, a)
r = run(admin, "select public.admin_grant_plan(%s,'professional','year')", (cand[4],)); check('admin accorde une formule', r.ok, r.err)

# ------------------------------------------------------------------ talents et mises en relation
print('G. Catalogue des talents et mises en relation')
r = run(cand[3], "insert into public.talent_profiles (user_id,public_id,visible,status,boost_until,approved_at,admin_note,headline,category,country,summary,display_mode) values (%s,'PIRATE0000000000',true,'approved',now()+interval '99 days',now(),'ok','Développeuse web','informatique','Côte d’Ivoire','Bonjour','initial') returning public_id,status,boost_until,approved_at,consent_at is not null", (cand[3],))
check('profil talent : statut, mise en avant et identifiant imposés', r.ok and r.rows[0][0] != 'PIRATE0000000000' and r.rows[0][1:] == ('pending', None, None, True), (r.err, r.rows))
pub3 = su("select public_id from public.talent_profiles where user_id=%s", (cand[3],)).one()
check('catalogue : profil en attente invisible', run('anon', "select count(*) from public.talent_catalog").one() == 0)
su("update public.talent_profiles set status='approved', approved_at=now() where user_id=%s", (cand[3],))
rows = run('anon', "select display_name, headline, premium, boosted from public.talent_catalog").rows
check('catalogue public : nom abrégé « Prénom I. »', rows == [('Candidat K.', 'Développeuse web', False, False)], rows)
cols = [d[0] for d in (lambda c: (c.execute("select * from public.talent_catalog limit 0"), c.description)[1])(conn.cursor())]; conn.rollback()
check('catalogue : ni identifiant de compte ni e-mail', 'user_id' not in cols and 'email' not in cols and 'name' not in cols, cols)
denied('anon ne lit pas talent_profiles directement', run('anon', "select * from public.talent_profiles"), 'permission denied')
check('un autre candidat ne lit pas talent_profiles', run(cand[5], "select count(*) from public.talent_profiles").one() == 0)
r = run(cand[3], "update public.talent_profiles set summary='Nouveau texte' where user_id=%s returning status", (cand[3],))
check('modifier le contenu remet le profil en validation', r.ok and r.rows[0][0] == 'pending', (r.err, r.rows))
check('… et le retire du catalogue', run('anon', "select count(*) from public.talent_catalog").one() == 0)
su("update public.talent_profiles set status='approved', approved_at=now() where user_id=%s", (cand[3],))
r = run(cand[3], "update public.talent_profiles set visible=false where user_id=%s returning status", (cand[3],)); check('masquer son profil ne demande pas de nouvelle validation', r.ok and r.rows[0][0] == 'approved', (r.err, r.rows))
check('… et le profil disparaît du catalogue', run('anon', "select count(*) from public.talent_catalog").one() == 0)
run(cand[3], "update public.talent_profiles set visible=true where user_id=%s", (cand[3],))
check('… puis revient', run('anon', "select count(*) from public.talent_catalog").one() == 1)
denied('boost : réservé au Premium payant', run(cand[3], "select public.boost_my_profile()"), 'plan_required')
su("update public.profiles set trial_ends_at=now()-interval '1 day', plan_code='professional', subscription_status='active', plan_period='month', plan_ends_at=now()+interval '9 days' where id=%s", (cand[3],))
r = run(cand[3], "select public.boost_my_profile()"); check('boost Premium : 7 jours', r.ok, r.err)
rows = run('anon', "select boosted, premium from public.talent_catalog").rows
check('catalogue : profil mis en avant et Premium', rows == [(True, True)], rows)
r = run(cand[3], "update public.talent_profiles set boost_until=null, summary=summary where user_id=%s returning boost_until is not null", (cand[3],)); check('boost_until ignoré dans une modification directe', r.ok and r.rows[0][0] is True, (r.err, r.rows))
# mises en relation
su("update public.profiles set trial_ends_at=now()-interval '1 day' where id=%s", (rec2,))
args = ('Acme', 'Awa Test', 'awa@acme.test', '0700000000', 'recrutement', 'Nous cherchons une développeuse.', [pub3, 'INCONNU000000000'])
denied('formule Gratuit : aucune mise en relation', run(rec2, "select public.request_contact(%s,%s,%s,%s,%s,%s,%s)", args), 'contact_quota_reached')
denied('un candidat ne demande pas de mise en relation', run(cand[1], "select public.request_contact(%s,%s,%s,%s,%s,%s,%s)", args), 'forbidden')
denied('demande invalide (e-mail)', run(rec1, "select public.request_contact(%s,%s,%s,%s,%s,%s,%s)", ('Acme', 'Awa', 'pas-un-mail', None, None, 'x', [])), 'invalid_request')
r = run(rec1, "select public.request_contact(%s,%s,%s,%s,%s,%s,%s)", args); check('demande de mise en relation envoyée (Entreprise)', r.ok and r.one() > 0, r.err)
rid = r.one() if r.ok else 0
check('seul le talent public et approuvé est rattaché', su("select count(*) from public.contact_request_talents where request_id=%s", (rid,)).one() == 1)
check('le recruteur lit sa demande, pas rec2', run(rec1, "select count(*) from public.contact_requests").one() == 1 and run(rec2, "select count(*) from public.contact_requests").one() == 0)
check('le recruteur lit les talents de sa demande', run(rec1, "select count(*) from public.contact_request_talents").one() == 1 and run(rec2, "select count(*) from public.contact_request_talents").one() == 0)
denied('insertion directe dans contact_requests refusée', run(rec1, "insert into public.contact_requests (company,contact_name,email,message) values ('a','b','c@d.e','m')"), 'permission denied')
check('admin notifié de la demande', su("select count(*) from public.user_notifications where user_id=%s and title like 'Nouvelle demande%%'", (admin,)).one() == 1)
for i in range(4): assert run(rec1, "select public.request_contact(%s,%s,%s,%s,%s,%s,%s)", args).ok
denied('6e demande du mois refusée (quota 5)', run(rec1, "select public.request_contact(%s,%s,%s,%s,%s,%s,%s)", args), 'contact_quota_reached')
run(rec1, "select public.track_profile_view(%s)", (pub3,)); run(rec1, "select public.track_profile_view(%s)", (pub3,)); run(rec2, "select public.track_profile_view(%s)", (pub3,))
check('visites comptées pour la formule Entreprise seulement', su("select n from public.profile_views where user_id=%s", (cand[3],)).one() == 2)
check('le candidat lit ses visites, pas un autre', run(cand[3], "select count(*) from public.profile_views").one() == 1 and run(cand[5], "select count(*) from public.profile_views").one() == 0)

# ------------------------------------------------------------------ messages, notifications, atelier, actualités
print('H. Messages, notifications, atelier, contenus')
r = run('anon', "insert into public.contact_messages (name,email,subject,message) values ('Visiteur','v@x.test','Bonjour','Message')"); check('formulaire de contact ouvert aux visiteurs', r.ok, r.err)
denied('statut imposé à « new »', run('anon', "insert into public.contact_messages (name,email,subject,message,status) values ('V','v@x.test','S','M','done')"), 'row-level security')
denied('message trop long refusé', run('anon', "insert into public.contact_messages (name,email,subject,message) values ('V','v@x.test','S',%s)", ('x' * 6000,)), 'check')
denied('anon ne lit pas les messages', run('anon', "select * from public.contact_messages"), 'permission denied')
check('un connecté non admin ne lit pas les messages', run(cand[1], "select count(*) from public.contact_messages").one() == 0)
check('l’admin lit les messages', run(admin, "select count(*) from public.contact_messages").one() == 1)
nid = su("select id from public.user_notifications where user_id=%s limit 1", (cand[2],)).one()
r = run(cand[2], "update public.user_notifications set is_read=true where id=%s", (nid,)); check('marquer une notification comme lue', r.ok and r.rc == 1, r.err)
denied('modifier le titre d’une notification refusé', run(cand[2], "update public.user_notifications set title='piraté' where id=%s", (nid,)), 'permission denied')
denied('créer une notification refusé', run(cand[2], "insert into public.user_notifications (user_id,title) values (%s,'x')", (cand[3],)), 'permission denied')
r = run(cand[3], "update public.user_notifications set is_read=true where id=%s", (nid,)); check('lire/modifier la notification d’un autre : 0 ligne', r.ok and r.rc == 0)
r = run(cand[1], "insert into public.workspaces (user_id,version,data) values (%s,1,%s)", (cand[1], json.dumps({'cv': [{'nom': 'Mon CV'}]}))); check('atelier : sauvegarde', r.ok, r.err)
check('atelier : lecture privée', run(cand[1], "select count(*) from public.workspaces").one() == 1 and run(cand[2], "select count(*) from public.workspaces").one() == 0)
denied('atelier : écriture dans l’espace d’un autre', run(cand[2], "insert into public.workspaces (user_id,data) values (%s,'{}')", (cand[1],)), 'row-level security')
su("insert into public.news_posts (title,body,status,published_at) values ('Brouillon','b','draft',null), ('Lancement','b','published',now())")
check('actualités publiées seulement pour anon', run('anon', "select count(*) from public.news_posts").one() == 1)
denied('un utilisateur n’écrit pas d’actualité', run(cand[1], "insert into public.news_posts (title,body) values ('x','y')"), 'row-level security')
nn = su("select id from public.news_posts where status='published'").one()
r = run(admin, "select public.admin_notify_news(%s)", (nn,)); check('l’admin prévient les candidats actifs', r.ok and r.one() >= 8, (r.err, r.rows))
denied('un candidat ne diffuse pas d’actualité', run(cand[1], "select public.admin_notify_news(%s)", (nn,)), 'forbidden')
check('média public lisible', run('anon', "select count(*) from public.media_items").ok)
denied('un utilisateur n’ajoute pas de média', run(cand[1], "insert into public.media_items (kind,source,url) values ('image','url','http://x')"), 'row-level security')
check('organisations vérifiées visibles publiquement sans coordonnées', run('anon', "select name from public.public_organizations").rows == [('Acme SARL',)])
denied('anon ne lit pas organizations', run('anon', "select * from public.organizations"), 'permission denied')
for who, label in ((rec2, 'connecté'), ('anon', 'visiteur')):
    denied(f'vue publique non modifiable ({label})', run(who, "update public.public_organizations set name='piraté'"), 'permission denied')
    denied(f'vue publique : suppression refusée ({label})', run(who, "delete from public.public_organizations"), 'permission denied')
    denied(f'catalogue non modifiable ({label})', run(who, "update public.talent_catalog set headline='x'"))   # vue jointure : jamais modifiable
check('le nom de l’organisation n’a pas été modifié', su("select name from public.organizations where id=%s", (org1,)).one() == 'Acme SARL')
denied('TRUNCATE refusé à un connecté', run(cand[1], "truncate public.plans"), 'permission denied')
denied('TRUNCATE refusé à un visiteur', run('anon', "truncate public.plans"), 'permission denied')
check('le rôle service_role (serveur) garde un accès complet', run('service', "select count(*) from public.profiles").one() >= 10 and run('service', "select public.setting('trial_days')").one() == '7')

check('un autre recruteur ne lit pas organizations', run(rec2, "select count(*) from public.organizations").one() == 0)

# ------------------------------------------------------------------ suspension
print('I. Suspension de compte')
denied('un admin ne se suspend pas lui-même', run(admin, "select public.admin_set_account_status(%s,'suspended')", (admin,)), 'cannot_change_self')
r = run(admin, "select public.admin_set_account_status(%s,'suspended')", (cand[8],)); check('suspension', r.ok, r.err)
check('connexion bloquée côté Auth (banned_until)', su("select banned_until from auth.users where id=%s", (cand[8],)).one() is not None)
denied('un compte suspendu ne candidate plus', run(cand[8], "insert into public.job_applications (offer_id,user_id) values (%s,%s)", (offC, cand[8])), 'forbidden')
run(admin, "select public.admin_set_account_status(%s,'active')", (cand[8],))
check('réactivation', su("select account_status, banned_until is null from public.profiles p join auth.users u on u.id=p.id where p.id=%s", (cand[8],)).rows[0] == ('active', True))

# ------------------------------------------------------------------ stockage
print('J. Stockage de fichiers')
def obj(who, bucket, name): return run(who, "insert into storage.objects (bucket_id,name,owner) values (%s,%s,%s)", (bucket, name, who if who not in ('su', 'anon') else None))
check('buckets créés (media public, 2 privés)', su("select string_agg(id||':'||public::text, ',' order by id) from storage.buckets").one() == 'applications:false,media:true,org-documents:false')
check('justificatif dans son dossier d’organisation', obj(rec1, 'org-documents', f'{org1}/kbis.pdf').ok)
denied('justificatif dans le dossier d’une autre organisation', obj(rec1, 'org-documents', f'{org1 + 1}/kbis.pdf'), 'row-level security')
denied('un candidat ne dépose pas de justificatif', obj(cand[1], 'org-documents', f'{org1}/x.pdf'), 'row-level security')
check('rec2 ne lit pas le justificatif de rec1', run(rec2, "select count(*) from storage.objects where bucket_id='org-documents'").one() == 0)
check('rec1 lit son justificatif', run(rec1, "select count(*) from storage.objects where bucket_id='org-documents'").one() == 1)
check('admin lit les justificatifs', run(admin, "select count(*) from storage.objects where bucket_id='org-documents'").one() == 1)
check('candidat : CV dans son dossier', obj(cand[1], 'applications', f'{cand[1]}/cv.pdf').ok)
denied('candidat : CV dans le dossier d’un autre', obj(cand[1], 'applications', f'{cand[2]}/cv.pdf'), 'row-level security')
check('le recruteur lit le CV d’un candidat dont il voit la candidature', run(rec1, "select count(*) from storage.objects where bucket_id='applications'").one() == 1)
check('un autre recruteur ne le lit pas', run(rec2, "select count(*) from storage.objects where bucket_id='applications'").one() == 0)
check('nom de dossier invalide : aucune erreur, aucune ligne', obj('su', 'applications', 'pas-un-uuid/x.pdf').ok and run(rec1, "select count(*) from storage.objects where name like 'pas-un-uuid/%%'").one() == 0)
denied('un recruteur n’écrit pas dans media', obj(rec1, 'media', 'a.png'), 'row-level security')
check('l’admin écrit dans media', obj(admin, 'media', 'a.png').ok)

# ------------------------------------------------------------------ structure
print('K. Contrôles de structure')
rls = su("select count(*) filter (where relrowsecurity), count(*) from pg_class where relnamespace='public'::regnamespace and relkind='r'").rows[0]
check('RLS activée sur toutes les tables', rls[0] == rls[1] == 22, rls)
anon_tabs = sorted(x[0] + ':' + x[1] for x in su("select table_name, privilege_type from information_schema.role_table_grants where grantee='anon' and table_schema='public'").rows)
check('droits de anon : lecture des contenus publics + insertion de messages seulement',
      anon_tabs == sorted(['plans:SELECT', 'news_posts:SELECT', 'media_items:SELECT', 'app_settings:SELECT', 'contact_messages:INSERT', 'talent_catalog:SELECT', 'public_organizations:SELECT']), anon_tabs)
anon_fn = sorted(x[0] for x in su("select p.proname from pg_proc p where p.pronamespace='public'::regnamespace and has_function_privilege('anon', p.oid, 'execute')").rows)
check('fonctions appelables par anon', anon_fn == ['bump_offer_views', 'display_name'], anon_fn)
auth_fn = sorted(x[0] for x in su("select p.proname from pg_proc p where p.pronamespace='public'::regnamespace and has_function_privilege('authenticated', p.oid, 'execute')").rows)
expected = sorted(['is_admin','has_role','application_visible','my_tier_rank','can_see_applicant','display_name','my_access','request_contact','track_profile_view','boost_my_profile',
                   'admin_review_payment','admin_grant_plan','admin_set_account_status','admin_notify_news','bump_offer_views'])
check('fonctions appelables par un connecté', auth_fn == expected, sorted(set(auth_fn) ^ set(expected)))
priv = su("select grantee, table_name, privilege_type from information_schema.role_table_grants where table_schema='public' and grantee in ('anon','authenticated') and privilege_type in ('TRUNCATE','REFERENCES','TRIGGER')").rows
check('aucun droit TRUNCATE / REFERENCES / TRIGGER pour anon et authenticated', priv == [], priv[:3])
vw = su("select grantee, table_name, privilege_type from information_schema.role_table_grants where table_schema='public' and table_name in ('talent_catalog','public_organizations') and grantee in ('anon','authenticated') and privilege_type<>'SELECT'").rows
check('les vues publiques n’ont que le droit de lecture', vw == [], vw)
unsafe = su("select p.proname from pg_proc p where p.pronamespace='public'::regnamespace and p.prosecdef and not exists (select 1 from unnest(coalesce(p.proconfig,'{}')) c where c like 'search_path=%%')").rows
check('toutes les fonctions security definer fixent search_path', unsafe == [], unsafe)

print(f'\n{passed} réussis, {failed} échecs')
if fails: print('Échecs :', *fails, sep='\n  - ')
sys.exit(1 if failed else 0)
