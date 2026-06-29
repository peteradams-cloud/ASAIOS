# Architecture

## Overview

AgenticScale InnovationOS should be built as a secure enterprise SaaS application using modular Next.js, TypeScript, PostgreSQL, and Prisma foundations.

The first implementation should keep the product simple but production-oriented. That means the architecture should support authentication, authorization, audit logging, file storage, background processing, and AI provider abstraction without requiring every future feature immediately.

## Recommended Stack

- Next.js: web application, routing, server components, and future API routes.
- TypeScript: meaningful types across product logic and data access.
- Tailwind CSS: accessible, maintainable UI styling.
- PostgreSQL: primary relational database.
- Prisma: database schema, migrations, and typed queries.
- pgvector: optional vector search support if semantic search is added.
- S3-compatible storage: production file storage.
- Local file storage abstraction: development-friendly storage.
- Background jobs: document processing, extraction, and report generation.
- OpenAI provider wrapper: future AI extraction through a replaceable interface.
- Mock AI provider: first implementation so the app runs without API keys.

## High-Level Modules

```text
src/app/                  Next.js routes, layouts, and pages
src/components/           Reusable UI components
src/features/             Product feature modules
src/lib/auth/             Authentication helpers
src/lib/rbac/             Role and permission checks
src/lib/db/               Prisma client and data access helpers
src/lib/storage/          File storage abstraction
src/lib/ai/               AI provider interface and mock provider
src/lib/jobs/             Background job definitions and workers
src/lib/audit/            Audit logging utilities
prisma/schema.prisma      Database schema
docs/                     Product and engineering documentation
```

These folders may be created as features are implemented. Do not create empty structure unless it helps the current task.

## Core Architecture Boundaries

### Web Layer

The web layer should handle routes, forms, page rendering, and user interaction. It should not contain complex business rules. Business rules belong in feature modules or service functions.

### Data Layer

Prisma should be the main database access layer. Query logic should enforce organization boundaries and use role checks before exposing or changing data.

### Authentication And Authorization

Authentication proves who the user is. Authorization decides what the user can do. Role-based access control should be centralized so permissions are consistent across pages, API routes, jobs, and reports.

### Storage Layer

Uploaded files should go through a storage abstraction. Local development can store files locally. Production should use S3-compatible storage. Application code should not care which storage provider is active.

### Background Processing

Document processing should run outside the user request whenever possible. The MVP can use a simple job table or lightweight queue. Future versions can move to a dedicated queue service.

### AI Extraction Layer

The AI layer should expose an interface such as:

```ts
interface InnovationDiscoveryProvider {
  discover(input: DiscoveryInput): Promise<DiscoveryResult>;
}
```

The first provider should be a mock implementation. A future OpenAI-backed provider can be added behind the same interface.

### Audit Logging

Important actions should create audit records. Audit logging should be called from service functions so changes are captured consistently.

## Local Development Flow

1. Install dependencies with `pnpm install`.
2. Copy `.env.example` to `.env.local`.
3. Set `DATABASE_URL`.
4. Run `pnpm prisma:generate`.
5. Run `pnpm dev`.
6. Open `http://localhost:3000`.

## Environment Strategy

- Localhost: first-pass development and testing.
- Staging: review after local checks pass and the change is approved.
- Production: live use only. Do not deploy production from foundation work.

## Current Boundary

The current app should remain foundation-only until individual MVP features are requested. Planning documents can describe future architecture, but implementation should happen through separate branches and pull requests.
