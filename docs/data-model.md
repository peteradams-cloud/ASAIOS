# Data Model

## Overview

The MVP data model supports a secure multi-tenant innovation system. Multi-tenant means multiple organizations can use the same application while their data remains separated.

The current Prisma schema now contains the initial InnovationOS domain model for organizations, memberships, projects, uploaded files, evidence, innovation records, IP recommendations, patent and trade secret tracking, AI assets, competitors, reports, and audit logs.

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

- Has many memberships.
- Has many projects.
- Owns reports, audit logs, files, and innovation records.

### User

Represents a person who can access the system.

Key relationships:

- Has one or more organization memberships.
- Receives organization-scoped roles through `Membership`.
- Can upload files, review recommendations, generate reports, and appear in audit logs depending on future permissions.

### Membership

Links a user to an organization and assigns an organization-scoped role such as System Admin, Organization Admin, Executive, IP Counsel, Innovation Manager, Technical Contributor, or Viewer.

This keeps product records tenant-owned while allowing the user identity model to support multiple organizations later.

### Project

Represents an area of work where files, notes, evidence, and innovations are organized.

Examples:

- Product initiative
- Research program
- Engineering project
- Client innovation program

### UploadedFile

Represents a stored file and its processing status.

Implemented fields:

- `id`
- `organizationId`
- `projectId`
- `filename`
- `originalFilename`
- `mimeType`
- `storagePath`
- `sizeBytes`
- `uploadedById`
- `createdAt`
- `updatedAt`

### EvidenceItem

Represents proof or supporting context linked to an innovation.

Evidence may come from uploaded files, notes, extracted text, meeting summaries, source code references, or manual entries.

`EvidenceItem` includes optional links to `UploadedFile` and `InnovationRecord` so evidence can support a specific record while still allowing standalone evidence intake.

### InnovationRecord

Represents a possible or confirmed innovation.

Implemented fields:

- `title`
- `summary`
- `technicalProblem`
- `technicalSolution`
- `technicalImprovement`
- `commercialValueNotes`
- `strategicImportance`
- `riskLevel`
- `reviewStatus`
- `innovationStatus`
- `ipRecommendationType`
- `aiGenerated`
- `confidenceScore`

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

The Prisma seed script at `prisma/seed.mjs` creates demo data for:

- One demo organization
- Three demo users with different organization-scoped roles
- Two projects
- Example uploaded file records
- Example evidence items
- Example draft Innovation Records requiring human review
- Inventor and contributor records
- IP recommendations
- Patent and trade secret records
- AI assets
- Competitors
- Example reports and audit logs

The seed data uses cautious legal and product language such as "potential patent candidate," "potential trade secret candidate," "recommended for review," and "requires human review."

## Migration Guidance

Use Prisma migrations after `DATABASE_URL` points to the correct database.

For local development:

```powershell
pnpm prisma:migrate
```

Do not run migrations against production without an approved deployment plan.
