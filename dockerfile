FROM node:20

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

# Gera os binários do Prisma para o ambiente Linux
RUN npx prisma generate

EXPOSE 3333

CMD ["npm", "run", "dev"]
