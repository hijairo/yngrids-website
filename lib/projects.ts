export type Project = {
  slug: string;
  index: string;
  title: string;
  category: string;
  summary: string;
  image: string;
};

export const projects: Project[] = [
  {
    index: "01",
    slug: "shampoo",
    title: "Shampoo",
    category: "Hair",
    summary: "A salt-free shampoo with clove and rosemary. It cleans gently and leaves hair soft.",
    image: "/products/shampoo.png",
  },
  {
    index: "02",
    slug: "hair-mask",
    title: "Hair Mask",
    category: "Hair",
    summary: "A hair mask made with clove and rosemary, for hair that needs a deeper rest.",
    image: "/products/hair-mask.png",
  },
  {
    index: "03",
    slug: "hair-oil",
    title: "Hair Oil",
    category: "Hair",
    summary: "A light hair oil for shine and softness, finished with a dropper for daily use.",
    image: "/products/hair-oil.png",
  },
  {
    index: "04",
    slug: "curl-gel",
    title: "Curl Gel",
    category: "Hair",
    summary: "An alcohol-free curl gel that defines curls and helps keep frizz down.",
    image: "/products/curl-gel.png",
  },
  {
    index: "05",
    slug: "heat-protector",
    title: "Heat Protector",
    category: "Hair",
    summary: "A light heat protector to mist on before styling.",
    image: "/products/heat-protector.png",
  },
  {
    index: "06",
    slug: "face-cream",
    title: "Face Cream",
    category: "Skin",
    summary: "A face cream for everyday care, made to sit lightly on the skin.",
    image: "/products/face-cream.png",
  },
  {
    index: "07",
    slug: "soap",
    title: "Soap",
    category: "Skin",
    summary: "A handmade soap bar, wrapped and labeled by hand.",
    image: "/products/soap.png",
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function productPath(slug: string) {
  return `/products/${slug}`;
}
