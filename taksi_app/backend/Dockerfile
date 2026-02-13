# Multi-stage build
FROM node:20-alpine AS builder

WORKDIR /app

# Package.json ko'chirish
COPY package*.json ./

# Dependencies o'rnatish
RUN npm ci

# TypeScript kodi
COPY tsconfig.json ./
COPY src ./src
COPY prisma ./prisma

# TypeScript compile qilish
RUN npm run build

# Production image
FROM node:20-alpine

WORKDIR /app

# Production dependencies
COPY package*.json ./
RUN npm ci --only=production

# Prisma client
COPY --from=builder /app/node_modules/.prisma ./node_modules/.prisma

# Compiled code
COPY --from=builder /app/dist ./dist
COPY prisma ./prisma

# Non-root user
RUN addgroup -g 1001 -S nodejs
RUN adduser -S nodejs -u 1001
USER nodejs

EXPOSE 3000

# Database migration va server run
CMD ["sh", "-c", "npx prisma migrate deploy && node dist/index.js"]
