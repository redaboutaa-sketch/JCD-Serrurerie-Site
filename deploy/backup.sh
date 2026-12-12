#!/usr/bin/env bash
# Sauvegarde JCD Serrurier (site statique, aucune donnée dynamique) :
#   image Docker en service + fichiers d'environnement + bundle Git complet.
# Destination : /opt/backups/jcd-serrurerie/<date>/ ; conserve les 7 plus récentes.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
DEST_ROOT=/opt/backups/jcd-serrurerie
DEST="$DEST_ROOT/$(date +%Y%m%d-%H%M%S)"
mkdir -p "$DEST"; chmod 700 "$DEST_ROOT" "$DEST"
TAGS=""
for ENV in preprod prod; do
  F="$ROOT/deploy/$ENV.env"; [ -f "$F" ] || continue
  cp -p "$F" "$DEST/$ENV.env"
  T="$(grep -E '^JCD_IMAGE_TAG=' "$F" | cut -d= -f2-)"; [ -n "$T" ] && TAGS="$TAGS jcd-serrurier-web:$T"
done
# shellcheck disable=SC2086
[ -n "$TAGS" ] && docker save $(echo $TAGS | tr ' ' '\n' | sort -u) | gzip -1 > "$DEST/images.tar.gz"
git -C "$ROOT" bundle create "$DEST/repo.bundle" --all 2>/dev/null
( cd "$DEST" && sha256sum ./* > SHA256SUMS )
echo ">> sauvegarde : $DEST"; ls -lh "$DEST"
# Rotation : garder les 7 dernières sauvegardes (noms horodatés uniquement)
ls -1d "$DEST_ROOT"/2[0-9][0-9][0-9][0-1][0-9][0-3][0-9]-[0-9][0-9][0-9][0-9][0-9][0-9] 2>/dev/null | head -n -7 | while read -r old; do
  find "$old" -mindepth 1 -maxdepth 1 -type f -delete && rmdir "$old"
done
