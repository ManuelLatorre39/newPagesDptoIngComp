FROM node:20-slim

WORKDIR /app

# Configurar variables de entorno
ENV NODE_ENV=development

RUN chown -R node:node /app

USER node

# Copiar archivos de dependencias primero para mejor caching
COPY --chown=node:node package*.json ./

RUN npm install

# Copiar el resto del código
COPY --chown=node:node . .

EXPOSE 5173

# Healthcheck para verificar que Vite está funcionando
HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
  CMD node -e "require('http').get('http://localhost:5173', (r) => {process.exit(r.statusCode === 200 ? 0 : 1)})" || exit 1

CMD ["npm", "run", "dev", "--", "--host"]