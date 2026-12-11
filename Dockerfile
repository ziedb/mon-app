FROM node:22-alpine

ENV NODE_ENV=production
WORKDIR /app

# Installer les dépendances en premier (meilleur cache Docker)
COPY package*.json ./
RUN npm install --omit=dev && npm cache clean --force

# Copier le code de l'application
COPY server.js ./
COPY public ./public

# Exécuter en utilisateur non-root
USER node

EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s \
  CMD wget -qO- http://localhost:3000/api/taches || exit 1

CMD ["node", "server.js"]
