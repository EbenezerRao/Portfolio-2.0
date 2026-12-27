import Link from "next/link";

/**
 * TEMPORARY placeholder. The real homepage is intentionally out of scope for
 * the foundation milestone and will replace this file.
 */
export default function Home() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-page flex-col justify-between gap-12 p-6 sm:p-10">
      <p className="font-mono text-label uppercase text-muted">
        Portfolio 2.0 · Foundation build
      </p>
      <h1 className="font-display text-display-xl">Under construction.</h1>
      <Link
        href="/design-system"
        className="self-start border-2 border-line px-4 py-3 font-mono text-label uppercase shadow-hard-sm transition-[translate,box-shadow] duration-200 ease-out-expo hover:translate-0.5 hover:shadow-none"
      >
        View design system →
      </Link>
    </main>
  );
}
