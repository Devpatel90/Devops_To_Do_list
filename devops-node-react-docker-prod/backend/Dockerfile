# backend Dockerfile (multi-stage not required here, but keep a prod stage)
FROM node:18-alpine AS base
WORKDIR /app
COPY package*.json ./

FROM base AS deps
RUN npm install --omit=dev

FROM base AS prod
COPY --from=deps /app/node_modules ./node_modules
COPY . .
ENV NODE_ENV=production
EXPOSE 5000
CMD ["node", "index.js"]
