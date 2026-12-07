#!/usr/bin/env bash
# Refuse un dépôt qui contient un fichier de secrets ou une clé reconnaissable.
# Utilisable en local (avant de pousser) et dans la CI.
set -euo pipefail
cd "$(cd "$(dirname "$0")/.." && pwd)"
LIST() { if git rev-parse --git-dir >/dev/null 2>&1; then git ls-files --cached --others --exclude-standard; else find . -type f -not -path './node_modules/*' -not -path './.git/*' -not -path '*/.next/*' | sed 's|^\./||'; fi; }
bad=$(LIST | grep -E '(^|/)(\.env(\..*)?|config\.php|[^/]*\.pem|[^/]*\.key|\.supabase-db-password.*)$' | grep -vE '(^|/)(\.env\.example|config\.sample\.php)$' || true)
if [ -n "$bad" ]; then echo "Fichiers sensibles détectés (ne jamais les pousser) :" >&2; echo "$bad" >&2; exit 1; fi
pat='sb_secret_[A-Za-z0-9_-]{10,}|eyJ[A-Za-z0-9_-]{15,}\.[A-Za-z0-9_-]{15,}\.[A-Za-z0-9_-]{15,}|ghp_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{30,}|gho_[A-Za-z0-9]{30,}|postgres(ql)?://[^:@/ ]+:[^@/ ]{6,}@'
hits=$(LIST | grep -vE '^(docs/|supabase/tests/)|package-lock\.json$|\.(png|jpg|jpeg|gif|webp|ico|woff2?|zip)$' | xargs -r grep -InE "$pat" 2>/dev/null || true)
if [ -n "$hits" ]; then echo "Clé ou mot de passe probable dans le code :" >&2; echo "$hits" | cut -c1-160 >&2; exit 1; fi
echo "OK : aucun secret détecté."
