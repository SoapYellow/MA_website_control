# intermediate container
FROM node:18-alpine3.15 AS builder
WORKDIR /usr/app

COPY package*.json ./
RUN npm ci

COPY src ./src
COPY public ./public

RUN npm run react-build

EXPOSE 3000

# deployment container
FROM node:18-alpine3.15 AS deploy
WORKDIR /usr/app

COPY --from=builder /usr/app/build ./

RUN npm i -g serve@14.0.1
CMD ["serve", "-s", "."]
