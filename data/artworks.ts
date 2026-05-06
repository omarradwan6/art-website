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
};

export const artworks: Artwork[] = [
  {
    slug: "ballerina",
    title: "Untitled",
    year: "2026",
    medium: "Mixed media on watercolor paper",
    size: "42 × 59 cm",
    description: "",
    availability: "Available",
    image: "/ballet.jpeg",
    width: 3167,
    height: 2826,
  },
  {
    slug: "liv-back",
    title: "Untitled",
    year: "2025",
    medium: "Mixed media on watercolor paper",
    size: "50 × 70 cm",
    description: "",
    availability: "Available",
    image: "/side.jpeg",
    width: 3448,
    height: 2591,
  },
  {
    slug: "liv-veiled",
    title: "Veiled Liv",
    year: "2021",
    medium: "Graphite and white chalk on toned paper",
    size: "43 × 63 cm",
    description: "",
    availability: "Available",
    image: "/4.jpeg",
    width: 800,
    height: 1000,
  },
  {
    slug: "Alyssa",
    title: "Portrait of Alyssa",
    year: "2020",
    medium: "Graphite and white chalk on toned paper",
    size: "55 × 75 cm",
    description: "",
    availability: "Available",
    image: "/1.jpeg",
    width: 2755,
    height: 3510,
  },
  {
    slug: "standing",
    title: "Untitled",
    year: "2021",
    medium: "Graphite and white chalk on toned paper",
    size: "30 × 42 cm",
    description: "",
    availability: "Available",
    image: "/2.jpeg",
    width: 2366,
    height: 3279,
  },
  {
    slug: "Liv",
    title: "Portrait of Liv",
    year: "2020",
    medium: "Graphite and white chalk on toned paper",
    size: "32 × 45 cm",
    description: "",
    availability: "Available",
    image: "/3.jpeg",
    width: 2618,
    height: 3744,
  },
  {
    slug: "sitting",
    title: "Untitled",
    year: "2024",
    medium: "Graphite and white chalk on watercolor paper",
    size: "32 × 45 cm",
    description: "",
    availability: "Sold",
    image: "/sitting.jpeg",
    width: 2618,
    height: 3744,
  },
  {
    slug: "adhira",
    title: "Adhira",
    year: "2020",
    medium: "Graphite on paper",
    size: "60 × 80 cm",
    description: "",
    availability: "Sold",
    image: "/sold.jpg",
    width: 2618,
    height: 3744,
  },
  {
    slug: "veiled",
    title: "Veiled",
    year: "2021",
    medium: "Graphite and white chalk on toned paper",
    size: "44 × 58 cm",
    description: "",
    availability: "Available",
    image: "/veiled.jpg",
    width: 2618,
    height: 3744,
  },
];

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
