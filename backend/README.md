# Authentication Backend

A modular TypeScript authentication API built with Fastify, Drizzle ORM, PostgreSQL, Zod, and Argon2.

## Tech Stack

![Fastify](https://img.shields.io/badge/Fastify-5-000000?style=for-the-badge&logo=fastify&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)
![Drizzle ORM](https://img.shields.io/badge/Drizzle_ORM-0.45-C5F74F?style=for-the-badge&logo=drizzle&logoColor=black)
![Zod](https://img.shields.io/badge/Zod-4-3E67B1?style=for-the-badge&logo=zod&logoColor=white)
![Vitest](https://img.shields.io/badge/Vitest-4-6E9F18?style=for-the-badge&logo=vitest&logoColor=white)

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Copy environment variables and fill in your local values
cp .env.example .env

# 3. Start development server
npm run dev

# 4. Typecheck, lint, and test
npm run typecheck
npm run lint
npm test
```

## Database Scripts

```bash
npm run db:generate   # Generate SQL migrations from Drizzle schema
npm run db:migrate    # Run migrations
npm run db:studio     # Open Drizzle Studio
```

## Project Structure

```text
backend/
├── src/
│   ├── config/          # Zod-validated environment config
│   ├── db/              # Drizzle client, migrations, seed, and schema
│   ├── jobs/            # Scheduled cleanup jobs
│   ├── lib/             # Errors, argon2 password helpers, tokens, mailer
│   ├── modules/         # Auth & Users routes, handlers, services, repositories
│   ├── plugins/         # Fastify plugins (cors, cookie, helmet, csrf, rate-limit, auth, logger)
│   ├── types/           # Fastify type augmentations
│   ├── app.ts           # Fastify app builder
│   └── server.ts        # Server entrypoint
├── tests/               # Vitest integration & unit tests
├── drizzle/             # Generated SQL migrations
├── .env.example         # Example environment variables (safe to commit)
├── .gitignore           # Ignores node_modules/, dist/, .env, .env.local, .DS_Store
├── docker-compose.yml
├── Dockerfile
├── package.json
└── tsconfig.json
```
