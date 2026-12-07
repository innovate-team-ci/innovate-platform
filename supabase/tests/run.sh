#!/usr/bin/env bash
# Teste les migrations Supabase sur un PostgreSQL LOCAL jetable (jamais sur votre vrai projet).
# Usage :  PGHOST=localhost PGPORT=5432 PGUSER=postgres PGPASSWORD=... ./supabase/tests/run.sh [legacy]
#   (sans argument) = comportement actuel de Supabase : aucun droit par défaut sur les nouvelles tables
#   legacy          = ancien comportement : droits par défaut accordés à anon/authenticated
set -euo pipefail
cd "$(dirname "$0")/.."                      # dossier supabase/
HOST="${PGHOST:-localhost}"
case "$HOST" in *supabase*|*pooler*|*amazonaws*) echo "Refus : $HOST ressemble à un vrai projet. Ces tests créent et suppriment une base." >&2; exit 2;; esac
export PGHOST="$HOST" PGPORT="${PGPORT:-5432}" PGUSER="${PGUSER:-postgres}"
DB="${TEST_DB:-innovate_test}"
PSQL=(psql -v ON_ERROR_STOP=1 -q)
"${PSQL[@]}" -d postgres -c "drop database if exists $DB" -c "create database $DB"
"${PSQL[@]}" -d "$DB" -f tests/stub.sql
[ "${1:-}" = "legacy" ] && "${PSQL[@]}" -d "$DB" -f tests/stub_legacy_defaults.sql
for pass in 1 2; do                           # 2e passage : les migrations doivent pouvoir être rejouées
  for f in migrations/*.sql; do "${PSQL[@]}" -d "$DB" -f "$f" 2>&1 | grep -iv "^NOTICE\|^psql:.*NOTICE" || true; done
done
cat migrations/*.sql | diff -q - all-in-one.sql >/dev/null || { echo "all-in-one.sql n'est pas à jour : cat migrations/*.sql > all-in-one.sql" >&2; exit 3; }
python3 tests/sql_tests.py "$DB"
