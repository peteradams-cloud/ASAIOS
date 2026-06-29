import { redirect } from "next/navigation";
import {
  getActiveOrganizationContext,
  getCurrentUser,
  getMembershipsForUser
} from "@/lib/auth/session";
import { hasPermission, type Permission } from "@/lib/rbac/permissions";

export async function requireAuthenticatedUser() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  return user;
}

export async function requireActiveOrganization() {
  const user = await requireAuthenticatedUser();
  const context = await getActiveOrganizationContext();

  if (context) {
    return context;
  }

  const memberships = await getMembershipsForUser(user.id);

  if (memberships.length > 0) {
    redirect("/select-organization");
  }

  redirect("/login?error=no-organization");
}

export async function requirePermission(permission: Permission) {
  const context = await requireActiveOrganization();

  if (!hasPermission(context.membership.role, permission)) {
    redirect("/app?error=forbidden");
  }

  return context;
}
