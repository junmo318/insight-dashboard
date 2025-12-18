# Stage 1: build React app
FROM node:20 AS build-stage

WORKDIR /app

# Copy package files and install dependencies
COPY frontend/package*.json ./
RUN npm install

# Copy all frontend files
COPY frontend/ .

# Build production React files
RUN npm run build

# Stage 2: serve with Nginx
FROM nginx:stable-alpine

# Copy built React files from build-stage
COPY --from=build-stage /app/dist /usr/share/nginx/html

# Copy custom Nginx config
COPY nginx/default.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
