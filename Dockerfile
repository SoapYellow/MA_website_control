FROM node:16-alpine

WORKDIR /usr/app
COPY package*.json ./
RUN yarn install

COPY src ./src
COPY public ./public

RUN yarn run react-build
RUN yarn global add serve

EXPOSE 3000
CMD ["serve", "-s", "build"]
