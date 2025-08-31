# 🚀 CP4 - Docker Compose

# Projeto simples utilizando Docker Compose com uma API Node.js (Express) e banco de dados PostgreSQL.

---

## 🧱 Estrutura do Projeto
# - API: Node.js com Prisma ORM
# - Banco: PostgreSQL

# A API e o banco rodam em containers separados e se comunicam por uma rede interna Docker chamada `CP4Docker_net`.

---

## ▶️ Como Executar

# 1. Acesse a pasta do projeto:
# cd Tiaguinho

# 2. Crie um arquivo `.env` com:
# DATABASE_URL=postgres://postgres:postgres@db:5432/tiaguinho_db

# 3. Suba os containers:
# docker compose up --build

# 4. Acesse o Swagger para testar:
# http://localhost:3333/docs

---

## 🔁 Testes CRUD via Swagger

# Use a interface do Swagger para testar:
# - POST /users – Criar usuário
# - GET /users – Listar usuários
# - PUT /users/{id} – Atualizar
# - DELETE /users/{id} – Deletar

---

## 🛠 Comandos Úteis

# docker compose up --build   # Subir containers
# docker compose down         # Parar containers
# docker compose logs -f      # Ver logs

---

## 📄 Sobre

# - Projeto da CP4 – FIAP
# - Desenvolvedor: Tiago Ferro
