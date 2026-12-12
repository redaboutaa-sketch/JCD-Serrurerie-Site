#!/usr/bin/env bash
# Revient à l'image précédente : deploy/rollback.sh <preprod|prod> [tag]
# Sans tag : utilise JCD_PREVIOUS_TAG. Images disponibles : docker images jcd-serrurier-web
set -euo pipefail
ENV="${1:?usage: rollback.sh <preprod|prod> [tag]}"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
ENVFILE="$ROOT/deploy/$ENV.env"
CUR="$(grep -E '^JCD_IMAGE_TAG=' "$ENVFILE" | cut -d= -f2-)"
TARGET="${2:-$(grep -E '^JCD_PREVIOUS_TAG=' "$ENVFILE" | cut -d= -f2-)}"
[ -n "$TARGET" ] || { echo "aucune version précédente connue" >&2; exit 1; }
docker image inspect "jcd-serrurier-web:$TARGET" >/dev/null || { echo "image absente: $TARGET (voir restore.sh)" >&2; exit 1; }
sed -i "s|^JCD_IMAGE_TAG=.*|JCD_IMAGE_TAG=$TARGET|; s|^JCD_PREVIOUS_TAG=.*|JCD_PREVIOUS_TAG=$CUR|" "$ENVFILE"
echo ">> rollback $ENV : $CUR -> $TARGET"
flock -w 600 /run/lock/vps-shared-infra.lock docker compose -f "$ROOT/deploy/compose.$ENV.yml" --env-file "$ENVFILE" up -d
"$ROOT/deploy/healthcheck.sh" "$ENV"
