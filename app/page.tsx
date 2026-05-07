import Image from "next/image";
import Link from "next/link";

const STUFF_BLUR =
  "data:image/webp;base64,UklGRlYAAABXRUJQVlA4IEoAAADwAQCdASoKAA0ABABoJYwCdADZuqvGN0AA/aQUyOcp2UWRgvSogB6Xrnh8B1OrNgPfg0kAjY9QaknyvzNK4oZFSFwequoMqbEAAA==";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-20 sm:px-10 sm:py-32">
      <div className="space-y-16 sm:space-y-20">
        <div className="relative mx-auto aspect-[4/5] w-full overflow-hidden bg-surface">
          <Image
            src="/studio-flatlay-tools.jpg"
            alt="Featured drawing by Omar Radwan"
            fill
            preload
            placeholder="blur"
            blurDataURL={STUFF_BLUR}
            sizes="(max-width: 768px) 100vw, 768px"
            className="object-cover"
          />
        </div>
        <div className="space-y-10 text-center">
          <h2 className="font-serif text-5xl leading-tight text-ink sm:text-6xl">
            Omar Radwan
          </h2>
          {/* <p className="mx-auto max-w-md text-lg leading-relaxed text-muted">
            Realistic drawings exploring solitude, presence, and the existential
            weight of the human figure.
          </p> */}
          <div className="pt-4">
            <Link
              href="/selected-work"
              className="inline-block border-b border-accent pb-1 text-[11px] uppercase tracking-[0.22em] text-ink transition-colors hover:text-accent focus:outline-none focus-visible:text-accent"
            >
              View Selected Work
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
