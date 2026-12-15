cat <<'EOF' > README.md
# Authentication

Full-stack authentication project with a React + TypeScript + Vite frontend and a Fastify + Drizzle ORM + PostgreSQL backend.

## Tech Stack

**Frontend:**
![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-7-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white)

**Backend:**
![Fastify](https://img.shields.io/badge/Fastify-5-000000?style=for-the-badge&logo=fastify&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)
![Drizzle ORM](https://img.shields.io/badge/Drizzle_ORM-0.45-C5F74F?style=for-the-badge&logo=drizzle&logoColor=black)
![Zod](https://img.shields.io/badge/Zod-4-3E67B1?style=for-the-badge&logo=zod&logoColor=white)
![Vitest](https://img.shields.io/badge/Vitest-4-6E9F18?style=for-the-badge&logo=vitest&logoColor=white)

## Project Structure

```text
authentication/
├── frontend/            # React + Vite authentication UI
│   ├── public/images/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── styles/
│   │   └── utils/
│   ├── .gitignore
│   └── package.json
└── backend/             # Fastify + Drizzle + PostgreSQL API
    ├── src/
    │   ├── config/
    │   ├── db/
    │   ├── jobs/
    │   ├── lib/
    │   ├── modules/
    │   ├── plugins/
    │   └── types/
    ├── tests/
    ├── drizzle/
    ├── .env.example
    ├── .gitignore
    └── package.json


    cd frontend
npm install
npm run dev


cd backend
npm install
cp .env.example .env
npm run dev
