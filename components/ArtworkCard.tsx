import Image from "next/image";
import Link from "next/link";
import type { Artwork } from "@/data/artworks";

export function ArtworkCard({
  artwork,
  preload = false,
}: {
  artwork: Artwork;
  preload?: boolean;
}) {
  return (
    <Link
      href={`/selected-work/${artwork.slug}`}
      className="group block focus:outline-none"
      aria-label={`${artwork.title}, ${artwork.year}, ${artwork.medium}`}
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-surface">
        <Image
          src={artwork.image}
          alt={`${artwork.medium} drawing titled ${artwork.title} by Omar Radwan`}
          fill
          preload={preload}
          placeholder="blur"
          blurDataURL={artwork.blurDataURL}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover object-center transition-opacity duration-700 ease-out group-hover:opacity-85"
          style={
            artwork.thumbnailPosition
              ? { objectPosition: artwork.thumbnailPosition }
              : undefined
          }
        />
      </div>
      <div className="mt-6 space-y-1.5">
        <h3 className="font-serif text-xl text-ink">{artwork.title}</h3>
        <p className="text-[11px] uppercase tracking-[0.18em] text-muted">
          {artwork.year} · {artwork.medium}
        </p>
      </div>
    </Link>
  );
}
