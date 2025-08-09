# Base image
FROM node:20-alpine

LABEL maintainer=""

RUN apk update && apk add --no-cache git && apk add --no-cache bash && apk add build-base

# Create app directory
WORKDIR /app

COPY package*.json ./

# Then install the NPM module
RUN npm install

# Copy current directory to APP folder
COPY . .

RUN npm run migration:run

# RUN npm run migrate -- core up

RUN npm run build

EXPOSE 9108
