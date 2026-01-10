# DevSocial (working name)

A minimal, developer-first social platform skeleton. See internal agent prompt and contribution rules:

- docs/AGENT_PROMPT.md — Agent system prompt and repo rules

Quickstart — local setup

1) Install deps (Next, Prisma, NextAuth):

   npm install next react react-dom prisma @prisma/client next-auth

2) Set env vars in `.env`:

   DATABASE_URL=postgresql://user:pass@localhost:5432/devsocial
   NEXTAUTH_URL=http://localhost:3000
   NEXTAUTH_SECRET=<generate-a-secret>

3) Generate Prisma client & migrate:

   npx prisma generate
   npx prisma migrate dev --name init

4) Run dev server:

   npm run dev

Notes
- The repo uses credential-based NextAuth (see `app/api/auth/[...nextauth]/route.ts`) and a simple credential register endpoint at `app/api/auth/register`.
- Trending feed is implemented at `app/api/feed` (uses tag velocity in last 24h).
- To seed a user, use the register endpoint or create directly via Prisma client.

Design note — AI discovery layer (no code yet)

We will add an AI discovery layer as a service that:
- Consumes recent posts & signals (tags, likes, recency)
- Produces ranked suggestions per user ("For You") as a small microservice or route
- Will be implemented later as a stateless worker calling an LLM with prompts that respect token budgets

