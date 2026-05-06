import type { MetadataRoute } from "next";
import { artworks } from "@/data/artworks";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const now = new Date();
  const staticRoutes = ["", "/selected-work", "/bio", "/contact"].map(
    (path) => ({
      url: `${base}${path}`,
      lastModified: now,
    })
  );
  const artworkRoutes = artworks.map((a) => ({
    url: `${base}/selected-work/${a.slug}`,
    lastModified: now,
  }));
  return [...staticRoutes, ...artworkRoutes];
}
