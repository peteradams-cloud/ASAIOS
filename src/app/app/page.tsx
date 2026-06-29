import { requirePermission } from "@/lib/auth/guards";
import { hasPermission } from "@/lib/rbac/permissions";

export const dynamic = "force-dynamic";

const workspaceSections = [
  "Projects",
  "Innovation Registry",
  "Evidence",
  "Patent Candidates",
  "Trade Secrets",
  "AI Assets",
  "Reports",
  "Admin"
];

export default async function WorkspaceHomePage() {
  const context = await requirePermission("organization:read");

  return (
    <main>
      <div className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-wide text-signal">
          Organization workspace
        </p>
        <h1 className="mt-3 text-3xl font-semibold">
          {context.organization.name}
        </h1>
        <p className="mt-4 text-base leading-7 text-steel">
          Development authentication is active. Future data reads and writes
          should use this active organization id:{" "}
          <code className="rounded bg-black/5 px-1 py-0.5">
            {context.organizationId}
          </code>
          .
        </p>
      </div>

      <section className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {workspaceSections.map((section) => (
          <div
            className="rounded-lg border border-black/10 bg-stone-50 p-4"
            key={section}
          >
            <p className="font-medium">{section}</p>
            <p className="mt-2 text-sm text-steel">Foundation placeholder</p>
          </div>
        ))}
      </section>

      <section className="mt-8 rounded-lg border border-black/10 bg-stone-50 p-5">
        <h2 className="text-lg font-semibold">Current access</h2>
        <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-3">
          <div>
            <dt className="font-medium text-steel">User</dt>
            <dd className="mt-1">{context.user.email}</dd>
          </div>
          <div>
            <dt className="font-medium text-steel">Role</dt>
            <dd className="mt-1">{context.membership.role.replaceAll("_", " ")}</dd>
          </div>
          <div>
            <dt className="font-medium text-steel">Can review innovation</dt>
            <dd className="mt-1">
              {hasPermission(context.membership.role, "innovation:review")
                ? "Yes"
                : "No"}
            </dd>
          </div>
        </dl>
      </section>
    </main>
  );
}
