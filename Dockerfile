FROM node:24-alpine

RUN mkdir /app
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

COPY . .

CMD ["npm", "start"]