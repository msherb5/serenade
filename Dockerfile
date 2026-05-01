FROM node:20-alpine
RUN npm install -g pnpm@9
WORKDIR /app

COPY package.json pnpm-workspace.yaml pnpm-lock.yaml* ./
COPY apps/api/package.json ./apps/api/
COPY packages/shared/package.json ./packages/shared/
RUN pnpm install --frozen-lockfile --ignore-scripts

COPY . .
ENV NODE_ENV=production
EXPOSE 3000
CMD ["pnpm", "--filter", "@serenade/api", "start"]
