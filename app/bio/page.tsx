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
              Omar Radwan is a Cairo-based artist whose work focuses on
              monochrome drawings. His drawings are rooted in realism, but his
              focus is less on technical perfection and more on mood, presence,
              and the quiet emotional weight of the human figure.
            </p>
            <p>
              He is interested in simple, honest images: a figure sitting, a
              face in shadow, a moment of stillness. Through careful use of
              light, form, and restraint, his work explores vulnerability,
              introspection, and the feeling of being alone with oneself.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
