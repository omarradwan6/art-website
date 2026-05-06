import type { Artwork } from "@/data/artworks";
import { ArtworkCard } from "./ArtworkCard";

export function ArtworkGrid({ artworks }: { artworks: Artwork[] }) {
  return (
    <ul
      role="list"
      className="grid grid-cols-1 gap-x-10 gap-y-24 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-12"
    >
      {artworks.map((a, i) => (
        <li key={a.slug}>
          <ArtworkCard artwork={a} preload={i === 0} />
        </li>
      ))}
    </ul>
  );
}
