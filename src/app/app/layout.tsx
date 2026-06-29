import Link from "next/link";
import { signOut } from "@/lib/auth/actions";
import { requireActiveOrganization } from "@/lib/auth/guards";

export const dynamic = "force-dynamic";

export default async function AppLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  const context = await requireActiveOrganization();

  return (
    <div className="min-h-screen bg-white text-ink">
      <header className="border-b border-black/10 px-6 py-4">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <Link className="text-sm font-semibold text-signal" href="/app">
              AgenticScale InnovationOS
            </Link>
            <p className="mt-1 text-sm text-steel">
              {context.organization.name} · {context.membership.role.replaceAll("_", " ")}
            </p>
          </div>
          <div className="flex items-center gap-4 text-sm">
            <Link className="font-medium" href="/select-organization">
              Switch organization
            </Link>
            <form action={signOut}>
              <button className="font-medium text-steel" type="submit">
                Sign out
              </button>
            </form>
          </div>
        </div>
      </header>
      <div className="mx-auto max-w-6xl px-6 py-8">{children}</div>
    </div>
  );
}
