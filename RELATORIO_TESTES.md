# Relatório de Testes — API Login

**Aluno:** Nailton Wallison Santos Oliveira

**Curso:** Análise e Desenvolvimento de Sistemas

**Instituição:** Unifacisa

## 1. Objetivo

Validar o funcionamento, a segurança e a integração da aplicação Full Stack API Login, identificando possíveis falhas e aplicando as correções necessárias.

## 2. Ferramentas utilizadas

- Postman
- Visual Studio Code
- Docker
- MySQL
- Navegador web

## 3. Testes funcionais

| Requisição | Resultado esperado | Resultado obtido |
|---|---|---|
| Cadastro de usuário | 201 Created | Aprovado |
| Login válido | 200 OK | Aprovado |
| Listagem de usuários | 200 OK | Aprovado |
| Busca por ID | 200 OK | Aprovado |
| Atualização de usuário | 200 OK | Aprovado |
| Exclusão de usuário | 204 No Content | Aprovado |

## 4. Testes de segurança

| Teste | Resultado esperado | Resultado obtido | Correção ou proteção |
|---|---|---|---|
| Requisição sem token | 401 | Aprovado | Middleware de autenticação |
| Token adulterado | 401 | Aprovado | Verificação JWT |
| Token expirado | 401 | Aprovado | Validação da expiração |
| Senha incorreta | 401 | Aprovado | Comparação com bcrypt |
| E-mail inexistente | 401 | Aprovado | Mensagem genérica |
| E-mail duplicado | 409 | Aprovado | Verificação de duplicidade |
| Campos obrigatórios ausentes | 400 | Aprovado | Validação no backend |
| SQL Injection | 401 | Aprovado | Consultas parametrizadas |
| JSON inválido | 400 | Aprovado | Validação do JSON |
| Nome excessivamente longo | 400 | Aprovado | Limite de 120 caracteres |
| Manipulação de ID | Ignorar ID informado | Aprovado | ID gerado pelo sistema |

## 5. Testes de integração

| Cenário | Resultado |
|---|---|
| Cadastro pelo frontend | Aprovado |
| Login pelo frontend | Aprovado |
| Validação de formulários | Aprovado |
| Proteção de rotas | Aprovado |
| Persistência da sessão | Aprovado |
| Logout | Aprovado |
| Listagem de usuários | Aprovado |
| Persistência no MySQL | Aprovado |
| Armazenamento de hash bcrypt | Aprovado |
| Acesso à aplicação online | Aprovado |
| Acesso pelo celular | Aprovado |

## 6. Problemas identificados e soluções

### Cadastro duplicado

Durante a execução dos testes, foram identificados conflitos relacionados a registros existentes no banco de dados.

**Solução:** tratamento de duplicidade e utilização de dados de teste distintos.

### Validação de nome

Foi implementada uma validação para impedir o cadastro de nomes superiores a 120 caracteres.

### Conexão com o banco de dados online

Durante a hospedagem, ocorreram erros relacionados ao certificado TLS e à autenticação do MySQL.

**Solução:** configuração do certificado em Base64, decodificação no backend, criação de um usuário exclusivo para a aplicação e correção das variáveis de ambiente.

## 7. Resultados do Postman

A execução final dos testes funcionais no Collection Runner apresentou:

- 9 verificações aprovadas.
- 0 verificações reprovadas.
- 0 erros de execução.

Os testes de segurança também foram executados e aprovados.

A coleção utilizada está disponível no arquivo `api-login.postman_collection.json`.

## 8. Limitações

A aplicação possui finalidade acadêmica. Ainda existem melhorias de segurança possíveis, como limitação de tentativas de login e controle individualizado de acesso aos registros.

Recomenda-se utilizar somente dados fictícios.

## 9. Conclusão

Os testes realizados demonstraram o funcionamento das principais funcionalidades da aplicação, incluindo autenticação, operações CRUD, persistência de dados e integração entre frontend e backend.

A aplicação foi disponibilizada online utilizando Vercel, Render e Railway.

**Aplicação:** https://api-login-umber.vercel.app/

**Repositório:** https://github.com/nailtonw1/Api-login

---

Nailton Wallison Santos Oliveira

Análise e Desenvolvimento de Sistemas — Unifacisa, 2026.