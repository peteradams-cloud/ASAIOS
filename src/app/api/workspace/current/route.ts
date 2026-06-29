import { NextResponse } from "next/server";
import { getActiveOrganizationContext, getCurrentUser } from "@/lib/auth/session";
import { hasPermission } from "@/lib/rbac/permissions";

export const dynamic = "force-dynamic";

export async function GET() {
  const user = await getCurrentUser();

  if (!user) {
    return NextResponse.json({ error: "Authentication required" }, { status: 401 });
  }

  const context = await getActiveOrganizationContext();

  if (!context) {
    return NextResponse.json(
      { error: "Active organization required" },
      { status: 403 }
    );
  }

  if (!hasPermission(context.membership.role, "organization:read")) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  return NextResponse.json({
    user: {
      id: context.user.id,
      email: context.user.email,
      name: context.user.name
    },
    organization: {
      id: context.organization.id,
      name: context.organization.name,
      domain: context.organization.domain
    },
    membership: {
      id: context.membership.id,
      role: context.membership.role
    }
  });
}
