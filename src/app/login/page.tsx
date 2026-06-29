import Link from "next/link";
import { signInWithEmail } from "@/lib/auth/actions";
import { prisma } from "@/lib/db/client";

export const dynamic = "force-dynamic";

async function getDevelopmentUsers() {
  try {
    return await prisma.user.findMany({
      orderBy: { email: "asc" },
      take: 8
    });
  } catch {
    return [];
  }
}

export default async function LoginPage({
  searchParams
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const users = await getDevelopmentUsers();
  const { error } = await searchParams;

  return (
    <main className="min-h-screen px-6 py-10 text-ink sm:px-10 lg:px-16">
      <section className="mx-auto max-w-xl">
        <Link className="text-sm font-medium text-signal" href="/">
          AgenticScale InnovationOS
        </Link>

        <div className="mt-10 rounded-lg border border-black/10 bg-white p-6 shadow-sm">
          <h1 className="text-2xl font-semibold">Development login</h1>
          <p className="mt-3 text-sm leading-6 text-steel">
            TODO: Replace this local placeholder with production authentication,
            secure sessions, organization invitations, and SSO.
          </p>

          {error ? (
            <p className="mt-4 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
              Unable to start a development session. Check the selected user
              and local seed data.
            </p>
          ) : null}

          <form action={signInWithEmail} className="mt-6 flex flex-col gap-4">
            <label className="flex flex-col gap-2 text-sm font-medium">
              Email
              <input
                className="rounded-md border border-black/15 px-3 py-2"
                defaultValue={users[0]?.email ?? "executive@example.com"}
                name="email"
                type="email"
              />
            </label>
            <button
              className="rounded-md bg-ink px-4 py-2 text-sm font-semibold text-white"
              type="submit"
            >
              Continue
            </button>
          </form>

          {users.length > 0 ? (
            <div className="mt-6 border-t border-black/10 pt-4">
              <p className="text-xs font-semibold uppercase text-steel">
                Seeded users
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {users.map((user) => (
                  <form action={signInWithEmail} key={user.id}>
                    <input name="email" type="hidden" value={user.email} />
                    <button
                      className="rounded-md border border-black/15 px-3 py-2 text-sm"
                      type="submit"
                    >
                      {user.email}
                    </button>
                  </form>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </section>
    </main>
  );
}
