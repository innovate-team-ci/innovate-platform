## Ce que change cette modification

## Vérifications
- [ ] Aucun mot de passe, clé « secret » / `service_role` ou fichier `.env` dans le code
- [ ] Si la base change : nouvelle migration dans `supabase/migrations/` (jamais de modification d'une migration déjà appliquée) et `supabase/all-in-one.sql` régénéré
- [ ] Si une table est ajoutée : RLS activée + règles + `grant` explicites (voir docs/SECURITE.md)
- [ ] Testé sur mobile (petit écran)
