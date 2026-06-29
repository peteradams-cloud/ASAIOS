import { UserRole } from "@prisma/client";

export type Permission =
  | "platform:admin"
  | "organization:read"
  | "organization:manage"
  | "membership:manage"
  | "project:read"
  | "project:write"
  | "file:upload"
  | "innovation:read"
  | "innovation:review"
  | "report:read"
  | "report:generate"
  | "audit:read";

const rolePermissions: Record<UserRole, readonly Permission[]> = {
  [UserRole.SYSTEM_ADMIN]: [
    "platform:admin",
    "organization:read",
    "organization:manage",
    "membership:manage",
    "project:read",
    "project:write",
    "file:upload",
    "innovation:read",
    "innovation:review",
    "report:read",
    "report:generate",
    "audit:read"
  ],
  [UserRole.ORGANIZATION_ADMIN]: [
    "organization:read",
    "organization:manage",
    "membership:manage",
    "project:read",
    "project:write",
    "file:upload",
    "innovation:read",
    "innovation:review",
    "report:read",
    "report:generate",
    "audit:read"
  ],
  [UserRole.EXECUTIVE]: [
    "organization:read",
    "project:read",
    "innovation:read",
    "report:read",
    "report:generate"
  ],
  [UserRole.IP_COUNSEL]: [
    "organization:read",
    "project:read",
    "innovation:read",
    "innovation:review",
    "report:read",
    "report:generate",
    "audit:read"
  ],
  [UserRole.INNOVATION_MANAGER]: [
    "organization:read",
    "project:read",
    "project:write",
    "file:upload",
    "innovation:read",
    "innovation:review",
    "report:read",
    "report:generate"
  ],
  [UserRole.TECHNICAL_CONTRIBUTOR]: [
    "organization:read",
    "project:read",
    "file:upload",
    "innovation:read"
  ],
  [UserRole.VIEWER]: ["organization:read", "project:read", "innovation:read", "report:read"]
};

export function hasPermission(role: UserRole, permission: Permission) {
  return rolePermissions[role].includes(permission);
}

export function assertPermission(role: UserRole, permission: Permission) {
  if (!hasPermission(role, permission)) {
    throw new Error(`Missing required permission: ${permission}`);
  }
}
