# Product Requirements

## Product Name

AgenticScale InnovationOS(TM)

## Product Vision

AgenticScale InnovationOS is an enterprise innovation and intellectual property operating system. It continuously analyzes enterprise knowledge, documents, communications, engineering artifacts, source code, product documentation, technical specifications, meeting notes, and research materials to identify innovation as it occurs.

The product should become a secure system of record for enterprise innovation, intellectual property, AI assets, trade secrets, strategic opportunities, evidence, and commercial value.

## MVP Goal

Build a secure enterprise SaaS MVP that proves the core workflow:

1. Capture enterprise knowledge in organization workspaces.
2. Store uploaded files and notes securely.
3. Process files through a background workflow.
4. Use a mocked AI extraction layer to identify possible innovations.
5. Create draft Innovation Records for review.
6. Classify accepted records into IP and business strategy categories.
7. Link evidence, contributors, and recommendations.
8. Show executive-level pipeline visibility.
9. Generate basic reports.
10. Preserve important actions in an audit log.

## Target Users

- System Admin: manages platform-level setup.
- Organization Admin: manages an organization's users, settings, and access.
- Executive: reviews pipeline, value, and strategic opportunities.
- IP Counsel: reviews patent, trade secret, and defensive publication paths.
- Innovation Manager: curates projects, records, evidence, and review workflows.
- Technical Contributor: uploads notes, files, and technical context.
- Viewer: reads permitted content without making changes.

## MVP Entities

- Organization
- User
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

## Core Workflows

### 1. Upload And Intake

A user uploads documents or notes into a project. The system stores the files securely and creates file records with ownership, project, upload status, and audit trail.

### 2. Background Processing

A background process extracts text or metadata from uploaded files. The first version may use simple text extraction or placeholder processing. The architecture should allow richer document processing later.

### 3. AI-Assisted Discovery

The AI extraction layer identifies possible innovations from extracted content. The MVP should use a mock provider first so the app works without OpenAI API keys. The provider boundary should be designed so a real OpenAI implementation can be added later.

### 4. Innovation Review

The system creates draft Innovation Records. A reviewer can accept, reject, edit, or merge draft records before they become part of the active Innovation Registry.

### 5. Classification

Each Innovation Record can be classified as:

- Patent candidate
- Trade secret candidate
- Defensive publication candidate
- Copyright or software asset
- AI asset
- Needs review

### 6. Evidence Linking

The system links supporting evidence, source files, notes, contributor history, and review decisions to each Innovation Record.

### 7. Executive Dashboard

The dashboard shows innovation pipeline, patent candidates, trade secret candidates, high-value opportunities, and recent activity.

### 8. Report Generation

The system generates:

- Innovation Discovery Report
- Patent Strategy and Recommendation Report

The first version can generate simple HTML or PDF-ready report views before advanced export features are added.

## Non-Goals For The First Foundation Task

- Do not implement the full app yet.
- Do not build external integrations.
- Do not require OpenAI API keys.
- Do not implement production document processing.
- Do not deploy production.
- Do not overbuild future patent docketing features.

## Success Criteria

- Product scope is clearly documented.
- Architecture boundaries are clear enough for future implementation.
- Data model direction is documented.
- Security expectations are documented.
- Roadmap separates foundation work from feature work.
- Future Codex tasks are small enough to branch, review, test, and approve.
