# Parité : ce qui est fait, ce qui reste

Le nouveau site (Next.js + Supabase) remplace le site PHP v9 **progressivement**. Légende : ✅ fait et testé en local · 🟡 fait côté base, écran pas encore construit · ❌ pas fait.

## Base de données (Supabase)

✅ Les 22 tables, les règles de sécurité, les quotas, les formules (6), les réglages par défaut, les 3 espaces de fichiers, les fonctions (`my_access`, `request_contact`, `track_profile_view`, `bump_offer_views`, `boost_my_profile`, `admin_review_payment`, `admin_grant_plan`, `admin_set_account_status`, `admin_notify_news`) et les vues publiques. Détail : `docs/SECURITE.md`.

## Site web (`apps/web`)

| Domaine | Site PHP v9 | Nouveau site | Base |
|---|---|---|---|
| Accueil | ✅ | ✅ page d'accueil simple | – |
| Liste des offres publiées | ✅ | ✅ `/offres` | ✅ |
| Inscription / connexion / déconnexion | ✅ | ✅ (candidat ou recruteur, confirmation par e-mail) | ✅ |
| Page « mon compte » + niveau d'accès (essai, formule) | ✅ | ✅ `/compte` | ✅ |
| Détail d'une offre, postuler | ✅ | ❌ | ✅ |
| Profil candidat, CV (modèles, exports), lettres de motivation, studio | ✅ | ❌ | 🟡 |
| Mes candidatures, notifications | ✅ | ❌ | ✅ |
| Annuaire des talents (public) | ✅ | ❌ | ✅ vue `talent_catalog` |
| Espace recruteur : organisation, dépôt d'offres, candidatures, demandes de contact, statistiques | ✅ | ❌ | ✅ |
| Abonnements : choisir une formule, déclarer un paiement Wave | ✅ | ❌ | ✅ |
| Administration : utilisateurs, organisations, offres, candidatures, talents, paiements, réglages, actualités, médias, messages, journal | ✅ | ❌ | ✅ (fonctions `admin_*`) |
| Pages publiques : tarifs, marchés, actualités, à propos, aide, contact, CGU, confidentialité | ✅ | ❌ | ✅ (tarifs, actualités, contact) |
| Alertes e-mail de nouvelles offres | ✅ | ❌ | ❌ |
| Limitation de débit (30 offres/jour) | ✅ | ❌ | ❌ |
| Mode hors-ligne (service worker) | ✅ | ❌ | – |
| Application mobile | – | ❌ (à venir, Flutter) | ✅ même base |

**Conséquence** : le site PHP v9 reste la version de production. Le nouveau site est une **base saine** (sécurité, comptes, offres publiques), pas un remplaçant complet.

## Données existantes

❌ **Les données du site PHP ne sont pas migrées.** Environ 8 comptes réels existent. Deux voies :
1. Les personnes se réinscrivent sur le nouveau site (le plus simple et le plus sûr).
2. Un script d'import (export CSV de MariaDB → tables Supabase, comptes créés via l'API d'administration d'Auth). Non écrit. La reprise des mots de passe existants n'est **pas vérifiée** : ne la promettez pas.

À faire avant : une copie de la base MariaDB actuelle, et ne jamais la placer dans le dépôt.

## Ordre conseillé pour la suite

1. Détail d'une offre + candidature (candidat).
2. Espace recruteur : organisation, publication d'offre.
3. Abonnements et paiement Wave (déclaration + validation admin).
4. Administration minimale : validation des organisations, des offres, des paiements.
5. CV et lettres.
6. Application mobile Flutter sur la même base.
7. Bascule du nom de domaine, puis arrêt du site PHP.
