import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  artworks,
  getAdjacentArtworks,
  getArtworkBySlug,
} from "@/data/artworks";

export function generateStaticParams() {
  return artworks.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const artwork = getArtworkBySlug(slug);
  if (!artwork) return { title: "Artwork not found" };
  return {
    title: artwork.title,
    description: artwork.description,
    openGraph: {
      title: artwork.title,
      description: artwork.description,
      images: [{ url: artwork.image }],
    },
  };
}

export default async function ArtworkDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const artwork = getArtworkBySlug(slug);
  if (!artwork) notFound();

  const { prev, next } = getAdjacentArtworks(slug);

  return (
    <article className="mx-auto max-w-5xl px-4 py-8 sm:px-10 sm:py-28">
      <Image
        src={artwork.image}
        alt={`${artwork.medium} drawing titled ${artwork.title} by Omar Radwan`}
        width={artwork.width}
        height={artwork.height}
        preload
        placeholder="blur"
        blurDataURL={artwork.blurDataURL}
        sizes="(max-width: 640px) 100vw, 640px"
        className="mx-auto h-auto w-full max-w-[640px]"
      />

      <div className="mx-auto mt-10 max-w-3xl sm:mt-20">
        <header className="space-y-3">
          <p className="text-[11px] uppercase tracking-[0.22em] text-muted">
            {artwork.year}
          </p>
          <h1 className="font-serif text-4xl leading-tight text-ink sm:text-5xl">
            {artwork.title}
          </h1>
        </header>

        <div className="mt-8 grid gap-8 sm:mt-12 sm:grid-cols-[2fr_1fr] sm:gap-16">
          <p className="max-w-prose text-base leading-relaxed text-muted empty:hidden sm:empty:block">
            {artwork.description}
          </p>
          <dl className="space-y-6">
            <Detail label="Medium" value={artwork.medium} />
            <Detail label="Size" value={artwork.size} />
            <Detail label="Availability" value={artwork.availability} />
          </dl>
        </div>
      </div>

      <nav
        aria-label="Artwork pagination"
        className="mx-auto mt-16 flex max-w-3xl items-start justify-between gap-8 border-t border-rule pt-10 sm:mt-32"
      >
        {prev ? (
          <Link
            href={`/selected-work/${prev.slug}`}
            className="group flex max-w-[45%] flex-col gap-2 text-left transition-colors focus:outline-none"
          >
            <span className="text-[11px] uppercase tracking-[0.22em] text-muted transition-colors group-hover:text-ink group-focus-visible:text-ink">
              ← Previous
            </span>
            <span className="font-serif text-lg text-ink">{prev.title}</span>
          </Link>
        ) : (
          <span aria-hidden="true" />
        )}
        {next ? (
          <Link
            href={`/selected-work/${next.slug}`}
            className="group ml-auto flex max-w-[45%] flex-col items-end gap-2 text-right transition-colors focus:outline-none"
          >
            <span className="text-[11px] uppercase tracking-[0.22em] text-muted transition-colors group-hover:text-ink group-focus-visible:text-ink">
              Next →
            </span>
            <span className="font-serif text-lg text-ink">{next.title}</span>
          </Link>
        ) : (
          <span aria-hidden="true" />
        )}
      </nav>
    </article>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1.5">
      <dt className="text-[11px] uppercase tracking-[0.22em] text-muted">
        {label}
      </dt>
      <dd className="text-ink">{value}</dd>
    </div>
  );
}
