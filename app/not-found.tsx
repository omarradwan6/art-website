import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-6 py-40 text-center sm:px-10">
      <p className="text-[11px] uppercase tracking-[0.22em] text-muted">
        404
      </p>
      <h1 className="mt-6 font-serif text-4xl leading-tight text-ink sm:text-5xl">
        Page not found
      </h1>
      <p className="mt-6 text-base leading-relaxed text-muted">
        The page you’re looking for doesn’t exist.
      </p>
      <Link
        href="/"
        className="mt-12 inline-block border-b border-accent pb-1 text-[11px] uppercase tracking-[0.22em] text-ink transition-colors hover:text-accent focus:outline-none focus-visible:text-accent"
      >
        Return home
      </Link>
    </div>
  );
}
