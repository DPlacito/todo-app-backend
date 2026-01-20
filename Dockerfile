# Etapa 1: Builder
FROM node:20.19.4-alpine AS builder

WORKDIR /app

# Copiar package files
COPY package*.json ./

# Instalar TODAS las dependencias
RUN npm ci

# Copiar archivos de configuración
COPY tsconfig*.json ./
COPY nest-cli.json ./
COPY prisma.config.ts ./

# Copiar Prisma
COPY prisma ./prisma/

# Generar Prisma Client con placeholder
ENV DATABASE_URL="postgresql://placeholder:placeholder@localhost:5432/placeholder?schema=public"
RUN npx prisma generate

# Copiar código fuente
COPY . .

# Compilar la aplicación
RUN npm run build

# Verificar estructura de dist (debug)
RUN ls -la dist/ && echo "---" && ls -la dist/src/ || true

# Etapa 2: Production
FROM node:20.19.4-alpine

WORKDIR /app

# Copiar package files
COPY package*.json ./

# Instalar solo dependencias de producción
RUN npm ci --only=production

# Copiar Prisma config
COPY prisma.config.ts ./

# Copiar Prisma schema y migraciones
COPY prisma ./prisma/

# Generar Prisma Client con placeholder
ENV DATABASE_URL="postgresql://placeholder:placeholder@localhost:5432/placeholder?schema=public"
RUN npx prisma generate

# Copiar el código compilado desde la etapa builder
COPY --from=builder /app/dist ./dist

# Exponer puerto
EXPOSE 3000

# Comando de inicio (ajustado para buscar en dist/src/main.js)
CMD ["sh", "-c", "npx prisma migrate deploy && node dist/src/main.js"]
