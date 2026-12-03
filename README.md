# API Login

Aplicação Full Stack desenvolvida como atividade acadêmica do curso de Análise e Desenvolvimento de Sistemas da Unifacisa.

O sistema permite cadastrar usuários, realizar autenticação e acessar uma área protegida com a listagem dos usuários cadastrados.

## Tecnologias utilizadas

- Node.js
- Express
- React
- TypeScript
- MySQL
- Docker
- JWT
- Bcrypt
- Postman

## Funcionalidades

- Cadastro e autenticação de usuários.
- Validação de formulários.
- CRUD de usuários na API.
- Armazenamento seguro de senhas com bcrypt.
- Autenticação com JWT.
- Proteção de rotas.
- Persistência de dados no MySQL.
- Interface responsiva com tema claro e escuro.

## Como executar

### Pré-requisitos

- Node.js
- Docker Desktop
- npm

### Banco de dados

Na pasta principal, copie o arquivo `.env.example` para `.env` e configure as senhas.

Execute:

`docker compose up -d`

### Backend

Acesse a pasta backend:

`cd backend`

Instale as dependências:

`npm install`

Copie o arquivo `.env.example` para `.env`, configure uma chave JWT segura e utilize a mesma senha do usuário MySQL definida na configuração do Docker.

Inicie o servidor:

`npm run dev`

A API estará disponível em http://localhost:3000.

### Frontend

Em outro terminal, acesse a pasta frontend:

`npm install`

Copie o arquivo `.env.example` para `.env`.

Execute:

`npm run dev`

A aplicação estará disponível em http://localhost:5173.

## Endpoints da API

| Método | Rota | Funcionalidade |
|---|---|---|
| POST | /usuarios | Cadastrar usuário |
| POST | /auth/login | Autenticar usuário |
| GET | /usuarios | Listar usuários |
| GET | /usuarios/:id | Buscar usuário |
| PUT | /usuarios/:id | Atualizar usuário |
| DELETE | /usuarios/:id | Excluir usuário |

As rotas de consulta, atualização e exclusão exigem autenticação.

## Testes

Foram realizados testes de CRUD, autenticação, validação, segurança e persistência de dados.

A coleção do Postman está disponível no arquivo `api-login.postman_collection.json`.

## Autor

Nailton Wallison Santos Oliveira

Análise e Desenvolvimento de Sistemas — Unifacisa.