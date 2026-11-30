export type Motif = "arc" | "bars" | "frame" | "rings" | "grain" | "grid";

export type Project = {
  slug: string;
  index: string;
  title: string;
  category: string;
  summary: string;
  motif: Motif;
  palette: [string, string, string];
};

export const projects: Project[] = [
  {
    index: "01",
    slug: "atelier-lamp",
    title: "Atelier Lamp",
    category: "Product",
    summary:
      "A hand-thrown ceramic base and a linen shade. One switch, and nothing added for effect.",
    motif: "arc",
    palette: ["#f6d5df", "#e8a0b4", "#6b3048"],
  },
  {
    index: "02",
    slug: "field-notes",
    title: "Field Notes",
    category: "Packaging",
    summary:
      "A paper system for a small tea grower. Uncoated stock, a single ink, and a fold that closes itself.",
    motif: "bars",
    palette: ["#fde8ee", "#8d3d56", "#e7b4c4"],
  },
  {
    index: "03",
    slug: "north-room",
    title: "North Room",
    category: "Interior",
    summary:
      "A reading room in a Brooklyn townhouse. Oak, limewash, and one long window seat.",
    motif: "frame",
    palette: ["#f3d0dc", "#c98aa0", "#5c2a3e"],
  },
  {
    index: "04",
    slug: "still-water",
    title: "Still Water",
    category: "Identity",
    summary:
      "A fragrance house named for a lake. Wordmark, bottle, and a label with almost nothing on it.",
    motif: "rings",
    palette: ["#f8e4ea", "#d4a3b5", "#4a2434"],
  },
  {
    index: "05",
    slug: "line-and-grain",
    title: "Line & Grain",
    category: "Furniture",
    summary:
      "A dining table in white ash. The joint is the only detail, and it is meant to be seen.",
    motif: "grain",
    palette: ["#fbe3ea", "#d46b8a", "#6e2e45"],
  },
  {
    index: "06",
    slug: "paper-archive",
    title: "Paper Archive",
    category: "Editorial",
    summary:
      "A biannual journal. Wide margins, a cut serif for titles, and photographs printed warm.",
    motif: "grid",
    palette: ["#fff5f7", "#7a3450", "#e8a8bc"],
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function productPath(slug: string) {
  return `/products/${slug}`;
}
