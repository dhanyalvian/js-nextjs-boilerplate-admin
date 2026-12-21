# syntax=docker/dockerfile:1

# ---------- deps ----------
FROM oven/bun:1.4 AS deps
WORKDIR /app
COPY package.json bun.lock* ./
RUN bun install

# ---------- build ----------
FROM oven/bun:1.4 AS build
WORKDIR /app

# Baked into the client bundle at build time (NEXT_PUBLIC_*)
ARG NEXT_PUBLIC_APP_NAME="TMDB Dashboard"
ARG NEXT_PUBLIC_APP_DESC="-"
ARG NEXT_PUBLIC_CONFIG_API_INT_EP="/api/v1"
ARG NEXT_PUBLIC_CONFIG_IMAGE_REMOTE="https://image.tmdb.org/**"
ARG NEXT_PUBLIC_CONFIG_API_LIMIT=10
ARG NEXT_PUBLIC_CONFIG_API_DELAY=3000
ARG NEXT_PUBLIC_CONFIG_NOTIF_TIMEOUT=5000
ARG NEXT_PUBLIC_CONFIG_DEMO_ENABLED=true

ENV NEXT_PUBLIC_APP_NAME=${NEXT_PUBLIC_APP_NAME} \
    NEXT_PUBLIC_APP_DESC=${NEXT_PUBLIC_APP_DESC} \
    NEXT_PUBLIC_CONFIG_API_INT_EP=${NEXT_PUBLIC_CONFIG_API_INT_EP} \
    NEXT_PUBLIC_CONFIG_IMAGE_REMOTE=${NEXT_PUBLIC_CONFIG_IMAGE_REMOTE} \
    NEXT_PUBLIC_CONFIG_API_LIMIT=${NEXT_PUBLIC_CONFIG_API_LIMIT} \
    NEXT_PUBLIC_CONFIG_API_DELAY=${NEXT_PUBLIC_CONFIG_API_DELAY} \
    NEXT_PUBLIC_CONFIG_NOTIF_TIMEOUT=${NEXT_PUBLIC_CONFIG_NOTIF_TIMEOUT} \
    NEXT_PUBLIC_CONFIG_DEMO_ENABLED=${NEXT_PUBLIC_CONFIG_DEMO_ENABLED}

COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN bun run build

# ---------- runtime ----------
FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production

COPY --from=build /app/.next/standalone ./
COPY --from=build /app/.next/static ./.next/static
COPY --from=build /app/public ./public

EXPOSE 3000
ENV PORT=3000 HOSTNAME=0.0.0.0

CMD ["node", "server.js"]
