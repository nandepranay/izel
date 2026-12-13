"use client";

import { useState } from "react";
import Link from "next/link";
import { Heart, Plus } from "lucide-react";
import { Product } from "@/lib/shopify/types";
import { useStore } from "@/context/StoreContext";
import { formatINR } from "@/lib/format";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [quickSizesOpen, setQuickSizesOpen] = useState(false);

  const wishlisted = isWishlisted(product.id);
  const primaryImage = product.images[0];
  const secondaryImage = product.images[1] ?? product.images[0];
  const activeColor = product.colors[selectedColorIdx] ?? product.colors[0];

  const handleQuickAdd = (size: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, size, activeColor, 1);
    setQuickSizesOpen(false);
  };

  return (
    <article className="group flex flex-col">
      {/* Image Frame */}
      <div className="relative aspect-[3/4] bg-ivory overflow-hidden mb-3.5">
        <Link href={`/products/${product.handle}`} className="block h-full w-full">
          <img
            src={primaryImage}
            alt={product.name}
            className="h-full w-full object-cover object-top transition-all duration-700 ease-luxury group-hover:scale-[1.03]"
          />
          {secondaryImage !== primaryImage && (
            <img
              src={secondaryImage}
              alt={`${product.name} alternate view`}
              className="absolute inset-0 h-full w-full object-cover object-top opacity-0 group-hover:opacity-100 transition-opacity duration-700 ease-luxury"
            />
          )}
        </Link>

        {/* Minimal Badge */}
        {product.badge && (
          <span className="absolute top-3 left-3 px-2.5 py-1 bg-offwhite/90 backdrop-blur-xs text-[9px] uppercase tracking-[0.22em] text-obsidian border border-obsidian/8">
            {product.badge}
          </span>
        )}

        {/* Wishlist Toggle */}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleWishlist(product.id, product.name);
          }}
          aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          className={`absolute top-3 right-3 h-8 w-8 rounded-full flex items-center justify-center transition-all duration-300 ${
            wishlisted
              ? "bg-obsidian text-ivory"
              : "bg-offwhite/85 text-obsidian/80 hover:bg-offwhite hover:text-obsidian"
          }`}
        >
          <Heart
            className={`h-3.5 w-3.5 ${wishlisted ? "fill-current" : ""}`}
            strokeWidth={1.5}
          />
        </button>

        {/* Quick Add Size Bar (Desktop Hover / Mobile Toggle) */}
        <div
          className={`absolute inset-x-3 bottom-3 transition-all duration-300 ease-luxury ${
            quickSizesOpen
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0"
          }`}
        >
          <div className="bg-offwhite/95 backdrop-blur-md border border-obsidian/10 p-2.5 shadow-lg">
            <p className="text-[9px] uppercase tracking-[0.22em] text-stone text-center mb-2">
              Quick Add Size
            </p>
            <div className="flex flex-wrap items-center justify-center gap-1">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={(e) => handleQuickAdd(size, e)}
                  className="px-2 py-1 text-[10px] tracking-wider text-obsidian hover:bg-obsidian hover:text-ivory border border-obsidian/15 transition-colors"
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile Quick Add Trigger */}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setQuickSizesOpen((v) => !v);
          }}
          aria-label={`Quick add ${product.name}`}
          className="lg:hidden absolute bottom-3 right-3 h-8 w-8 bg-offwhite/90 text-obsidian border border-obsidian/15 flex items-center justify-center"
        >
          <Plus className="h-3.5 w-3.5" strokeWidth={1.5} />
        </button>
      </div>

      {/* Product Metadata */}
      <div className="space-y-1.5 px-0.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[10px] uppercase tracking-[0.18em] text-stone">
            {product.category}
          </span>

          {/* Color Swatches */}
          <div className="flex items-center gap-1.5">
            {product.colors.map((color, idx) => (
              <button
                key={color.name}
                type="button"
                onClick={() => setSelectedColorIdx(idx)}
                title={color.name}
                aria-label={`Select color ${color.name}`}
                className={`h-2.5 w-2.5 rounded-full border transition-all ${
                  selectedColorIdx === idx
                    ? "ring-1 ring-obsidian ring-offset-2 ring-offset-offwhite border-obsidian/30"
                    : "border-obsidian/20 opacity-80 hover:opacity-100"
                }`}
                style={{ backgroundColor: color.hex }}
              />
            ))}
          </div>
        </div>

        <Link
          href={`/products/${product.handle}`}
          className="block text-sm font-normal text-obsidian hover:text-beige-dark transition-colors leading-snug"
        >
          {product.name}
        </Link>

        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-obsidian tabular-nums">
            {formatINR(product.priceINR)}
          </span>
          {product.compareAtPriceINR && (
            <span className="text-[11px] text-stone line-through tabular-nums">
              {formatINR(product.compareAtPriceINR)}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
