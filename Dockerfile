# ------------------------------------------------------------
# 1. Build stage
# ------------------------------------------------------------
FROM node:18-alpine AS builder

WORKDIR /app

# Install dependencies first (better caching)
COPY package.json package-lock.json ./
RUN npm install

# Copy the rest of the frontend code
COPY . .

# Build the static files
RUN npm run build


# ------------------------------------------------------------
# 2. Production stage (Nginx serving static files)
# ------------------------------------------------------------
FROM nginx:alpine

# Copy built frontend files from builder
COPY --from=builder /app/dist /usr/share/nginx/html

# Replace default nginx config (optional but recommended)
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
