import Link from "next/link";

const foundationItems = [
  "Next.js application shell",
  "TypeScript configuration",
  "Tailwind styling pipeline",
  "Prisma PostgreSQL schema",
  "Product and engineering documentation"
];

export default function Home() {
  return (
    <main className="min-h-screen px-6 py-10 text-ink sm:px-10 lg:px-16">
      <section className="mx-auto flex max-w-5xl flex-col gap-10">
        <div className="max-w-3xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-signal">
            Project foundation
          </p>
          <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">
            AgenticScale InnovationOS
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-steel">
            A clean starting point for building the operating system for
            agentic innovation work. Product features are intentionally held
            back until the foundation, documentation, and local setup are
            stable.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              className="rounded-md bg-ink px-4 py-2 text-sm font-semibold text-white"
              href="/login"
            >
              Development login
            </Link>
            <Link
              className="rounded-md border border-black/15 px-4 py-2 text-sm font-semibold"
              href="/app"
            >
              Open workspace
            </Link>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {foundationItems.map((item) => (
            <div
              className="rounded-lg border border-black/10 bg-white p-5 shadow-sm"
              key={item}
            >
              <p className="text-base font-medium">{item}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
