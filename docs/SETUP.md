# Mise en place : GitHub, Supabase, Netlify (ou Vercel)

Ce guide suit l'ordre à respecter. Comptez 45 minutes la première fois.
Tout ce qui est **secret** (mots de passe, clés « secret ») reste dans votre gestionnaire de mots de passe ou dans les réglages des services : **jamais dans le code, jamais dans le chat**.

## 0. Vue d'ensemble

| Brique | Rôle | Où ça vit |
|---|---|---|
| **GitHub** (organisation `innovate-team-ci`, dépôt privé `innovate-platform`) | Le code, l'historique, les équipes, la CI | github.com |
| **Supabase** | Base PostgreSQL, comptes (Auth), fichiers (Storage), règles de sécurité (RLS) | supabase.com |
| **Netlify** *(recommandé en production)* ou **Vercel** | Héberge le site Next.js `apps/web` | netlify.com / vercel.com |
| **InfinityFree** (innovate.kesug.com) | Site PHP v9 actuel, gardé tant que le nouveau site n'est pas équivalent | FTP, comme avant |
| **Flutter** (plus tard) | Application mobile, branchée sur le même Supabase | `apps/mobile` |

Contenu du dépôt :

```
apps/web          site Next.js (responsive, mobile d'abord)
apps/legacy-php   site PHP v9 actuel (référence, déployé par FTP)
apps/mobile       future application Flutter
ia/               futurs travaux IA
supabase/         migrations SQL + all-in-one.sql + tests
scripts/          push-github.ps1/.sh, supabase-setup.ps1, check-secrets.sh
docs/             ces guides
```

## 1. Ce qu'il faut sur votre PC

- **Git** : https://git-scm.com/downloads (vous l'avez déjà : vous poussez vers GitHub).
- **Node.js LTS** : https://nodejs.org (pour le site et pour la CLI Supabase). Vérifiez : `node -v` (22 ou plus récent ; 20.9 minimum).
- *(Optionnel)* **GitHub CLI** `gh` : https://cli.github.com, puis `gh auth login`. Sert seulement à donner les droits d'accès aux 6 équipes en une commande.

Décompressez `innovate-platform.zip` dans un dossier simple, par exemple `C:\Users\ourag\innovate-platform-source`.

> Si Windows bloque un script téléchargé, utilisez la forme `powershell -NoProfile -ExecutionPolicy Bypass -File …` des commandes ci-dessous : elle ne change aucun réglage de votre PC.

## 2. GitHub : envoyer le code (1 ligne)

Dans PowerShell, placez-vous dans le dossier décompressé, puis :

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\push-github.ps1
```

Le script :
1. clone `https://github.com/innovate-team-ci/innovate-platform.git` dans `C:\Users\<vous>\innovate-platform` (GitHub vous demande de vous connecter dans le navigateur la première fois) ;
2. copie les fichiers **sans rien supprimer** ;
3. lance le **contrôle anti-secrets** : s'il trouve un `config.php`, un `.env`, une clé `sb_secret_…`, un jeton GitHub ou une URL de base avec mot de passe, il **s'arrête sans rien envoyer** ;
4. vous montre ce qui va partir et demande confirmation ;
5. fait le commit et `git push` vers `main`, **sans jamais forcer**.

Variantes :

```powershell
# essai : montre ce qui serait envoyé, n'envoie rien
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\push-github.ps1 -DryRun

# sans question + droits des 6 équipes (nécessite gh connecté avec un compte propriétaire de l'organisation)
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\push-github.ps1 -Yes -GrantTeams
```

Droits donnés par `-GrantTeams` : `developpement` = maintain, `securite` / `base-de-donnees` / `design` / `ia` = push (écriture), `communication` = triage. Si un nom d'équipe diffère, le script le signale ; réglez alors à la main : dépôt > Settings > Collaborators and teams.

Pas de PowerShell ? Les mêmes commandes à la main (dans le dossier décompressé) :

```powershell
git init -b main
git remote add origin https://github.com/innovate-team-ci/innovate-platform.git
git add -A
git status          # vérifiez qu'aucun config.php, .env ni fichier .zip n'apparaît
git commit -m "Plateforme Innovate"
git push -u origin main
```

