# syntax=docker/dockerfile:1

# ---- Build stage: compile the static site ----
FROM node:24-alpine AS builder
WORKDIR /app

# Install dependencies first (this layer is cached unless package files change).
# Use `npm install` (not `npm ci`): the lockfile is generated on Windows and omits
# Linux/musl-only optional native deps (@emnapi/*). npm ci is strict and hard-fails
# on those; npm install resolves the correct deps for THIS container's platform.
COPY package.json package-lock.json ./
RUN npm install --no-audit --no-fund

# Copy the rest and build. Vite reads .env / .env.production here and BAKES the
# VITE_TOOL_* URLs into the JS bundle — this is build time, not runtime.
COPY . .
RUN npm run build

# ---- Serve stage: minimal Nginx serving the built files ----
FROM nginx:alpine AS runner
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]