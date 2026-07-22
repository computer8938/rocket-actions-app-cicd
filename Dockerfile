# 경량 Node 베이스
FROM node:20-slim

WORKDIR /app

# 의존성 먼저 (레이어 캐시)
COPY package.json ./
RUN npm install --omit=dev

COPY server.js ./

ARG APP_VERSION=dev
ENV APP_VERSION=${APP_VERSION}

EXPOSE 8080
CMD ["node", "server.js"]
