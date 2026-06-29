# InnovationOS Codex Instructions

This workspace is the user's master ASAIOS project context for AgenticScale InnovationOS(TM).

The user is a beginner. Explain actions, code, commands, and tradeoffs clearly in plain language. Define uncommon technical terms briefly when they matter.

## Product Identity

This repository contains AgenticScale InnovationOS(TM), a secure enterprise innovation and intellectual property operating system.

InnovationOS is not a traditional patent docketing tool. It is a system for discovering, protecting, managing, valuing, and commercializing innovation across an enterprise.

The platform should help organizations:

- Discover inventions from enterprise knowledge.
- Identify patentable technical improvements.
- Identify trade secrets and proprietary know-how.
- Track inventors and contributors.
- Link innovations to supporting evidence.
- Manage patent and trade secret decisions.
- Track AI assets as intellectual property.
- Generate executive and board-level innovation reports.

## Product Context

AgenticScale InnovationOS should become a secure SaaS MVP for discovering, reviewing, classifying, protecting, and reporting enterprise innovation.

The product should become a system of record for:

- Enterprise innovation
- Intellectual property
- Trade secrets
- AI assets
- Strategic opportunities
- Commercial value
- Evidence and contributor history

## Required Change Workflow

1. Create a new branch named `user/pete/<short-change-name>`.
2. Make the requested change.
3. Run local checks.
4. Test the change locally on localhost when the change affects the app.
5. Report what changed, what checks passed, and how to verify locally.
6. Wait for approval before pushing or opening a pull request.
7. After approval, push the branch.
8. Open a pull request into `codex/agenticscale-bd-os`.
9. Allow the normal PR and staging workflow to deploy to staging.
10. Do not deploy production.

If Git is unavailable or the checkout is not recognized as a Git repository, say so clearly and continue only with safe local file work.

## Engineering Principles

- Build in small, reviewable pull requests.
- Prefer clear, maintainable code over clever code.
- Use TypeScript strictly.
- Avoid unnecessary dependencies.
- Keep business logic separate from UI components.
- Do not hardcode secrets, API keys, credentials, or organization-specific data.
- Use environment variables for configuration.
- Add comments only where they clarify non-obvious business logic.
- Add tests for core business logic where practical.
- Use mock providers for external services until integrations are intentionally added.
- Use meaningful TypeScript types.
- Prefer simple, readable code over clever abstractions.
- Include seed data when adding new product models.
- Use accessible UI components.

## Project Rules

- Do not work directly on the main app branch.
- Keep each request small and focused.
- Do not combine unrelated features in one pull request.
- Do not build product features unless the user explicitly asks.
- Keep foundation work small, documented, and easy to verify locally.
- Do not move changes to staging until local testing is complete and approved.
- Do not deploy production.
- Add clear TODOs where integrations are mocked.

## Security Rules

This is an enterprise IP platform. Treat all uploaded files, innovation records, invention disclosures, patent information, trade secrets, AI assets, and reports as highly confidential.

Security expectations:

- Enforce organization-level data isolation.
- Enforce role-based access control.
- Add audit logs for sensitive actions.
- Do not expose files publicly.
- Do not log confidential document contents.
- Do not send confidential data to external services unless the user explicitly triggers that workflow.
- Use secure file upload handling.
- Sanitize user input.
- Validate all API requests.
- Avoid broad admin access unless necessary.

## Recommended Stack

- Next.js
- TypeScript
- Tailwind CSS
- PostgreSQL
- Prisma
- pgvector if vector search is needed
- S3-compatible file storage for production
- Local storage abstraction for development
- Background jobs for document processing
- OpenAI API wrapper for future AI extraction
- Mock AI provider first so the app runs without API keys

## MVP Scope

The MVP should include:

1. Authentication and organization workspace
2. Role-based access control
3. Project creation
4. Secure file upload
5. File metadata storage
6. Innovation Registry
7. Draft innovation extraction workflow
8. Patent and trade secret recommendation workflow
9. Evidence linking
10. Executive dashboard
11. Report generation
12. Audit logs

Do not build these until later phases:

- Full patent prosecution docketing
- Trademark registration monitoring
- External competitor patent monitoring
- Production SharePoint, Gmail, or GitHub connectors
- Patent valuation algorithms
- Billing
- Marketplace
- Complex M&A workflows

## Primary Roles

- System Admin
- Organization Admin
- Executive
- IP Counsel
- Innovation Manager
- Technical Contributor
- Viewer

## Data Model Priorities

Core models:

- Organization
- User
- Membership
- Role
- Project
- UploadedFile
- EvidenceItem
- InnovationRecord
- InventorContributor
- IPRecommendation
- PatentMatter
- TradeSecretRecord
- AIAsset
- Competitor
- Report
- AuditLog

Every InnovationRecord should support:

- Title
- Short summary
- Detailed description
- Technical problem
- Technical solution
- Technical improvement
- Supporting evidence
- Potential inventors and contributors
- Patentability status
- Trade secret status
- Commercial value estimate
- Strategic importance
- Risk level
- Review status

## AI Rules

The AI layer should be abstracted behind a provider interface.

Initial implementation should use a mock AI provider that returns structured sample innovation records. Do not require a real API key for local development.

Future AI extraction should return structured JSON with:

- Candidate innovation title
- Summary
- Technical problem
- Technical solution
- Technical improvement
- Evidence references
- Possible inventors and contributors
- Recommended IP treatment
- Confidence level
- Reasoning summary

Do not represent AI output as legally final. AI-generated records should be marked as drafts pending human review.

## Legal And Professional Responsibility Rules

InnovationOS supports attorneys, executives, innovation teams, and technical teams, but the application should not state that AI output is legal advice.

Use labels such as:

- Draft
- Needs review
- Attorney review required
- Business review required
- Technical validation required

Avoid saying:

- "This invention is patentable"
- "This does not infringe"
- "This is definitely a trade secret"

Prefer:

- "Potential patent candidate"
- "Potential trade secret candidate"
- "Recommended for IP counsel review"
- "Requires technical validation"

## UI Principles

The interface should be clean, executive-friendly, and suitable for enterprise users.

Primary sections:

- Dashboard
- Projects
- Innovation Registry
- Evidence
- Patent Candidates
- Trade Secrets
- AI Assets
- Reports
- Admin

Use clear status badges:

- Draft
- Under Review
- Approved
- Patent Candidate
- Trade Secret Candidate
- Filed
- Archived
- Needs Review

## Pull Request Rules

Each pull request should include:

- Summary of what changed
- Files changed
- How to test
- Known limitations
- Follow-up tasks

Do not combine unrelated features in one pull request.

## Local App Notes

- Use `pnpm install` to install dependencies.
- Copy `.env.example` to `.env.local` before running the app.
- Set `DATABASE_URL` to a local PostgreSQL connection string.
- Use `pnpm dev` for local development.
- Use `pnpm lint`, `pnpm typecheck`, and `pnpm build` for checks.
- Prisma schema lives in `prisma/schema.prisma`.
- Application code starts in `src/app`.

## Environments

- Production app: https://asaios-agenticscale-bd-os.azurewebsites.net/
- Staging app: https://asaios-agenticscale-bd-os-staging.azurewebsites.net/
- Use production for normal use.
- Use localhost for first-pass testing of new changes.
- Use staging only after local testing passes and the change is approved.
