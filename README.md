# Shoppy (NestJS + Next.js)

An early-stage full-stack shop project split into two apps: a **NestJS** REST API (`shoppy-backend`) and a **Next.js** frontend (`shoppy-ui`). The backend currently exposes a validated user sign-up endpoint with structured logging; the frontend has a Material UI dark theme and login/sign-up pages. Prisma with PostgreSQL is configured as the data layer, but no models are defined yet.

## Features

**Backend (`shoppy-backend`)**
- `POST /users` endpoint with a `CreateUserRequest` DTO validated by `class-validator` (`@IsEmail`, `@IsStrongPassword`)
- Global `ValidationPipe` with `whitelist: true` (unknown fields are stripped)
- Structured request logging with `nestjs-pino` (pretty single-line logs in development, `info` level in production)
- Configuration via `@nestjs/config`; the port is read from the `PORT` env var
- Prisma 7 set up for PostgreSQL (`prisma/schema.prisma`, `prisma.config.ts` reading `DATABASE_URL`)
- Jest unit tests and a Supertest e2e test scaffold

**Frontend (`shoppy-ui`)**
- Next.js App Router with Material UI and the `@mui/material-nextjs` App Router cache provider
- Global MUI dark theme plus Tailwind CSS 4 utilities
- `/auth/login` and `/auth/signup` pages with email/password forms that link to each other (UI only, not yet wired to the API)

## Tech stack

- **Backend:** NestJS 11, TypeScript, class-validator / class-transformer, nestjs-pino, Prisma 7, PostgreSQL, Jest
- **Frontend:** Next.js 16, React 19, Material UI 7, Emotion, Tailwind CSS 4, TypeScript

## Getting started

### Backend

The backend uses pnpm (`pnpm-lock.yaml`).

```bash
cd shoppy-backend
pnpm install
```

Create a `.env` file in `shoppy-backend/` and set:

- `PORT` — port the API listens on (required)
- `DATABASE_URL` — PostgreSQL connection string used by Prisma
- `NODE_ENV` — set to `production` to switch logging to plain JSON at `info` level

```bash
pnpm start:dev     # watch mode
pnpm test          # unit tests
pnpm test:e2e      # e2e tests
pnpm build && pnpm start:prod
```

### Frontend

```bash
cd shoppy-ui
npm install
npm run dev        # http://localhost:3000
```

Other scripts: `npm run build`, `npm run start`, `npm run lint`.

## Project structure

```
nest_js_next_js/
├── shoppy-backend/
│   ├── prisma/schema.prisma
│   ├── prisma.config.ts
│   ├── src/
│   │   ├── main.ts            # bootstrap, logger, ValidationPipe
│   │   ├── app.module.ts      # config + pino logger
│   │   └── users/             # controller, service, DTO
│   └── test/                  # e2e tests
└── shoppy-ui/
    └── app/
        ├── layout.tsx         # MUI theme provider
        ├── dark.theme.ts
        └── auth/              # login and signup pages
```

## License

PolyForm Noncommercial 1.0.0 — see [LICENSE](LICENSE).
