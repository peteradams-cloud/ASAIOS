# AgenticScale InnovationOS

AgenticScale InnovationOS(TM) is an enterprise innovation and intellectual property operating system.

The product is intended to help organizations continuously discover, review, classify, protect, and report on innovation as it appears across enterprise knowledge sources. It is not only a patent docketing tool. It is a system of record for innovation records, evidence, contributor history, patent candidates, trade secret candidates, AI assets, strategic opportunities, and commercial value.

This repository is currently in the planning and foundation phase. The first implementation should be a secure enterprise SaaS MVP, but this task does not build the full app yet.

## MVP Scope

The MVP foundation should support these product areas over time:

- Organization workspaces
- User authentication
- Role-based access control
- Innovation Registry
- Secure document upload
- AI-assisted innovation discovery
- Patent vs. trade secret classification
- Evidence linking
- Executive dashboard
- Report generation
- Audit logging

## Recommended Stack

- Next.js for the web application
- TypeScript for safer application code
- Tailwind CSS for styling
- PostgreSQL for the main database
- Prisma for database schema and typed data access
- pgvector if vector search is needed
- S3-compatible file storage in production
- Local storage abstraction for development
- Background jobs for document processing
- OpenAI API wrapper for future AI extraction
- Mock AI provider first, so local development works without API keys

## Current Repository State

This repository contains the foundation for a Next.js, TypeScript, Tailwind, Prisma, and PostgreSQL application. It also includes planning documents for product requirements, architecture, data model, security model, roadmap, and future Codex tasks.

Product features should be added through small, separate branches after the planning foundation is reviewed.

## Local Setup

1. Install dependencies:

```powershell
pnpm install
```

2. Create a local environment file:

```powershell
Copy-Item .env.example .env.local
```

3. Set `DATABASE_URL` in `.env.local`.

For a local PostgreSQL database named `agenticscale_innovationos`, the value usually looks like this:

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/agenticscale_innovationos?schema=public"
```

4. Generate the Prisma client:

```powershell
pnpm prisma:generate
```

5. Start the local app:

```powershell
pnpm dev
```

6. Open [http://localhost:3000](http://localhost:3000).

## Useful Commands

```powershell
pnpm dev
pnpm lint
pnpm typecheck
pnpm build
pnpm prisma:generate
pnpm prisma:migrate
pnpm prisma:studio
```

## Documentation

- [Product Requirements](docs/product-requirements.md)
- [Architecture](docs/architecture.md)
- [Data Model](docs/data-model.md)
- [Security Model](docs/security-model.md)
- [Roadmap](docs/roadmap.md)
- [Codex Task List](docs/codex-task-list.md)

## Environments

- Production: https://asaios-agenticscale-bd-os.azurewebsites.net/
- Staging: https://asaios-agenticscale-bd-os-staging.azurewebsites.net/
- Local development: http://localhost:3000

Use localhost for first-pass testing. Use staging only after local checks pass and the change is approved. Do not deploy production from foundation setup work.

## Development Rules

- Do not hardcode secrets.
- Use environment variables for configuration.
- Add clear TODOs where integrations are mocked.
- Keep architecture modular and easy to test.
- Include seed data when product data models are added.
- Include basic tests where practical.
- Use accessible UI components.
- Do not build external integrations until the internal MVP is working.
- Every major feature should be implemented on a separate branch and pull request.
