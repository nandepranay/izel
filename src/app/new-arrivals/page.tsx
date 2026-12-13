import { PRODUCTS } from "@/data/products";
import { CatalogView } from "@/components/CatalogView";

interface NewArrivalsPageProps {
  searchParams: Promise<{ audience?: string }>;
}

export default async function NewArrivalsPage({
  searchParams,
}: NewArrivalsPageProps) {
  const resolved = await searchParams;
  const audience =
    resolved.audience === "women" || resolved.audience === "kids"
      ? resolved.audience
      : "all";

  const newProducts = PRODUCTS.filter((p) => p.isNewArrival);

  return (
    <CatalogView
      products={newProducts}
      audienceFilter={audience}
      initialSort="newest"
      eyebrow="Season Debut"
      title="New Arrivals"
      subtitle="The latest arrivals across our Women's and Kids' Atelier—fresh silhouettes in warm ivory, sand beige, and obsidian black."
      heroImage="/images/editorial-everyday.jpg"
    />
  );
}
