import type { Membership, Organization, User } from "@prisma/client";
import { cookies } from "next/headers";
import { prisma } from "@/lib/db/client";

export const DEV_USER_COOKIE = "asaios_dev_user_id";
export const ACTIVE_ORGANIZATION_COOKIE = "asaios_active_organization_id";

type MembershipWithOrganization = Membership & {
  organization: Organization;
};

export type ActiveOrganizationContext = {
  user: User;
  membership: MembershipWithOrganization;
  memberships: MembershipWithOrganization[];
  organization: Organization;
  organizationId: string;
};

const cookieOptions = {
  httpOnly: true,
  path: "/",
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production"
};

export async function getCurrentUser() {
  const cookieStore = await cookies();
  const userId = cookieStore.get(DEV_USER_COOKIE)?.value;

  if (!userId) {
    return null;
  }

  return prisma.user.findUnique({
    where: { id: userId }
  });
}

export async function getMembershipsForUser(userId: string) {
  return prisma.membership.findMany({
    where: { userId },
    include: { organization: true },
    orderBy: { createdAt: "asc" }
  });
}

export async function getActiveOrganizationContext(): Promise<ActiveOrganizationContext | null> {
  const cookieStore = await cookies();
  const user = await getCurrentUser();

  if (!user) {
    return null;
  }

  const memberships = await getMembershipsForUser(user.id);
  const activeOrganizationId = cookieStore.get(ACTIVE_ORGANIZATION_COOKIE)?.value;
  const membership =
    memberships.find((item) => item.organizationId === activeOrganizationId) ??
    (memberships.length === 1 ? memberships[0] : null);

  if (!membership) {
    return null;
  }

  return {
    user,
    membership,
    memberships,
    organization: membership.organization,
    organizationId: membership.organizationId
  };
}

export async function setDevelopmentUserSession(userId: string) {
  // TODO: Replace this development cookie with production authentication,
  // signed sessions, CSRF protection, invitation flows, and SSO support.
  const cookieStore = await cookies();
  cookieStore.set(DEV_USER_COOKIE, userId, cookieOptions);
}

export async function setActiveOrganizationSession(organizationId: string) {
  const cookieStore = await cookies();
  cookieStore.set(ACTIVE_ORGANIZATION_COOKIE, organizationId, cookieOptions);
}

export async function clearDevelopmentSession() {
  const cookieStore = await cookies();
  cookieStore.delete(DEV_USER_COOKIE);
  cookieStore.delete(ACTIVE_ORGANIZATION_COOKIE);
}
