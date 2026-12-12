#!/usr/bin/env bash
# Déploie JCD Serrurier : deploy/deploy.sh <preprod|prod> [git-ref]
# - construit l'image jcd-serrurier-web:<sha> depuis le working tree (ou le ref donné via git worktree)
# - mémorise l'image précédente (rollback), démarre, attend "healthy", fait un smoke test via Traefik.
set -euo pipefail
ENV="${1:?usage: deploy.sh <preprod|prod> [git-ref]}"
REF="${2:-HEAD}"
case "$ENV" in preprod|prod) ;; *) echo "env invalide: $ENV" >&2; exit 2;; esac
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
ENVFILE="$ROOT/deploy/$ENV.env"
COMPOSE="$ROOT/deploy/compose.$ENV.yml"
LOCK=/run/lock/vps-shared-infra.lock
[ -f "$ENVFILE" ] || { echo "manquant: $ENVFILE (voir .env.example)" >&2; exit 1; }
chmod 600 "$ENVFILE"

cd "$ROOT"
SHA="$(git rev-parse --short=12 "$REF")"
if [ "$REF" = "HEAD" ] && [ -n "$(git status --porcelain -- . ':!deploy/*.env')" ]; then
  SHA="$SHA-dirty"
fi
TAG="$SHA"

echo ">> build jcd-serrurier-web:$TAG"
if [ "$REF" = "HEAD" ]; then
  docker build --build-arg GIT_SHA="$TAG" -t "jcd-serrurier-web:$TAG" "$ROOT"
else
  TMP="$(mktemp -d)"; trap 'git -C "$ROOT" worktree remove --force "$TMP/src" 2>/dev/null || true' EXIT
  git worktree add --detach "$TMP/src" "$REF" >/dev/null
  docker build --build-arg GIT_SHA="$TAG" -t "jcd-serrurier-web:$TAG" "$TMP/src"
fi

set_kv() { if grep -q "^$1=" "$ENVFILE"; then sed -i "s|^$1=.*|$1=$2|" "$ENVFILE"; else echo "$1=$2" >> "$ENVFILE"; fi; }
CUR="$(grep -E '^JCD_IMAGE_TAG=' "$ENVFILE" | cut -d= -f2- || true)"
if [ -n "$CUR" ] && [ "$CUR" != "$TAG" ]; then set_kv JCD_PREVIOUS_TAG "$CUR"; fi
set_kv JCD_IMAGE_TAG "$TAG"

echo ">> compose up ($ENV, image $TAG, précédente: ${CUR:-aucune})"
flock -w 600 "$LOCK" docker compose -f "$COMPOSE" --env-file "$ENVFILE" up -d --remove-orphans

"$ROOT/deploy/healthcheck.sh" "$ENV"
echo ">> OK : $ENV déployé en $TAG"
