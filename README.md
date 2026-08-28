# rebuy-site

Site institucional da Rebuy — landing page para venda do produto, com
mecanismo de lista de espera. Roda na porta `3500` e consome o endpoint
público `POST /api/waitlist` do `rebuy-backend`.

## Antes de usar

Aplique a migration `supabase/migrations/20260828102758_create_waitlist.sql`
(no `rebuy-backend`) via SQL Editor do Supabase — sem ela o formulário de
lista de espera não funciona.

## Rodando localmente

```bash
npm install
cp .env.example .env.local
npm run dev
```

Abre em http://localhost:3500. Depende do `rebuy-backend` rodando em
http://localhost:3333.
