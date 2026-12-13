import { notFound } from "next/navigation";
import { PRODUCTS } from "@/data/products";
import { CatalogView } from "@/components/CatalogView";

interface ShopAudiencePageProps {
  params: Promise<{ audience: string }>;
  searchParams: Promise<{ category?: string; sort?: string }>;
}

export default async function ShopAudiencePage({
  params,
  searchParams,
}: ShopAudiencePageProps) {
  const { audience } = await params;
  const resolvedSearch = await searchParams;

  if (audience !== "women" && audience !== "kids") {
    notFound();
  }

  const isWomen = audience === "women";
  const initialCategory = resolvedSearch.category || "All";
  const initialSort =
    resolvedSearch.sort === "bestsellers"
      ? "bestsellers"
      : resolvedSearch.sort === "newest"
      ? "newest"
      : "featured";

  return (
    <CatalogView
      products={PRODUCTS.filter((p) => p.audience === audience)}
      audienceFilter={audience}
      initialCategory={initialCategory}
      initialSort={initialSort}
      eyebrow={isWomen ? "IZEL Women · Sizes XS–XXL" : "IZEL Kids · Ages 2–12 Years"}
      title={isWomen ? "Women's Collection" : "Kids' Collection"}
      subtitle={
        isWomen
          ? "Architectural silhouettes, breathable organic cottons, washed European linens, and everyday monochrome tailoring."
          : "Thoughtfully designed essentials and festive silhouettes crafted in soft, gentle organic fabrics for ages 2 to 12."
      }
      heroImage={isWomen ? "/images/hero-campaign.jpg" : "/images/banner-kids.jpg"}
    />
  );
}
