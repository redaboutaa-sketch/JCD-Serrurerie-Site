#!/usr/bin/env bash
# Vérifie qu'un environnement JCD est sain : deploy/healthcheck.sh <preprod|prod>
set -euo pipefail
ENV="${1:?usage: healthcheck.sh <preprod|prod>}"
C="jcd-$ENV-web"
for i in $(seq 1 30); do
  s="$(docker inspect -f '{{.State.Health.Status}}' "$C" 2>/dev/null || echo absent)"
  [ "$s" = healthy ] && break
  sleep 2
done
[ "$s" = healthy ] || { echo "ECHEC: $C état=$s" >&2; docker logs --tail 50 "$C" >&2 || true; exit 1; }
echo ">> $C healthy"
# Contrôle interne (sans passer par Internet)
docker exec "$C" wget -qO- http://127.0.0.1:8080/api/healthz | grep -q '"ok"'
docker exec "$C" wget -qO- http://127.0.0.1:8080/ | grep -q 'JCD Serrurier Wattignies'
docker exec "$C" wget -q --spider http://127.0.0.1:8080/videos/presentation-jcd-v2.mp4
echo ">> contenu servi OK ($(docker exec "$C" cat /usr/share/nginx/site/.version))"
