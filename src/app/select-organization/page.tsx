import Link from "next/link";
import { redirect } from "next/navigation";
import { selectOrganization, signOut } from "@/lib/auth/actions";
import { getCurrentUser, getMembershipsForUser } from "@/lib/auth/session";

export const dynamic = "force-dynamic";

export default async function SelectOrganizationPage({
  searchParams
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  const memberships = await getMembershipsForUser(user.id);
  const { error } = await searchParams;

  return (
    <main className="min-h-screen px-6 py-10 text-ink sm:px-10 lg:px-16">
      <section className="mx-auto max-w-2xl">
        <Link className="text-sm font-medium text-signal" href="/">
          AgenticScale InnovationOS
        </Link>

        <div className="mt-10 rounded-lg border border-black/10 bg-white p-6 shadow-sm">
          <h1 className="text-2xl font-semibold">Select organization</h1>
          <p className="mt-3 text-sm leading-6 text-steel">
            Signed in as {user.email}. Each workspace is scoped through a
            membership and role.
          </p>

          {error ? (
            <p className="mt-4 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
              That organization is not available for this user.
            </p>
          ) : null}

          <div className="mt-6 grid gap-3">
            {memberships.map((membership) => (
              <form action={selectOrganization} key={membership.id}>
                <input
                  name="organizationId"
                  type="hidden"
                  value={membership.organizationId}
                />
                <button
                  className="flex w-full items-center justify-between rounded-md border border-black/15 px-4 py-3 text-left"
                  type="submit"
                >
                  <span>
                    <span className="block font-medium">
                      {membership.organization.name}
                    </span>
                    <span className="mt-1 block text-sm text-steel">
                      {membership.organization.domain}
                    </span>
                  </span>
                  <span className="text-xs font-semibold uppercase text-signal">
                    {membership.role.replaceAll("_", " ")}
                  </span>
                </button>
              </form>
            ))}
          </div>

          <form action={signOut} className="mt-6">
            <button className="text-sm font-medium text-steel" type="submit">
              Sign out
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
