FROM node:22-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:22-alpine
WORKDIR /app
ENV PORT=4000
ENV NG_ALLOWED_HOSTS=localhost,127.0.0.1
COPY --from=build /app/dist/gif-scout ./
USER node
EXPOSE 4000
CMD ["node", "server/server.mjs"]