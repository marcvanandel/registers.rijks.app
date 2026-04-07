# Stage 1: Build
FROM node:22-alpine AS builder
WORKDIR /app
RUN corepack enable && corepack prepare pnpm@latest --activate
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile
COPY . .
RUN pnpm run build

# Stage 2: Serve
# Hardened non-root nginx image from RijksICTGilde, listens on port 8080
FROM ghcr.io/rijksictgilde/nginx-base:2026.03.0
COPY --from=builder /app/dist /usr/share/nginx/html/
