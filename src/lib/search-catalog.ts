import { getAllSubscriptions } from "@/lib/subscriptions";
import { PRODUCTS } from "@/lib/products";

export type SearchResult = {
  id: string;
  name: string;
  category: string;
  image: string;
  href?: string;
  badge?: string;
};

const DISNEY_SEARCH_IMAGE =
  "https://d2d7ho1ae66ldi.cloudfront.net/ArquivoProdutos/4812b8f3-2521-11f0-aa7d-b1a1e9a25cc3/Disney-Plus-novo-logotipo.jpg";

function normalize(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/\+/g, " ")
    .trim();
}

const catalog: SearchResult[] = [
  ...getAllSubscriptions().map((item) => ({
    id: `sub-${item.slug}`,
    name: item.name,
    category: item.category,
    image: item.slug === "disney-plus" ? DISNEY_SEARCH_IMAGE : item.cover || item.thumb,
    href: `/subscription/${item.slug}`,
    badge: item.slug === "disney-plus" ? "Novidade" : undefined,
  })),
  ...PRODUCTS.map((item, index) => ({
    id: `product-${index}-${item.name}`,
    name: item.name,
    category: item.category,
    image: item.src,
  })),
];

export function searchCatalog(query: string): SearchResult[] {
  const normalizedQuery = normalize(query);
  if (!normalizedQuery) return [];

  return catalog.filter((item) => {
    const haystack = normalize(`${item.name} ${item.category}`);
    return haystack.includes(normalizedQuery);
  });
}
