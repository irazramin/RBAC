# syntax=docker/dockerfile:1

FROM node:20-alpine AS base
WORKDIR /app

# Install production dependencies only
FROM base AS deps
COPY package.json package-lock.json ./
RUN npm ci --omit=dev

# Production image
FROM base AS runner
ENV NODE_ENV=production

RUN addgroup -S app && adduser -S app -G app

COPY --from=deps /app/node_modules ./node_modules
COPY package.json package-lock.json ./
COPY src ./src

USER app

EXPOSE 8000

HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD wget -qO- http://127.0.0.1:8000/api/v1/health || exit 1

CMD ["npm", "start"]
