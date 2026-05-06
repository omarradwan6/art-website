import type { Metadata } from "next";
import { ArtworkGrid } from "@/components/ArtworkGrid";
import { artworks } from "@/data/artworks";

export const metadata: Metadata = {
  title: "Selected Work",
  description: "A selection of recent drawings by Omar Radwan.",
};

export default function SelectedWorkPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-20 sm:px-10 sm:py-28">
      <header className="mb-24 max-w-2xl space-y-5">
        <p className="text-[11px] uppercase tracking-[0.22em] text-muted">
          Drawings, 2020 — 2026
        </p>
        <h1 className="font-serif text-4xl leading-tight text-ink sm:text-5xl">
          Selected Work
        </h1>
      </header>
      <ArtworkGrid artworks={artworks} />
    </div>
  );
}
