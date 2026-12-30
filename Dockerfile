# --- Shared base: install deps and copy source ---
FROM node:22-slim AS base

# python3/make/g++ are needed by better-sqlite3 native build (required by package.json)
RUN apt-get update && apt-get install -y python3 make g++ && rm -rf /var/lib/apt/lists/*

RUN corepack enable

WORKDIR /app

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml .npmrc ./
RUN pnpm install --frozen-lockfile

COPY . .


# --- Builder for the app (adapter-node, SSR + SQLite) ---
FROM base AS builder-app
ENV DEPLOY_TARGET=app
RUN pnpm run build
RUN pnpm prune --prod


# --- App runtime: node + SQLite ---
FROM node:22-slim AS app

# curl is used by Docker/Coolify healthchecks against /health
RUN apt-get update && apt-get install -y --no-install-recommends curl && rm -rf /var/lib/apt/lists/*

WORKDIR /app

RUN groupadd --gid 1001 nodejs && \
	useradd --uid 1001 --gid nodejs --shell /bin/bash --create-home nodejs

COPY --from=builder-app --chown=nodejs:nodejs /app/build ./build
COPY --from=builder-app --chown=nodejs:nodejs /app/package.json ./
COPY --from=builder-app --chown=nodejs:nodejs /app/node_modules ./node_modules

RUN mkdir -p /data && chown nodejs:nodejs /data
VOLUME /data

EXPOSE 3000

ENV NODE_ENV=production
ENV PORT=3000
ENV DATABASE_PATH=/data/freeform.db
ENV DEPLOY_TARGET=app

CMD chown -R nodejs:nodejs /data && exec su nodejs -c "node build/index.js"
