# Innovate : plateforme

Site web (responsive), base de données et, plus tard, application mobile d'**Innovate / INFINI-TECH**.

| Dossier | Contenu |
|---|---|
| `apps/web` | Site Next.js 16 + Supabase (Netlify ou Vercel) |
| `apps/legacy-php` | Site PHP v9 actuel (référence, déployé par FTP) |
| `apps/mobile` | Future application Flutter |
| `supabase` | Base PostgreSQL : migrations, `all-in-one.sql`, tests |
| `scripts` | Envoi vers GitHub, mise en place de Supabase, contrôle anti-secrets |
| `docs` | `SETUP.md` (installation), `SECURITE.md`, `PARITE.md` (état d'avancement) |

## Démarrer

Lisez **[docs/SETUP.md](docs/SETUP.md)**. En deux lignes (PowerShell, Windows) :

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\push-github.ps1      # code -> GitHub
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\supabase-setup.ps1   # base complète -> Supabase
```

## Règles

- Aucun secret dans Git (mots de passe, clés `sb_secret_…`, `config.php`, `.env`). Voir `docs/SECURITE.md`.
- Toute modification de la base passe par une migration dans `supabase/migrations`, puis `supabase/tests/run.sh`.
- Une pull request est relue par l'équipe concernée (`.github/CODEOWNERS`).
