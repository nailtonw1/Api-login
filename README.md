# API Login

Aplicação Full Stack desenvolvida como atividade acadêmica do curso de Análise e Desenvolvimento de Sistemas da Unifacisa.

O sistema permite cadastrar usuários, realizar autenticação e acessar uma área protegida com a listagem dos usuários cadastrados.

## Aplicação online

- **Frontend:** https://api-login-umber.vercel.app/
- **Backend:** https://api-login-76e9.onrender.com
- **Repositório:** https://github.com/nailtonw1/Api-login

## Tecnologias utilizadas

### Frontend

- React
- TypeScript
- Vite
- HTML e CSS
- React Router

### Backend

- Node.js
- Express
- JWT
- Bcrypt
- MySQL2

### Banco de dados e ferramentas

- MySQL
- Docker
- Docker Compose
- Postman
- Git e GitHub

## Hospedagem

| Serviço | Plataforma |
|---|---|
| Frontend | Vercel |
| Backend | Render |
| Banco de dados | Railway |
| Versionamento | GitHub |

## Arquitetura da aplicação

O frontend desenvolvido em React realiza requisições HTTP à API REST desenvolvida em Node.js e Express.

O backend é responsável pelo processamento das requisições, autenticação, validação e comunicação com o banco de dados MySQL.

Em produção, a comunicação entre o backend e o banco de dados utiliza TLS com validação de certificado.

## Funcionalidades

- Cadastro e autenticação de usuários.
- Validação de formulários.
- CRUD de usuários na API.
- Armazenamento de senhas utilizando hash bcrypt.
- Autenticação com JWT.
- Proteção de rotas.
- Persistência de dados no MySQL.
- Sessão de usuário.
- Logout.
- Interface responsiva.
- Tema claro e escuro.
- Integração entre frontend, backend e banco de dados online.

## Segurança

O projeto utiliza os seguintes mecanismos de segurança:

- Hash de senhas com bcrypt.
- Autenticação baseada em tokens JWT.
- Consultas SQL parametrizadas.
- Proteção de rotas autenticadas.
- Validação de dados.
- Variáveis de ambiente para informações sensíveis.
- Conexão TLS com validação de certificado em produção.
- Usuário exclusivo no banco de dados com permissões limitadas.
- Configuração de CORS.

Por se tratar de uma aplicação acadêmica, recomenda-se utilizar somente dados fictícios. O sistema ainda não possui controle de acesso individualizado aos registros de usuários.

## Como executar localmente

### Pré-requisitos

- Node.js
- npm
- Docker Desktop
- Git

### Clonar o repositório

`git clone https://github.com/nailtonw1/Api-login.git`

`cd Api-login`

O acesso ao repositório depende de autorização, pois ele é privado.

### Banco de dados

Na pasta principal, copie o arquivo `.env.example` para `.env` e configure as senhas.

Execute:

`docker compose up -d`

O Docker será responsável pela execução do MySQL e pela persistência dos dados.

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

Em outro terminal, a partir da pasta principal do projeto, execute:

`cd frontend`

Instale as dependências:

`npm install`

Copie o arquivo `.env.example` para `.env`.

Execute:

`npm run dev`

A aplicação estará disponível em http://localhost:5173.

## Endpoints da API

| Método | Rota | Funcionalidade | Autenticação |
|---|---|---|---|
| POST | /usuarios | Cadastrar usuário | Não |
| POST | /auth/login | Autenticar usuário | Não |
| GET | /usuarios | Listar usuários | Sim |
| GET | /usuarios/:id | Buscar usuário | Sim |
| PUT | /usuarios/:id | Atualizar usuário | Sim |
| DELETE | /usuarios/:id | Excluir usuário | Sim |

As rotas protegidas exigem o envio de um token JWT válido no cabeçalho Authorization, utilizando o padrão Bearer Token.

## Testes

Foram realizados testes de:

- Cadastro de usuários.
- Autenticação.
- Consulta, atualização e exclusão de registros.
- Validação de campos obrigatórios.
- Cadastro duplicado.
- Credenciais inválidas.
- Tokens inválidos e expirados.
- Requisições sem autenticação.
- Tentativas de SQL Injection.
- Persistência de dados.
- Integração entre frontend e backend.

A coleção do Postman está disponível no arquivo `api-login.postman_collection.json`.

## Observações sobre a hospedagem

O backend utiliza a hospedagem gratuita do Render, podendo apresentar uma demora inicial após períodos de inatividade.

O banco de dados utiliza o Railway e sua disponibilidade depende dos limites e créditos do plano contratado.

## Autor

**Nailton Wallison Santos Oliveira**

Análise e Desenvolvimento de Sistemas — Unifacisa.

Projeto acadêmico — 2026.