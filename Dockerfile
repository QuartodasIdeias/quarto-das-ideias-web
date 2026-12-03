FROM node:22-slim

WORKDIR /app

COPY package.json ./
RUN npm install --no-audit --no-fund

COPY . .
RUN npm run build

ENV NODE_ENV=production
ENV PORT=3095

EXPOSE 3095

CMD ["node", "--experimental-sqlite", "server/index.js"]
