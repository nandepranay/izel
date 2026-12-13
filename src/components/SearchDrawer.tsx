"use client";

import { useState, useMemo, useEffect, useRef } from "react";
import Link from "next/link";
import { Search, X, ArrowRight } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { PRODUCTS } from "@/data/products";
import { formatINR } from "@/lib/format";

export function SearchDrawer() {
  const { isSearchOpen, closeSearch } = useStore();
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 60);
    } else {
      setQuery("");
    }
  }, [isSearchOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 4);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.audience.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.subcategories.some((s) => s.toLowerCase().includes(q))
    );
  }, [query]);

  if (!isSearchOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex flex-col">
      <div
        onClick={closeSearch}
        className="fixed inset-0 bg-obsidian/50 backdrop-blur-[2px] animate-fade-in"
      />

      <div className="relative z-10 bg-offwhite border-b border-obsidian/10 shadow-2xl animate-fade-in">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-10 py-8">
          <div className="flex items-center gap-4 border-b border-obsidian pb-4">
            <Search className="h-5 w-5 text-obsidian/70 shrink-0" strokeWidth={1.4} />
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search dresses, co-ord sets, kids wear, cashmere..."
              className="w-full bg-transparent text-base sm:text-lg text-obsidian placeholder:text-stone/70 focus:outline-none"
            />
            <button
              type="button"
              onClick={closeSearch}
              aria-label="Close search"
              className="p-1 text-obsidian/70 hover:text-obsidian"
            >
              <X className="h-5 w-5" strokeWidth={1.4} />
            </button>
          </div>

          {/* Quick Suggested Queries */}
          <div className="flex flex-wrap items-center gap-2 mt-4 mb-8">
            <span className="text-[10px] uppercase tracking-[0.2em] text-stone mr-2">
              Trending:
            </span>
            {["Summer Dress", "Co-ord Set", "Kids Ethnic", "Oversized T-Shirt", "Trousers"].map(
              (term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => setQuery(term)}
                  className="text-[11px] px-3 py-1 bg-ivory border border-obsidian/10 text-obsidian hover:border-obsidian transition-colors"
                >
                  {term}
                </button>
              )
            )}
          </div>

          {/* Results */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <p className="text-[10px] uppercase tracking-[0.24em] text-stone">
                {query.trim()
                  ? `${results.length} Result${results.length === 1 ? "" : "s"}`
                  : "Featured Pieces"}
              </p>
              <Link
                href="/collections"
                onClick={closeSearch}
                className="text-[11px] uppercase tracking-[0.18em] text-obsidian hover:text-beige-dark inline-flex items-center gap-1.5"
              >
                Browse All <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.4} />
              </Link>
            </div>

            {results.length === 0 ? (
              <p className="py-10 text-center text-sm text-stone">
                No pieces matched &ldquo;{query}&rdquo;. Try searching for dresses, shirts, or kids.
              </p>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 max-h-[55vh] overflow-y-auto pr-1">
                {results.slice(0, 8).map((product) => (
                  <Link
                    key={product.id}
                    href={`/products/${product.handle}`}
                    onClick={closeSearch}
                    className="group block"
                  >
                    <div className="aspect-[3/4] bg-ivory overflow-hidden mb-3">
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="h-full w-full object-cover object-top transition-transform duration-700 ease-luxury group-hover:scale-105"
                      />
                    </div>
                    <p className="text-[10px] uppercase tracking-[0.18em] text-stone">
                      {product.audience}
                    </p>
                    <h4 className="text-sm text-obsidian group-hover:text-beige-dark transition-colors truncate">
                      {product.name}
                    </h4>
                    <p className="text-xs text-obsidian/80 mt-0.5 tabular-nums">
                      {formatINR(product.priceINR)}
                    </p>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
