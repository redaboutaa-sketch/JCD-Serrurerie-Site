# syntax=docker/dockerfile:1
# JCD Serrurier — image statique (build Vite -> nginx). Aucun backend Node permanent.

# ---------- build ----------
FROM node:24-bookworm-slim AS build
WORKDIR /src
# pnpm >= 10.16 requis (minimumReleaseAge dans pnpm-workspace.yaml)
RUN npm install -g pnpm@10 --no-fund --no-audit
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml .npmrc tsconfig.base.json tsconfig.json ./
COPY lib ./lib
COPY artifacts/jcd-serrurier ./artifacts/jcd-serrurier
COPY artifacts/jcd-serrurier-video ./artifacts/jcd-serrurier-video
COPY attached_assets ./attached_assets
RUN pnpm install --frozen-lockfile \
      --filter "@workspace/jcd-serrurier..." \
      --filter "@workspace/jcd-serrurier-video..."
ENV NODE_ENV=production
RUN BASE_PATH=/ pnpm --filter @workspace/jcd-serrurier run build \
 && BASE_PATH=/jcd-serrurier-video/ pnpm --filter @workspace/jcd-serrurier-video run build

# ---------- runtime ----------
FROM nginx:stable-alpine AS runtime
COPY deploy/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /src/artifacts/jcd-serrurier/dist/public /usr/share/nginx/site
COPY --from=build /src/artifacts/jcd-serrurier-video/dist/public /usr/share/nginx/video
ARG GIT_SHA=unknown
LABEL org.opencontainers.image.revision=$GIT_SHA \
      org.opencontainers.image.title="jcd-serrurier-web"
RUN echo "$GIT_SHA" > /usr/share/nginx/site/.version
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD wget -qO- http://127.0.0.1:8080/api/healthz >/dev/null || exit 1
