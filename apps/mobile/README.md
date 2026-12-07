# Application mobile (Flutter) — à venir

Le site web (`apps/web`) passe en premier. L'application mobile viendra ensuite et utilisera **la même base Supabase**
(mêmes comptes, mêmes règles de sécurité) : aucune règle métier n'est à réécrire, elles sont dans `supabase/migrations/`.

Quand on démarre : `flutter create .` dans ce dossier, puis le paquet `supabase_flutter` avec l'URL du projet et la clé **publishable**
(jamais la clé secrète dans une application mobile).
