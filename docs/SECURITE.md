# Sécurité : les règles du jeu

## 1. Principe

Le navigateur et l'application mobile parlent **directement** à Supabase avec la clé *publishable* (publique). Ce n'est donc pas le site qui protège les données : c'est **la base elle-même**, grâce aux règles **RLS** (Row Level Security) et aux déclencheurs (triggers) qui font respecter les règles métier. Si quelqu'un contourne le site et appelle l'API à la main, il se heurte aux mêmes règles.

## 2. Ce qui est en place dans la base

- **RLS activée sur les 22 tables**, avec des politiques explicites. Sans politique, personne ne lit rien.
- **Droits explicites** (`GRANT`/`REVOKE`) : Supabase n'ouvre plus automatiquement les nouvelles tables du schéma `public` à l'API (nouveaux projets depuis le 30 mai 2026, tous les projets le 30 octobre 2026). Nos migrations retirent tout à `anon` et `authenticated`, puis redonnent seulement le nécessaire (c'est vérifié table par table dans les tests). Sur un projet Supabase récent, une table ajoutée plus tard reste donc fermée tant qu'on ne l'ouvre pas explicitement ; sur un très ancien projet, contrôlez les privilèges par défaut (voir §4).
- **Visiteur non connecté (`anon`)** : peut lire les formules, les actualités, les médias, quelques réglages publics (inscriptions ouvertes, maintenance, durée d'essai, quotas d'essai), les offres publiées (sans coordonnées de contact ni identifiant de l'employeur) et les vues publiques `talent_catalog` (noms abrégés, sans e-mail ni identifiant) et `public_organizations` (organisations vérifiées seulement). Il peut écrire un message de contact. Rien d'autre. Les coordonnées de paiement Wave (`pay_*`) ne sont lisibles que par les utilisateurs connectés.
- **Rôles** : `candidate`, `recruiter`, `super_admin`. L'inscription ne peut **jamais** créer un `super_admin`, même si on le demande dans les métadonnées (testé). Le premier administrateur se nomme depuis le SQL Editor (voir `docs/SETUP.md` §3.5).
- **Colonnes protégées** : un utilisateur ne peut pas modifier son propre rôle, son statut de compte, son essai, sa formule ni son abonnement ; seules l'administration et le SQL Editor le peuvent.
- **Règles métier appliquées par la base** : une offre doit être relue avant publication ; l'organisation doit être vérifiée ; le nombre d'offres actives et de demandes de contact suit la formule (quota sur 30 jours glissants) ; un recruteur gratuit ne voit que 5 candidatures ; le montant d'un paiement vient de la table des formules, pas du navigateur ; un talent modifié repasse en modération.
- **Fonctions** (RPC) en `security definer` avec `search_path` vide, pour empêcher le détournement par un schéma piégé. Leur exécution n'est accordée qu'aux rôles prévus.
- **Fichiers** (Storage) : `media` est public (images et vidéos publiées), `org-documents` et `applications` sont **privés** et protégés par dossier : on n'accède qu'aux fichiers de son propre dossier, ou à ceux que la règle métier autorise. Types et tailles de fichiers limités.
- **Journal d'audit** : les actions d'administration sont enregistrées ; personne côté client ne peut écrire dedans ni l'effacer.

Contrôle : `supabase/tests/run.sh` rejoue les migrations et exécute **207 vérifications** dans les deux modes de droits par défaut de Supabase. À relancer après toute modification des migrations.

## 3. Secrets : ce qui ne va jamais dans Git

| Secret | Où il vit |
|---|---|
| Mot de passe de la base Supabase | Gestionnaire de mots de passe. Saisi seulement dans `supabase-setup.ps1` (masqué, en mémoire) |
| Clé `sb_secret_…` (ex-service_role) | Réglages serveur d'un hébergeur, si un jour du code serveur en a besoin. **Jamais** `NEXT_PUBLIC_…`, jamais dans l'app mobile |
| Jetons GitHub (`ghp_…`, `github_pat_…`) | Connexion via le navigateur (Git Credential Manager). Jamais dans un fichier |
| `api/config.php` du site PHP | Sur le serveur InfinityFree uniquement. Modèle : `config.sample.php` |
| Comptes de test / données réelles | Pas de vraies données personnelles dans le dépôt |

Trois barrières : `.gitignore` (bloque `.env*`, `config.php`, `*.pem`, `*.key`), `scripts/check-secrets.sh` / contrôle intégré à `push-github.ps1` (refusent l'envoi) et la **CI** GitHub (refuse la fusion).

**Si une clé ou un mot de passe a fuité** (envoyé dans un chat, un e-mail, un commit) :
1. Considérez-la comme compromise **même si vous supprimez le message ou le fichier** : l'historique Git et les journaux la gardent.
2. Supabase : Project Settings > API Keys > régénérer la clé ; Database > Reset database password.
3. GitHub : Settings > Developer settings > révoquer le jeton.
4. Mettez à jour la nouvelle valeur dans Netlify/Vercel et redéployez.

## 4. Ajouter une table ou une vue plus tard

Toute nouvelle table suit ces quatre points **dans la même migration** :

```sql
create table public.ma_table (...);
alter table public.ma_table enable row level security;
create policy "..." on public.ma_table for select to authenticated using (...);
grant select on public.ma_table to authenticated;   -- seulement ce qui est nécessaire
grant all on public.ma_table to service_role;
```

Une **vue** s'exécute avec les droits de son créateur : réservez-la à `select`, ne lui donnez aucun droit d'écriture, et n'y appelez pas de fonction réservée à un rôle plus fort que le lecteur. Puis relancez `supabase/tests/run.sh` et régénérez `supabase/all-in-one.sql` :

```bash
cat supabase/migrations/*.sql > supabase/all-in-one.sql
```

## 5. Limites connues (à traiter avant d'ouvrir largement)

- **Formulaire de contact** : un visiteur non connecté peut y écrire sans limite ni CAPTCHA. Risque de spam à traiter (CAPTCHA, limitation de débit côté Netlify/Edge, ou formulaire passant par une fonction serveur).
- **Pas de limitation de débit** côté site (le site PHP limitait la publication d'offres à 30 par jour ; ce n'est pas reproduit).
- **E-mails** : service intégré de Supabase très limité ; SMTP à brancher.
- **Administrateurs sans double authentification** : Supabase Auth sait faire du TOTP, ce n'est pas encore imposé.
- **En-têtes HTTP** : les en-têtes de base sont posés (`nosniff`, `X-Frame-Options`, politique de référent) ; **pas de Content-Security-Policy** pour l'instant.
- **Sauvegardes** : aucune sur le plan Supabase gratuit. Avant d'avoir de vrais clients, passez au plan Pro ou planifiez des exports.
- **Mise en pause** du projet gratuit après environ une semaine sans activité.
- **Le tout est jeune** : une revue de sécurité par une personne indépendante (équipe `securite`) est recommandée avant d'encaisser de l'argent.
