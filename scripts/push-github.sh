#!/usr/bin/env bash
# Envoie le code vers GitHub en une commande. N'efface rien, ne force jamais (pas de --force).
#   ./scripts/push-github.sh                       (propose tout, demande confirmation)
#   ./scripts/push-github.sh --yes --teams         (sans question + donne l'accès au dépôt aux 6 équipes, via gh)
# Options : --org NOM  --repo NOM  --branch main  --dest DOSSIER  --remote-url URL  --message "texte"  --yes  --teams
set -euo pipefail
SRC="$(cd "$(dirname "$0")/.." && pwd)"
ORG="innovate-team-ci"; REPO="innovate-platform"; BRANCH="main"; DEST="$HOME/innovate-platform"
REMOTE_URL=""; MSG=""; YES=0; TEAMS=0
while [ $# -gt 0 ]; do
  case "$1" in
    --org) ORG="$2"; shift 2;; --repo) REPO="$2"; shift 2;; --branch) BRANCH="$2"; shift 2;;
    --dest) DEST="$2"; shift 2;; --remote-url) REMOTE_URL="$2"; shift 2;; --message) MSG="$2"; shift 2;;
    --yes) YES=1; shift;; --teams) TEAMS=1; shift;;
    *) echo "Option inconnue : $1" >&2; exit 2;;
  esac
done
URL="${REMOTE_URL:-https://github.com/$ORG/$REPO.git}"
say() { printf '\n== %s\n' "$*"; }
command -v git >/dev/null || { echo "Git n'est pas installé : https://git-scm.com/downloads" >&2; exit 1; }

say "1/5  Dépôt local"
if [ -d "$SRC/.git" ]; then DEST="$SRC"; echo "Vous êtes déjà dans un dépôt Git : $DEST"
elif [ -d "$DEST/.git" ]; then echo "Dépôt déjà cloné : $DEST"
else
  echo "Clonage de $URL dans $DEST (GitHub peut vous demander de vous connecter)"
  git clone "$URL" "$DEST"
fi
cd "$DEST"
git remote get-url origin >/dev/null 2>&1 || git remote add origin "$URL"
git fetch origin >/dev/null 2>&1 || true
if git rev-parse --verify -q "origin/$BRANCH" >/dev/null; then
  git checkout -q "$BRANCH" 2>/dev/null || git checkout -q -b "$BRANCH" "origin/$BRANCH"
  git merge --ff-only "origin/$BRANCH" >/dev/null || { echo "Votre copie locale a divergé de GitHub. Arrêt, rien n'a été envoyé." >&2; exit 1; }
else
  git checkout -q -B "$BRANCH"
fi

if [ "$SRC" != "$DEST" ]; then
  say "2/5  Copie des fichiers (rien n'est supprimé dans le dépôt)"
  (cd "$SRC" && tar -cf - --exclude='.git' --exclude='node_modules' --exclude='.next' --exclude='.vercel' --exclude='.netlify' \
      --exclude='.env' --exclude='.env.local' --exclude='.env.production' --exclude='.env.development' --exclude='config.php' \
      --exclude='*.zip' --exclude='*.pem' --exclude='*.key' --exclude='.supabase-db-password*' .) | tar -xf -
else
  say "2/5  Copie : inutile (vous êtes déjà dans le dépôt)"
fi

say "3/5  Contrôle anti-secrets"
bash scripts/check-secrets.sh

say "4/5  Préparation du commit"
git add -A
if git diff --cached --quiet; then echo "Rien de nouveau à envoyer : GitHub est déjà à jour."; N=0
else
  N=$(git diff --cached --name-only | wc -l | tr -d ' ')
  echo "$N fichier(s) à envoyer. Exemples :"; git diff --cached --name-status | head -8
  NM=$(git diff --cached --name-status | grep -c '^M' || true)
  if [ "$NM" -gt 0 ] && git rev-parse --verify -q "origin/$BRANCH" >/dev/null && [ "$SRC" != "$DEST" ]; then
    echo "ATTENTION : $NM fichier(s) déjà présents sur GitHub vont être remplacés par votre version locale (lignes M)."
    echo "Si un coéquipier les a modifiés sur GitHub, ses changements seront écrasés dans cette version (ils restent récupérables dans l'historique Git)."
    echo "Liste complète :  git -C \"$DEST\" diff --cached --name-status"
  fi
  if [ "$YES" -ne 1 ]; then read -r -p "Envoyer vers $URL (branche $BRANCH) ? [o/N] " a; case "$a" in o|O|oui|y|Y) ;; *) echo "Annulé. Rien n'a été envoyé."; exit 0;; esac; fi
  git config user.email >/dev/null && git config user.name >/dev/null || { echo "Git ne connaît pas votre identité. Tapez :  git config --global user.name \"Votre nom\"  puis  git config --global user.email \"vous@exemple.com\"" >&2; exit 1; }
  if [ -z "$MSG" ]; then if git rev-parse --verify -q HEAD >/dev/null; then MSG="Mise à jour de la plateforme Innovate"; else MSG="Plateforme Innovate : site Next.js, base Supabase, site PHP v9"; fi; fi
  git commit -q -m "$MSG"
fi

say "5/5  Envoi vers GitHub"
if git rev-parse --verify -q HEAD >/dev/null; then
  if ! git push -u origin "HEAD:$BRANCH"; then
    echo "L'envoi a été refusé (quelqu'un a peut-être poussé avant vous, ou vous n'avez pas le droit d'écriture)." >&2
    echo "Rien n'a été forcé. Faites :  git pull --rebase origin $BRANCH  puis relancez ce script." >&2; exit 1
  fi
  echo "Terminé : https://github.com/$ORG/$REPO"
else echo "Aucun commit à envoyer."; fi

if [ "$TEAMS" -eq 1 ]; then
  say "Équipes : accès au dépôt"
  if ! command -v gh >/dev/null; then echo "L'outil gh (GitHub CLI) est absent : https://cli.github.com puis  gh auth login. Étape ignorée." >&2
  else
    for pair in developpement:maintain securite:push base-de-donnees:push design:push ia:push communication:triage; do
      slug="${pair%%:*}"; perm="${pair##*:}"
      if gh api --method PUT "orgs/$ORG/teams/$slug/repos/$ORG/$REPO" -f permission="$perm" >/dev/null 2>&1; then echo "  OK  équipe $slug -> $perm"
      else echo "  !!  équipe $slug : échec (nom différent ? droits d'organisation ?). À régler à la main dans Settings > Collaborators and teams."; fi
    done
  fi
fi
