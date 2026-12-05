export type Project = {
  slug: string;
  index: string;
  title: string;
  category: string;
  summary: string;
  points: [string, string, string];
  image: string;
  price: number;
  priceNote?: string;
};

export function formatPrice(price: number) {
  return `$${price}`;
}

export const projects: Project[] = [
  {
    index: "01",
    slug: "shampoo",
    title: "Shampoo",
    category: "Hair",
    summary: "A salt-free shampoo with clove and rosemary. It cleans gently and leaves hair soft.",
    points: ["Salt-free", "Clove and rosemary", "Cleans gently and leaves hair soft"],
    image: "/products/shampoo.png",
    price: 15,
  },
  {
    index: "02",
    slug: "hair-mask",
    title: "Hair Mask",
    category: "Hair",
    summary: "A hair mask made with clove and rosemary, for hair that needs a deeper rest.",
    points: ["Clove and rosemary", "A deeper rest for hair", "Made to be worked through"],
    image: "/products/hair-mask.png",
    price: 20,
  },
  {
    index: "03",
    slug: "hair-oil",
    title: "Hair Oil",
    category: "Hair",
    summary: "A light hair oil for shine and softness, finished with a dropper for daily use.",
    points: ["A light oil for shine and softness", "A dropper for daily use", "A little goes a long way"],
    image: "/products/hair-oil.png",
    price: 25,
  },
  {
    index: "04",
    slug: "curl-gel",
    title: "Curl Gel",
    category: "Hair",
    summary: "An alcohol-free curl gel that defines curls and helps keep frizz down.",
    points: ["Alcohol-free", "Defines curls", "Helps keep frizz down"],
    image: "/products/curl-gel.png",
    price: 13,
  },
  {
    index: "05",
    slug: "heat-protector",
    title: "Heat Protector",
    category: "Hair",
    summary: "A light heat protector to mist on before styling.",
    points: ["A light mist", "Use before styling", "Helps shield hair from heat"],
    image: "/products/heat-protector.png",
    price: 15,
  },
  {
    index: "06",
    slug: "hair-cream",
    title: "Hair Cream",
    category: "Hair",
    summary: "A hair cream for styling.",
    points: ["A cream for styling", "Smoothed through the hair", "Made with love"],
    image: "/products/hair-cream.png",
    price: 13,
  },
  {
    index: "07",
    slug: "face-cream",
    title: "Face Cream",
    category: "Skin",
    summary: "A face cream for everyday care, made to sit lightly on the skin.",
    points: ["Everyday care", "Sits lightly on the skin", "Made for regular use"],
    image: "/products/face-cream.png",
    price: 20,
    priceNote: "(15 for regular)",
  },
  {
    index: "08",
    slug: "soap",
    title: "Soap",
    category: "Skin",
    summary: "A handmade soap bar, wrapped and labeled by hand.",
    points: ["Handmade", "Wrapped and labeled by hand", "A simple bar for everyday washing"],
    image: "/products/soap.png",
    price: 6,
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function productPath(slug: string) {
  return `/products/${slug}`;
}
