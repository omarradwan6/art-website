import Link from "next/link";

const year = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="mt-32 border-t border-rule">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-12 text-[11px] uppercase tracking-[0.22em] text-muted sm:flex-row sm:px-10">
        <p>© {year} Omar Radwan</p>
        <ul className="flex gap-8">
          <li>
            <a
              href="https://www.instagram.com/omarradwanart?igsh=MXhkYnczNWduMXJ5cg%3D%3D&utm_source=qr"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-ink focus:outline-none focus-visible:text-ink"
            >
              Instagram
            </a>
          </li>
          <li>
            <Link
              href="/contact"
              className="transition-colors hover:text-ink focus:outline-none focus-visible:text-ink"
            >
              Email
            </Link>
          </li>
        </ul>
      </div>
    </footer>
  );
}
