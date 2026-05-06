import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Bio",
  description:
    "About Omar Radwan, a Cairo-based artist working in graphite and pastel.",
};

export default function BioPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-20 sm:px-10 sm:py-28">
      <div className="grid gap-16 lg:grid-cols-[5fr_7fr] lg:gap-20">
        <div className="relative aspect-[3/4] w-full overflow-hidden bg-surface">
          <Image
            src="/placeholder.svg"
            alt="Portrait of Omar Radwan"
            fill
            sizes="(max-width: 1024px) 100vw, 40vw"
            className="object-cover"
          />
        </div>
        <div className="space-y-12 lg:pt-8">
          <header className="space-y-4">
            <p className="text-[11px] uppercase tracking-[0.22em] text-muted">
              Cairo, Egypt
            </p>
            <h1 className="font-serif text-4xl leading-tight text-ink sm:text-5xl">
              Bio
            </h1>
          </header>
          <div className="max-w-prose space-y-6 text-base leading-relaxed text-muted">
            <p>
              Omar Radwan is a Cairo-based artist working primarily in graphite
              and pastel. His work explores the human figure as a site of
              solitude, silence, and existential tension.
            </p>
            <p>
              His drawings are realistic but not hyper-realistic, often focusing
              on quiet, suspended human moments — figures caught in inward
              attention, removed from spectacle.
            </p>
            <p>
              Drawn to the language of classical figure study and the
              atmosphere of late-19th-century European drawing, he uses
              monochrome surfaces to slow the viewer down and bring weight to
              ordinary postures.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
