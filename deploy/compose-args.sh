#!/usr/bin/env bash
# Affiche les arguments -f/--env-file docker compose d'un environnement : compose-args.sh <preprod|prod>
ROOT="$(cd "$(dirname "$0")/.." && pwd)"; ENV="$1"; E="$ROOT/deploy/$ENV.env"
printf -- '-f %s ' "$ROOT/deploy/compose.$ENV.yml"
if [ "$ENV" = preprod ] && grep -q '^JCD_VALIDATION_HOST=1' "$E" 2>/dev/null; then
  printf -- '-f %s ' "$ROOT/deploy/compose.preprod-validation.yml"
fi
printf -- '--env-file %s' "$E"
