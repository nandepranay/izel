"use client";

import { useMemo, useState, useEffect } from "react";
import { SlidersHorizontal, X, ChevronDown } from "lucide-react";
import { Product } from "@/lib/shopify/types";
import { WOMEN_SIZES, KIDS_SIZES } from "@/data/products";
import { WOMEN_CATEGORIES, KIDS_CATEGORIES } from "@/data/categories";
import { ProductCard } from "./ProductCard";

type SortKey = "featured" | "newest" | "bestsellers" | "price-asc" | "price-desc";
type PriceRangeKey = "all" | "under-799" | "800-1499" | "1500-plus";

interface CatalogViewProps {
  products: Product[];
  title: string;
  eyebrow: string;
  subtitle: string;
  audienceFilter?: "all" | "women" | "kids";
  initialCategory?: string;
  initialSort?: SortKey;
  heroImage?: string;
}

export function CatalogView({
  products,
  title,
  eyebrow,
  subtitle,
  audienceFilter = "all",
  initialCategory = "All",
  initialSort = "featured",
  heroImage,
}: CatalogViewProps) {
  const [selectedAudience, setSelectedAudience] = useState<"all" | "women" | "kids">(
    audienceFilter
  );
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [selectedSize, setSelectedSize] = useState<string>("All");
  const [priceRange, setPriceRange] = useState<PriceRangeKey>("all");
  const [sortBy, setSortBy] = useState<SortKey>(initialSort);
  const [filtersOpen, setFiltersOpen] = useState(false);

  useEffect(() => {
    setSelectedCategory(initialCategory);
  }, [initialCategory]);

  useEffect(() => {
    setSortBy(initialSort);
  }, [initialSort]);

  const categoryOptions = useMemo(() => {
    if (selectedAudience === "women") {
      return ["All", ...WOMEN_CATEGORIES.map((c) => c.name)];
    }
    if (selectedAudience === "kids") {
      return ["All", ...KIDS_CATEGORIES.map((c) => c.name)];
    }
    const allNames = Array.from(
      new Set([
        ...WOMEN_CATEGORIES.map((c) => c.name),
        ...KIDS_CATEGORIES.map((c) => c.name),
      ])
    );
    return ["All", ...allNames];
  }, [selectedAudience]);

  const sizeOptions = useMemo(() => {
    if (selectedAudience === "women") return WOMEN_SIZES;
    if (selectedAudience === "kids") return KIDS_SIZES;
    return [...WOMEN_SIZES, ...KIDS_SIZES];
  }, [selectedAudience]);

  const filteredProducts = useMemo(() => {
    let list = [...products];

    if (selectedAudience !== "all") {
      list = list.filter((p) => p.audience === selectedAudience);
    }

    if (selectedCategory !== "All") {
      list = list.filter(
        (p) =>
          p.category === selectedCategory ||
          p.subcategories.includes(selectedCategory)
      );
    }

    if (selectedSize !== "All") {
      list = list.filter((p) => p.sizes.includes(selectedSize));
    }

    if (priceRange === "under-799") {
      list = list.filter((p) => p.priceINR <= 799);
    } else if (priceRange === "800-1499") {
      list = list.filter((p) => p.priceINR >= 800 && p.priceINR <= 1499);
    } else if (priceRange === "1500-plus") {
      list = list.filter((p) => p.priceINR >= 1500);
    }

    if (sortBy === "price-asc") {
      list.sort((a, b) => a.priceINR - b.priceINR);
    } else if (sortBy === "price-desc") {
      list.sort((a, b) => b.priceINR - a.priceINR);
    } else if (sortBy === "newest") {
      list.sort((a, b) => Number(Boolean(b.isNewArrival)) - Number(Boolean(a.isNewArrival)));
    } else if (sortBy === "bestsellers") {
      list.sort((a, b) => Number(Boolean(b.isBestSeller)) - Number(Boolean(a.isBestSeller)));
    }

    return list;
  }, [products, selectedAudience, selectedCategory, selectedSize, priceRange, sortBy]);

  const activeFilterCount =
    (selectedCategory !== "All" ? 1 : 0) +
    (selectedSize !== "All" ? 1 : 0) +
    (priceRange !== "all" ? 1 : 0) +
    (audienceFilter === "all" && selectedAudience !== "all" ? 1 : 0);

  const resetFilters = () => {
    if (audienceFilter === "all") setSelectedAudience("all");
    setSelectedCategory("All");
    setSelectedSize("All");
    setPriceRange("all");
    setSortBy("featured");
  };

  return (
    <div className="bg-offwhite min-h-screen">
      {/* Editorial Collection Header */}
      <section className="relative bg-ivory border-b border-obsidian/8 overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className={heroImage ? "lg:col-span-7" : "lg:col-span-12"}>
            <p className="text-[10px] uppercase tracking-[0.28em] text-beige-dark mb-3">
              {eyebrow}
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-obsidian mb-4">
              {title}
            </h1>
            <p className="text-sm text-stone max-w-xl leading-relaxed">{subtitle}</p>
          </div>

          {heroImage && (
            <div className="lg:col-span-5">
              <div className="aspect-[16/9] lg:aspect-[16/10] bg-beige overflow-hidden">
                <img
                  src={heroImage}
                  alt={title}
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Category Pills & Toolbar */}
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 pt-8 pb-20">
        {/* Category Quick Bar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 border-b border-obsidian/10">
          {categoryOptions.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 text-[11px] uppercase tracking-[0.18em] whitespace-nowrap border transition-all ${
                selectedCategory === cat
                  ? "bg-obsidian text-ivory border-obsidian"
                  : "bg-ivory text-obsidian/80 border-obsidian/10 hover:border-obsidian"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Filter & Sort Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4 py-5 border-b border-obsidian/8">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setFiltersOpen((v) => !v)}
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-obsidian/20 bg-ivory text-[11px] uppercase tracking-[0.2em] text-obsidian hover:border-obsidian transition-colors"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" strokeWidth={1.4} />
              Filters {activeFilterCount > 0 && `(${activeFilterCount})`}
            </button>

            {activeFilterCount > 0 && (
              <button
                type="button"
                onClick={resetFilters}
                className="text-[11px] uppercase tracking-[0.18em] text-stone hover:text-obsidian underline underline-offset-4"
              >
                Clear All
              </button>
            )}

            <span className="text-xs text-stone hidden sm:inline">
              {filteredProducts.length} Piece{filteredProducts.length === 1 ? "" : "s"}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <label
              htmlFor="catalog-sort"
              className="text-[10px] uppercase tracking-[0.2em] text-stone"
            >
              Sort
            </label>
            <div className="relative">
              <select
                id="catalog-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortKey)}
                className="appearance-none bg-ivory border border-obsidian/20 pl-4 pr-9 py-2.5 text-[11px] uppercase tracking-[0.16em] text-obsidian focus:outline-none focus:border-obsidian cursor-pointer"
              >
                <option value="featured">Featured</option>
                <option value="newest">Newest Arrivals</option>
                <option value="bestsellers">Best Sellers</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
              <ChevronDown
                className="h-3.5 w-3.5 text-obsidian/70 pointer-events-none absolute right-3 top-1/2 -translate-y-1/2"
                strokeWidth={1.4}
              />
            </div>
          </div>
        </div>

        {/* Collapsible Filter Panel */}
        {filtersOpen && (
          <div className="py-6 px-6 bg-ivory border-b border-obsidian/10 grid grid-cols-1 md:grid-cols-3 gap-8 animate-fade-in">
            {audienceFilter === "all" && (
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-stone mb-3">
                  Department
                </p>
                <div className="flex flex-wrap gap-2">
                  {(["all", "women", "kids"] as const).map((aud) => (
                    <button
                      key={aud}
                      type="button"
                      onClick={() => {
                        setSelectedAudience(aud);
                        setSelectedSize("All");
                        setSelectedCategory("All");
                      }}
                      className={`px-3.5 py-2 text-[11px] uppercase tracking-[0.18em] border transition-colors ${
                        selectedAudience === aud
                          ? "bg-obsidian text-ivory border-obsidian"
                          : "bg-offwhite text-obsidian border-obsidian/15 hover:border-obsidian"
                      }`}
                    >
                      {aud === "all" ? "All" : aud}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div>
              <p className="text-[10px] uppercase tracking-[0.22em] text-stone mb-3">
                Price Range (₹)
              </p>
              <div className="flex flex-wrap gap-2">
                {[
                  { key: "all", label: "All" },
                  { key: "under-799", label: "Up to ₹799" },
                  { key: "800-1499", label: "₹800 – ₹1,499" },
                  { key: "1500-plus", label: "₹1,500+" },
                ].map((opt) => (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => setPriceRange(opt.key as PriceRangeKey)}
                    className={`px-3.5 py-2 text-[11px] tracking-wider border transition-colors ${
                      priceRange === opt.key
                        ? "bg-obsidian text-ivory border-obsidian"
                        : "bg-offwhite text-obsidian border-obsidian/15 hover:border-obsidian"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className={audienceFilter === "all" ? "" : "md:col-span-2"}>
              <p className="text-[10px] uppercase tracking-[0.22em] text-stone mb-3">
                Size
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedSize("All")}
                  className={`px-3 py-1.5 text-[11px] uppercase tracking-wider border transition-colors ${
                    selectedSize === "All"
                      ? "bg-obsidian text-ivory border-obsidian"
                      : "bg-offwhite text-obsidian border-obsidian/15 hover:border-obsidian"
                  }`}
                >
                  All
                </button>
                {sizeOptions.map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setSelectedSize(sz)}
                    className={`px-3 py-1.5 text-[11px] tracking-wider border transition-colors ${
                      selectedSize === sz
                        ? "bg-obsidian text-ivory border-obsidian"
                        : "bg-offwhite text-obsidian border-obsidian/15 hover:border-obsidian"
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Active Chips */}
        {activeFilterCount > 0 && (
          <div className="flex flex-wrap items-center gap-2 pt-4">
            {selectedCategory !== "All" && (
              <button
                type="button"
                onClick={() => setSelectedCategory("All")}
                className="inline-flex items-center gap-1.5 px-3 py-1 bg-beige/60 text-[11px] text-obsidian"
              >
                Category: {selectedCategory} <X className="h-3 w-3" />
              </button>
            )}
            {selectedSize !== "All" && (
              <button
                type="button"
                onClick={() => setSelectedSize("All")}
                className="inline-flex items-center gap-1.5 px-3 py-1 bg-beige/60 text-[11px] text-obsidian"
              >
                Size: {selectedSize} <X className="h-3 w-3" />
              </button>
            )}
            {priceRange !== "all" && (
              <button
                type="button"
                onClick={() => setPriceRange("all")}
                className="inline-flex items-center gap-1.5 px-3 py-1 bg-beige/60 text-[11px] text-obsidian"
              >
                Price: {priceRange} <X className="h-3 w-3" />
              </button>
            )}
          </div>
        )}

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="py-24 text-center">
            <p className="font-serif text-3xl text-obsidian mb-3">
              No pieces match these filters
            </p>
            <p className="text-sm text-stone mb-6">
              Try adjusting your size, category, or price range to view more of the collection.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="px-7 py-3.5 bg-obsidian text-ivory text-[11px] uppercase tracking-[0.22em]"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-5 gap-y-10 lg:gap-x-7 lg:gap-y-12 pt-8">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
