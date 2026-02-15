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

EXPOSE 3000

# Healthcheck para verificar que el servidor está funcionando
HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
  CMD node -e "fetch('http://localhost:3000/api/auth/verify').then(r => process.exit(r.ok ? 0 : 1)).catch(() => process.exit(1))" || exit 1

CMD ["npm", "run", "dev"]