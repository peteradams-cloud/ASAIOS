# Security Model

## Current Status

This foundation includes a development-only authentication and organization workspace flow. It does not yet implement production authentication, production authorization hardening, production secrets management, file encryption, or production deployment controls.

Security is documented now so future implementation work starts with clear expectations.

## Security Principles

- Keep secrets out of source control.
- Use environment variables for sensitive configuration.
- Separate local, staging, and production configuration.
- Enforce organization-level data boundaries.
- Give users the least access needed for their role.
- Log important actions without exposing secrets or sensitive content.
- Use secure defaults for file upload, storage, and report generation.
- Require local checks and review before staging or production changes.

## Authentication

Authentication proves who a user is.

The current implementation uses a local development session cookie and seeded users. This is only for local MVP foundation testing.

TODO: Choose a production identity provider and session strategy before using protected product pages outside local development.

Questions to decide:

- Which identity provider will be used?
- Will users sign in with email, SSO, or both?
- How are sessions stored, signed, rotated, and revoked?
- How are organization invitations handled?
- How will CSRF protection be enforced for state-changing actions?

## Authorization And RBAC

Authorization decides what a user can do. RBAC means role-based access control.

Primary roles:

- System Admin
- Organization Admin
- Executive
- IP Counsel
- Innovation Manager
- Technical Contributor
- Viewer

Permissions should be centralized. Pages, server actions, API routes, background jobs, and report generation should all use the same permission model.

## Tenant Isolation

Organization data must be isolated. A user from one organization must not be able to read, change, export, or infer another organization's data.

Implementation expectations:

- Store `organizationId` on tenant-owned records.
- Always filter queries by organization.
- Check role permissions before writes.
- Add tests for cross-organization access risks.

## File Security

Uploaded files may contain confidential technical, legal, commercial, and trade secret material.

Future implementation should:

- Validate file types and size limits.
- Store files outside the public web root.
- Use random storage keys instead of user-provided file names.
- Record who uploaded each file.
- Restrict file download by organization and role.
- Scan or reject risky file types if needed.
- Keep production storage in S3-compatible private buckets.

## AI Security

The first AI provider should be mocked. Do not require API keys for local MVP development.

When a real OpenAI provider is added:

- Keep API keys in environment variables.
- Do not log raw secrets.
- Review what data is sent to the provider.
- Add clear TODOs for retention, privacy, and customer data handling.
- Keep the provider replaceable behind an internal interface.

## Audit Logging

Sensitive actions should write audit records.

Examples:

- Sign in and sign out events
- File upload and deletion
- Innovation Record creation and classification changes
- Role and permission changes
- Report generation
- Export or download events
- AI extraction runs

Audit logs should include actor, organization, action, target record, timestamp, and relevant metadata.

## Secrets And Environment Variables

Do not commit:

- Database passwords
- API keys
- OAuth client secrets
- Service account credentials
- Private tokens
- Production storage credentials

Use `.env.local` for local secrets and hosting provider settings for staging and production secrets.

## Deployment Safety

- Test locally first.
- Use staging only after local checks pass and the change is approved.
- Do not deploy production from foundation setup work.
- Keep production credentials separate from local and staging credentials.
