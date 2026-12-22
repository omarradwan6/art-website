export type Artwork = {
  slug: string;
  title: string;
  year: string;
  medium: string;
  size: string;
  description: string;
  availability: "Available" | "Sold" | "Not for sale";
  image: string;
  width: number;
  height: number;
  blurDataURL: string;
  /** CSS object-position for the cropped grid thumbnail; defaults to center. */
  thumbnailPosition?: string;
};

const artworkEntries: Artwork[] = [
  {
    slug: "reclining",
    title: "Untitled",
    year: "2026",
    medium: "Mixed media on watercolor paper",
    size: "27 × 40 cm",
    description: "",
    availability: "Available",
    image: "/reclining-figure-back-view.jpg",
    width: 2000,
    height: 1356,
    blurDataURL:
      "data:image/webp;base64,UklGRkoAAABXRUJQVlA4ID4AAADQAQCdASoKAAcAAsBMJaQAAxPqH8E3gAD+9vqf4wScljuOifePU+LupWXzN4msg+lrsq0mqp+ZupBpIAAAAA==",
    thumbnailPosition: "15% center",
  },
  {
    slug: "liv-back",
    title: "Untitled",
    year: "2025",
    medium: "Mixed media on watercolor paper",
    size: "50 × 70 cm",
    description: "",
    availability: "Available",
    image: "/figure-in-dress-side-view.jpg",
    width: 3448,
    height: 2591,
    blurDataURL:
      "data:image/webp;base64,UklGRjoAAABXRUJQVlA4IC4AAADQAQCdASoKAAcABABoJZwC7AERHt23QAD+8bM3Zd5To5U0VjL+xyyL2a89AAAA",
  },
  {
    slug: "liv-veiled",
    title: "Veiled Liv",
    year: "2021",
    medium: "Graphite and white chalk on toned paper",
    size: "43 × 63 cm",
    description: "",
    availability: "Available",
    image: "/portrait-woman-turban.jpg",
    width: 800,
    height: 1000,
    blurDataURL:
      "data:image/webp;base64,UklGRj4AAABXRUJQVlA4IDIAAADQAQCdASoKAAoABABoJZQAAlxbaF5KQADgE7ess8JtSarAd9XFP2sS19G7ZAsIelmAAA==",
  },
  {
    slug: "Alyssa",
    title: "Portrait of Alyssa",
    year: "2020",
    medium: "Graphite and white chalk on toned paper",
    size: "55 × 75 cm",
    description: "",
    availability: "Available",
    image: "/portrait-young-woman-long-hair.jpg",
    width: 2755,
    height: 3510,
    blurDataURL:
      "data:image/webp;base64,UklGRjwAAABXRUJQVlA4IDAAAADQAQCdASoKAAwABABoJZQAAwB5nJKLAAD+pfRE0AyqTmjcD4hvKtoBx8Qd6pDgAAA=",
  },
  {
    slug: "ballerina",
    title: "Untitled",
    year: "2026",
    medium: "Mixed media on watercolor paper",
    size: "42 × 59 cm",
    description: "",
    availability: "Available",
    image: "/ballerina-back-tutu.jpg",
    width: 3167,
    height: 2826,
    blurDataURL:
      "data:image/webp;base64,UklGRkQAAABXRUJQVlA4IDgAAADQAQCdASoKAAkABABoJaQAAlyi/jSqVAD+8TvinzEUH8TINxEdzrZBuXzKW3s8xK57AR/5+AAAAA==",
  },
  {
    slug: "standing",
    title: "Untitled",
    year: "2021",
    medium: "Graphite and white chalk on toned paper",
    size: "30 × 42 cm",
    description: "",
    availability: "Available",
    image: "/portrait-woman-profile-tshirt.jpg",
    width: 2366,
    height: 3279,
    blurDataURL:
      "data:image/webp;base64,UklGRjYAAABXRUJQVlA4ICoAAADwAQCdASoKAAwABABoJZwAAxPNoM9DagQA/nc33E4bUmdRfc3CSABAAAA=",
  },
  {
    slug: "Liv",
    title: "Portrait of Liv",
    year: "2020",
    medium: "Graphite and white chalk on toned paper",
    size: "32 × 45 cm",
    description: "",
    availability: "Available",
    image: "/portrait-woman-bangs-long-hair.jpg",
    width: 2618,
    height: 3744,
    blurDataURL:
      "data:image/webp;base64,UklGRkAAAABXRUJQVlA4IDQAAADwAQCdASoKAA4ABABoJZQAAxNjS9st7oAA/oWAsH9Jb5wShhxPQFz4q4oH429WXpuIoAAA",
  },
  {
    slug: "sitting",
    title: "Untitled",
    year: "2024",
    medium: "Graphite and white chalk on watercolor paper",
    size: "32 × 45 cm",
    description: "",
    availability: "Sold",
    image: "/seated-figure-back-draped.jpg",
    width: 2618,
    height: 3744,
    blurDataURL:
      "data:image/webp;base64,UklGRkQAAABXRUJQVlA4IDgAAADQAQCdASoKAAoABABoJZwAAudlgzw7AAD+8aNtDFVQlL0JRC914rKYs0f6WLzeg+cb+MvUzswgAA==",
  },
  {
    slug: "portrait-2020",
    title: "Portrait",
    year: "2020",
    medium: "Graphite and white chalk on toned paper",
    size: "31 × 41 cm",
    description: "",
    availability: "Available",
    image: "/portrait-young-woman-straight-hair.jpg",
    width: 1398,
    height: 2000,
    blurDataURL:
      "data:image/webp;base64,UklGRlAAAABXRUJQVlA4IEQAAAAQAgCdASoKAA4AAsBMJZwC7ADdqLVSDeFoAOJwpG7e/L+nXlAi6/hQDjuB2mwvTNhY/ofde+YQSeMtfaSfykKSngAAAA==",
  },
  {
    slug: "adhira",
    title: "Adhira",
    year: "2020",
    medium: "Graphite on paper",
    size: "60 × 80 cm",
    description: "",
    availability: "Sold",
    image: "/curly-hair-woman-loose-shirt.jpg",
    width: 2618,
    height: 3744,
    blurDataURL:
      "data:image/webp;base64,UklGRkwAAABXRUJQVlA4IEAAAADQAQCdASoKAAsABABoJaQAAl1RJv5QAAD+6pUBKtZyeBxTsZDWngvb1hZDPX2Rb28RCrmVYi8Gxl7ykUqEAAAA",
  },
  {
    slug: "veiled",
    title: "Veiled",
    year: "2021",
    medium: "Graphite and white chalk on toned paper",
    size: "44 × 58 cm",
    description: "",
    availability: "Available",
    image: "/portrait-veiled-woman.jpg",
    width: 2618,
    height: 3744,
    blurDataURL:
      "data:image/webp;base64,UklGRjwAAABXRUJQVlA4IDAAAADwAQCdASoKAAsABABoJZQAAxOUU1pXYwAA/pOv1C6DnZ8W/C956QWzRlJix9HDgAA=",
  },
];

// Newest first by year; works from the same year keep their order above.
export const artworks: Artwork[] = [...artworkEntries].sort(
  (a, b) => Number(b.year) - Number(a.year),
);

export function getArtworkBySlug(slug: string): Artwork | undefined {
  return artworks.find((a) => a.slug === slug);
}

export function getAdjacentArtworks(slug: string): {
  prev: Artwork | undefined;
  next: Artwork | undefined;
} {
  const i = artworks.findIndex((a) => a.slug === slug);
  if (i < 0) return { prev: undefined, next: undefined };
  return { prev: artworks[i - 1], next: artworks[i + 1] };
}
