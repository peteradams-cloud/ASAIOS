# Data Model

## Overview

The MVP data model should support a secure multi-tenant innovation system. Multi-tenant means multiple organizations can use the same application while their data remains separated.

The current Prisma schema contains a small starter foundation. Future tasks should expand it carefully with migrations, seed data, and tests where practical.

## Tenant Boundary

`Organization` is the top-level tenant boundary. Most product records should belong directly or indirectly to an organization.

Data access should always answer:

- Which organization owns this record?
- Which user is requesting access?
- Which role or permission allows the action?
- Should this action be written to the audit log?

## MVP Entities

### Organization

Represents a customer, client, or internal operating group.

Key relationships:

- Has many users.
- Has many projects.
- Owns reports, audit logs, files, and innovation records.

### User

Represents a person who can access the system.

Key relationships:

- Belongs to an organization.
- Has one or more roles.
- Can upload files, contribute evidence, review records, and generate reports depending on permissions.

### Role

Represents an access level such as System Admin, Organization Admin, Executive, IP Counsel, Innovation Manager, Technical Contributor, or Viewer.

Future implementation should decide whether roles are global, organization-scoped, project-scoped, or a combination.

### Project

Represents an area of work where files, notes, evidence, and innovations are organized.

Examples:

- Product initiative
- Research program
- Engineering project
- Client innovation program

### UploadedFile

Represents a stored file and its processing status.

Candidate fields:

- `id`
- `organizationId`
- `projectId`
- `uploadedByUserId`
- `originalFileName`
- `storageKey`
- `mimeType`
- `sizeBytes`
- `processingStatus`
- `extractedText`
- `createdAt`
- `updatedAt`

### EvidenceItem

Represents proof or supporting context linked to an innovation.

Evidence may come from uploaded files, notes, extracted text, meeting summaries, source code references, or manual entries.

### InnovationRecord

Represents a possible or confirmed innovation.

Candidate fields:

- `title`
- `summary`
- `problem`
- `solution`
- `businessValue`
- `technicalNovelty`
- `status`
- `classification`
- `confidenceScore`
- `reviewedByUserId`
- `reviewedAt`

Classification values should include patent candidate, trade secret candidate, defensive publication candidate, copyright/software asset, AI asset, and needs review.

### InventorContributor

Links users or named contributors to Innovation Records.

This should support inventor history, contributor evidence, and review notes.

### IPRecommendation

Stores recommendation details for how an innovation should be protected or handled.

Examples:

- File patent application
- Preserve as trade secret
- Publish defensively
- Track as software asset
- Needs counsel review

### PatentMatter

Represents patent-specific follow-up for an Innovation Record. This is not a full patent docketing system in the MVP.

### TradeSecretRecord

Represents trade secret handling, sensitivity, access limits, and preservation notes.

### AIAsset

Represents AI models, prompts, agents, datasets, evaluation methods, or automation workflows that may have strategic value.

### Competitor

Represents relevant companies, products, or market actors connected to innovation strategy.

### Report

Represents generated reports such as Innovation Discovery Reports and Patent Strategy and Recommendation Reports.

### AuditLog

Stores important actions for accountability.

Examples:

- User uploaded a file.
- Draft innovation was created.
- Innovation classification changed.
- Report was generated.
- Role or access changed.

## Seed Data

When the MVP models are implemented, add seed data for:

- One demo organization
- Several demo users with different roles
- One or two projects
- Example uploaded file records
- Example draft and accepted Innovation Records
- Example reports and audit logs

## Migration Guidance

Use Prisma migrations after `DATABASE_URL` points to the correct database.

For local development:

```powershell
pnpm prisma:migrate
```

Do not run migrations against production without an approved deployment plan.
