#!/usr/bin/env bash
# Restaure depuis une sauvegarde : deploy/restore.sh /opt/backups/jcd-serrurerie/<date> <preprod|prod>
set -euo pipefail
SRC="${1:?usage: restore.sh <dossier-sauvegarde> <preprod|prod>}"
ENV="${2:?usage: restore.sh <dossier-sauvegarde> <preprod|prod>}"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
( cd "$SRC" && sha256sum -c SHA256SUMS )
[ -f "$SRC/images.tar.gz" ] && gunzip -c "$SRC/images.tar.gz" | docker load
[ -f "$SRC/$ENV.env" ] || { echo "pas de $ENV.env dans $SRC" >&2; exit 1; }
cp -p "$SRC/$ENV.env" "$ROOT/deploy/$ENV.env"; chmod 600 "$ROOT/deploy/$ENV.env"
flock -w 600 /run/lock/vps-shared-infra.lock docker compose -f "$ROOT/deploy/compose.$ENV.yml" --env-file "$ROOT/deploy/$ENV.env" up -d
"$ROOT/deploy/healthcheck.sh" "$ENV"
echo ">> restauré $ENV depuis $SRC (le code source est dans $SRC/repo.bundle : git clone $SRC/repo.bundle)"
