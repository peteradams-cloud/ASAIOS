"use server";

import { redirect } from "next/navigation";
import {
  clearDevelopmentSession,
  getCurrentUser,
  getMembershipsForUser,
  setActiveOrganizationSession,
  setDevelopmentUserSession
} from "@/lib/auth/session";
import { prisma } from "@/lib/db/client";

export async function signInWithEmail(formData: FormData) {
  const email = String(formData.get("email") ?? "")
    .trim()
    .toLowerCase();

  if (!email) {
    redirect("/login?error=missing-email");
  }

  const user = await prisma.user.findUnique({
    where: { email }
  });

  if (!user) {
    redirect("/login?error=user-not-found");
  }

  await setDevelopmentUserSession(user.id);

  const memberships = await getMembershipsForUser(user.id);

  if (memberships.length === 1) {
    await setActiveOrganizationSession(memberships[0].organizationId);
    redirect("/app");
  }

  redirect("/select-organization");
}

export async function selectOrganization(formData: FormData) {
  const organizationId = String(formData.get("organizationId") ?? "");
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  const membership = await prisma.membership.findFirst({
    where: {
      userId: user.id,
      organizationId
    }
  });

  if (!membership) {
    redirect("/select-organization?error=invalid-organization");
  }

  await setActiveOrganizationSession(organizationId);
  redirect("/app");
}

export async function signOut() {
  await clearDevelopmentSession();
  redirect("/login");
}
