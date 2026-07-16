# PB_API

API da integração PontualBus. Lê e escreve nas tabelas `users`, `routes` e
`faq` do Supabase (schema em `../supabase/schema.sql`).

## Setup

```bash
cd server
npm install
cp .env.example .env   # preencha SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY
npm start
```

## Autenticação

Sem JWT (fora do escopo deste trabalho). `POST /account/login` valida a
senha (bcrypt) e devolve o usuário; o cliente guarda `id` e reenvia no
header `x-user-id` nas rotas protegidas (`/account/me`, `/faq/*`).

## Rotas

| Rota | Método | Descrição |
|---|---|---|
| `/routes` | GET | Lista linhas (filtros `numero`, `destino`) |
| `/routes/:id` | GET | Detalhe de uma linha |
| `/routes` | POST | Cria linha |
| `/routes/:id` | PUT | Atualiza linha |
| `/routes/:id` | DELETE | Remove linha |
| `/account/cadastro` | POST | Cria usuário |
| `/account/login` | POST | Autentica, devolve o usuário |
| `/account/me` | GET | Perfil do usuário autenticado |
| `/account/me` | PUT | Atualiza perfil |
| `/faq` | GET | Lista reclamações do usuário autenticado |
| `/faq` | POST | Cria reclamação |
| `/faq/:id` | GET | Detalhe da reclamação |
| `/faq/:id/status` | PUT | Atualiza status |
