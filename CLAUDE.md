# JCD Serrurier : notes de maintenance

- Le site servi est `artifacts/jcd-serrurier` (React/Vite, statique), avec en plus `artifacts/jcd-serrurier-video`, servi sous `/jcd-serrurier-video/`. `api-server`, `mockup-sandbox` et `lib/db` sont des restes du modèle Replit, ils ne sont pas déployés.
- Hébergement : VPS Hostinger, Traefik partagé (labels Docker uniquement : ne jamais modifier `/opt/traefik`), conteneurs `jcd-preprod-web` et `jcd-prod-web`, aucun port hôte.
- Déployer : toujours `deploy/deploy.sh preprod` d'abord, puis `deploy/deploy.sh prod`. Retour arrière : `deploy/rollback.sh <env>`. Doc complète : `docs/MIGRATION-HOSTINGER.md`.
- Opérations Docker partagées : verrou `flock /run/lock/vps-shared-infra.lock` (d'autres migrations tournent en parallèle sur ce VPS).
- Le build doit rester sur une image glibc (`node:24-bookworm-slim`) : les overrides pnpm excluent les binaires musl.
- Ne pas modifier le design, les coordonnées (06.25.96.43.70, jcd.serrurier@gmail.com, SIRET 878 586 221 00029) ni les zones d'intervention sans validation du propriétaire.
- Secrets dans `deploy/*.env` (ignorés par Git) et `/root/.jcd-preprod-credentials`. Ne jamais les committer.
