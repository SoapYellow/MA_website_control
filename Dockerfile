# intermediate container
FROM node:18-alpine3.15 AS builder
WORKDIR /usr/app

COPY package*.json ./
RUN npm ci

COPY src ./src
COPY public ./public

RUN npm run react-build

EXPOSE 3000

# deployment container (https://hub.docker.com/r/abdennour/nginx-distroless-unprivileged)
FROM abdennour/nginx-distroless-unprivileged:1.19 as release
WORKDIR /usr/share/nginx/html

COPY --from=builder --chown=1001:0 /usr/app/build/. ./

EXPOSE 8080
USER 1001
