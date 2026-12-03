# Imagen base oficial ligera de Node.js 24 sobre Linux Alpine
FROM node:24-alpine

# Directorio de trabajo dentro del contenedor
WORKDIR /usr/src/app

# Copiar manifiestos e instalar dependencias de producción
COPY package*.json ./
RUN npm ci --omit=dev

# Copiar el código fuente de la aplicación
COPY . .

# Ejecutar con usuario sin privilegios por seguridad
USER node

# Documentar el puerto en el que escucha el servidor
EXPOSE 3000

# Comando para arrancar la aplicación
CMD ["npm", "start"]
