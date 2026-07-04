# syntax=docker/dockerfile:1

# ---- Build stage: compile the static site ----
FROM node:22-alpine AS builder
WORKDIR /app

# Install dependencies first (this layer is cached unless package files change)
COPY package.json package-lock.json ./
RUN npm ci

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