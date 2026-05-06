import Link from "next/link";

const links = [
  { href: "/", label: "Home" },
  { href: "/selected-work", label: "Selected Work" },
  { href: "/bio", label: "Bio" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  return (
    <header className="border-b border-rule">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 px-6 py-10 sm:px-10 sm:py-12 md:flex-row md:items-center md:justify-between md:gap-8">
        <Link
          href="/"
          className="font-serif text-base tracking-[0.18em] text-ink transition-colors hover:text-accent focus:outline-none focus-visible:text-accent"
        >
          OMAR RADWAN
        </Link>
        <nav aria-label="Primary">
          <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-[11px] uppercase tracking-[0.22em] sm:gap-x-10">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="text-muted transition-colors hover:text-ink focus:outline-none focus-visible:text-ink"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