**Après le premier envoi**, travaillez dans le dossier cloné (`C:\Users\<vous>\innovate-platform`) avec le Git habituel (`git pull`, `git add`, `git commit`, `git push`). Ne relancez le script depuis le zip que pour une mise à jour complète : il remplace les fichiers du même nom par votre version locale.

À régler sur GitHub (une fois) :
- **CODEOWNERS** (`.github/CODEOWNERS`) demande automatiquement la relecture de l'équipe concernée sur une pull request. Pour que ce soit *obligatoire*, il faut une règle de protection de branche sur `main` ; sur un dépôt **privé**, cette option dépend du plan GitHub de l'organisation (vérifiez dans Settings > Branches).
- Activez **Settings > Code security** : alertes Dependabot et « Secret scanning » si votre plan les propose.
- La CI (`.github/workflows/ci.yml`) se lance seule à chaque push : recherche de secrets, compilation du site, tests de la base, contrôle de syntaxe PHP. Elle n'a jamais tourné sur GitHub au moment de la livraison : si un job échoue au premier passage, lisez son journal, c'est probablement un réglage à ajuster.

## 3. Supabase : créer le projet et la base complète

### 3.1 Organisation et projet

1. Sur la page « Create an organization » : nom `Innovate`, type *Startup* (ou *Company*), plan **Free**.
2. **New project** : nom `innovate-platform`.
3. **Database password** : cliquez sur « Generate », **copiez-le dans votre gestionnaire de mots de passe** (Supabase ne le réaffiche pas ; on peut le réinitialiser, jamais le relire).
4. **Region** : il n'y a pas de région Afrique. Prenez une région d'**Europe** (Paris, Londres, Irlande ou Francfort).
5. Notez l'**identifiant du projet** : 20 lettres, visible dans l'adresse `https://supabase.com/dashboard/project/<IDENTIFIANT>`.

Limites du plan gratuit à connaître : 2 projets actifs, base de 500 Mo, 1 Go de fichiers, **mise en pause après environ une semaine sans activité**, **pas de sauvegarde quotidienne**. Pour le produit payant, prévoyez le plan Pro (25 $/mois) : il apporte les sauvegardes et supprime la pause. Chiffres relevés en décembre 2026 : revérifiez sur supabase.com/pricing.

### 3.2 Les clés (ce qui est public, ce qui ne l'est pas)

Dans le tableau de bord : **Project Settings > API Keys** (ou le bouton **Connect**).

| Clé | Forme | Usage |
|---|---|---|
| URL du projet | `https://<identifiant>.supabase.co` | publique |
| Clé **publishable** | `sb_publishable_…` | **publique** : site et application mobile. La sécurité vient des règles RLS de la base |
| Clé **secret** | `sb_secret_…` | **serveur uniquement**. Contourne toutes les règles. Jamais dans le navigateur, jamais dans l'app mobile, jamais dans une variable `NEXT_PUBLIC_…`, jamais dans Git |

Le site actuel n'utilise **que** l'URL et la clé publishable. Vous n'avez pas besoin de la clé secret pour avancer.

### 3.3 Envoyer la base (schéma + sécurité + données de départ)

**Méthode A, automatique** (Node.js requis) :

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\supabase-setup.ps1
```

Le script demande l'identifiant du projet, ouvre le navigateur pour vous connecter à Supabase, demande le mot de passe de la base en **saisie masquée** (gardé en mémoire le temps du script, jamais écrit sur le disque), lie le projet, affiche les migrations à appliquer (essai à blanc), demande confirmation, puis applique `supabase/migrations/*.sql`.

**Méthode B, sans rien installer** (la plus sûre si la méthode A coince) :

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\supabase-setup.ps1 -CopySql
```

Puis Supabase > **SQL Editor** > *New query* > `Ctrl+V` > **Run**. Le script SQL peut être rejoué sans danger (il ne détruit pas les données existantes ; les réglages que vous avez modifiés ne sont pas écrasés).

**Vérification** (SQL Editor) :

```sql
select count(*) from information_schema.tables where table_schema = 'public' and table_type = 'BASE TABLE';  -- 22
select id, public from storage.buckets order by id;                                                           -- applications, media, org-documents
select code, price_month from public.plans order by sort_order;                                              -- les 6 offres
```

> La base a été testée sur un PostgreSQL 16 local (207 contrôles de sécurité, dans les deux modes de droits par défaut de Supabase). Elle **n'a pas été exécutée sur un vrai projet Supabase** depuis cet environnement : si le SQL Editor affiche une erreur, copiez le message complet et envoyez-le moi, ne modifiez pas le SQL à la main.

### 3.4 Réglages Auth

**Authentication > URL Configuration** :
- *Site URL* : l'adresse publique principale (au début, `http://localhost:3000`).
- *Redirect URLs* : ajoutez
  - `http://localhost:3000/auth/callback`
  - `https://<votre-site>.netlify.app/auth/callback` (quand le site existe)
  - `https://<votre-domaine>/auth/callback` (quand vous avez un domaine)

**Authentication > Sign In / Providers > Email** : laissez « Confirm email » activé.
Attention : le service d'e-mails intégré de Supabase est très limité (quelques messages par heure) et sert aux essais. Avant l'ouverture au public, branchez votre propre SMTP (Authentication > SMTP Settings). Sinon les inscriptions seront bloquées.

### 3.5 Premier administrateur

1. Créez votre compte sur le site (page *Inscription*, rôle candidat ou recruteur).
2. Confirmez l'e-mail.
3. Dans **SQL Editor** :

```sql
update public.profiles set role = 'super_admin' where email = 'VOTRE-ADRESSE@exemple.com';
```

(L'éditeur SQL est le seul endroit où cette promotion est possible : un compte normal ne peut pas se donner ce rôle, c'est testé.)

### 3.6 Paiement Wave (paiement manuel)

Il n'y a pas de passerelle de paiement. Le client paie sur votre Wave, l'administrateur valide le paiement. Renseignez vos coordonnées affichées au client :

```sql
update public.app_settings set setting_value = 'Nom du bénéficiaire' where setting_key = 'pay_name';
update public.app_settings set setting_value = '+225 …'             where setting_key = 'pay_wave';
update public.app_settings set setting_value = 'https://pay.wave.com/…' where setting_key = 'pay_wave_link';
update public.app_settings set setting_value = 'Indiquez votre e-mail dans la référence.' where setting_key = 'pay_note';
```

(Dans le nouveau site, l'écran d'administration qui édite ces réglages n'est pas encore construit : voir `docs/PARITE.md`.)

## 4. Tester le site chez vous

```powershell
cd apps\web
copy .env.example .env.local
notepad .env.local        # collez l'URL du projet et la clé sb_publishable_… (jamais la clé secret)
npm install
npm run dev               # http://localhost:3000
```

`.env.local` est ignoré par Git. Contrôles : `/api/health` répond, `/offres` s'affiche, l'inscription crée un compte, `/compte` demande une connexion.

## 5. Mettre le site en ligne

### Netlify (recommandé)

Pourquoi lui : le plan gratuit **autorise les projets commerciaux** (au moment de la vérification, décembre 2026). Il est donné avec 300 crédits par mois, un déploiement en production en coûte 15 : environ 20 déploiements par mois, à surveiller. Revérifiez sur netlify.com/pricing.

1. Netlify > **Add new project > Import an existing project > GitHub** > autorisez l'organisation `innovate-team-ci` > choisissez `innovate-platform`.
2. **Base directory** : `apps/web` (le fichier `netlify.toml` à la racine le précise aussi). Build command `npm run build`. Next.js 16 est détecté automatiquement, ne mettez pas de dossier de publication.
3. **Environment variables** (Project configuration > Environment variables) :
   - `NEXT_PUBLIC_SUPABASE_URL` = l'URL du projet
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = la clé **publishable** `sb_publishable_…`
4. Déployez, puis ajoutez l'adresse Netlify dans les *Redirect URLs* de Supabase (§3.4).
5. Si l'accès au site est demandé (nouveaux projets), publiez-le dans les réglages du projet.

### Vercel (option)

**Attention, point de licence** : le plan gratuit *Hobby* est réservé à un usage **personnel et non commercial**. Un site qui vend des abonnements doit passer au plan **Pro (20 $/mois)**. Tant que le site est un prototype, Hobby convient.
1. Vercel > **Add New > Project** > importez `innovate-team-ci/innovate-platform` (l'organisation GitHub doit autoriser l'application Vercel).
2. **Root Directory** : `apps/web`. Framework : Next.js (détecté).
3. Mêmes deux variables d'environnement que pour Netlify.
4. Ajoutez l'adresse `*.vercel.app` dans les *Redirect URLs* de Supabase.

**Notre conseil : un seul hébergeur en production** (Netlify), pour éviter deux sites qui divergent. Vercel peut servir d'aperçu si vous le souhaitez, jamais pour recevoir de vrais paiements tant que vous êtes en Hobby.

### Le site PHP v9 (innovate.kesug.com)

Il ne peut pas tourner sur Netlify ni Vercel (pas de PHP). Il reste sur InfinityFree, envoyé par FTP comme avant, avec **son propre** `api/config.php` (jamais dans GitHub). Il sert de filet de sécurité jusqu'à ce que le nouveau site fasse la même chose.

## 6. Plus tard : l'application mobile

Flutter, dans `apps/mobile`, branchée sur **le même projet Supabase** : mêmes comptes, mêmes tables, mêmes règles de sécurité. L'application ne contient que l'URL et la clé publishable. Il faudra ajouter son lien de retour (deep link) dans les *Redirect URLs* Auth. Le site Next.js étant déjà responsive, on peut aussi l'installer comme application web sur téléphone en attendant.

## 7. Dépannage

| Symptôme | Cause probable |
|---|---|
| `push-github.ps1` : « Fichiers sensibles détectés » | Un `config.php`, `.env` ou une clé est dans le dossier : retirez-le, relancez. C'est le comportement voulu |
| `git push` refusé | Quelqu'un a poussé avant vous, ou vous n'avez pas le droit d'écriture sur le dépôt : `git pull --rebase origin main`, puis relancer ; sinon vérifier l'équipe dans Settings > Collaborators and teams |
| Le script dit que Git ne connaît pas votre identité | `git config --global user.name "Votre nom"` et `git config --global user.email "vous@exemple.com"` |
| Supabase : « password authentication failed » | Mauvais mot de passe de base : Project Settings > Database > Reset database password |
| Le site se déploie mais la page blanche / erreur de configuration | Variables `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY` absentes ou mal copiées (sans espace ni guillemets). Redéployez après les avoir ajoutées |
| Connexion : le lien de l'e-mail revient sur une erreur | L'adresse du site n'est pas dans les *Redirect URLs* Supabase (§3.4) |
| Inscription : « registration_closed » | Le réglage `registration_open` vaut `0` : `update public.app_settings set setting_value='1' where setting_key='registration_open';` |
| Plus d'e-mails d'inscription | Limite du service d'e-mails intégré : branchez un SMTP (§3.4) |
| Le site Supabase ne répond plus après quelques jours d'inactivité | Plan gratuit mis en pause : bouton « Restore project » dans le tableau de bord |

## 8. Ce qui n'a pas été testé ici

- Les scripts `.ps1` n'ont **pas pu être exécutés** dans l'environnement où ils ont été écrits (pas de PowerShell). Ils ont été relus ligne à ligne et vérifiés pour leur syntaxe. Leur équivalent bash (`scripts/push-github.sh`) a, lui, été exécuté contre un dépôt de test : premier envoi, mise à jour, coéquipier qui pousse avant, aucun secret envoyé.
- Aucun test sur un vrai projet Supabase, ni sur de vrais comptes GitHub, Netlify ou Vercel : tout a été testé sur une base PostgreSQL locale et un site lancé en local.
- Les données de l'ancien site MariaDB ne sont **pas** migrées (voir `docs/PARITE.md`).
