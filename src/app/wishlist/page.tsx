"use client";

import Link from "next/link";
import { Heart, ArrowRight } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";

export default function WishlistPage() {
  const { wishlist } = useStore();
  const savedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <div className="bg-offwhite min-h-[75vh] py-16 lg:py-24">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
        <div className="border-b border-obsidian/10 pb-8 mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-[10px] uppercase tracking-[0.26em] text-beige-dark mb-2">
              Saved Selection
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-normal text-obsidian">
              Your Wishlist ({savedProducts.length})
            </h1>
          </div>
          <Link
            href="/collections"
            className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-obsidian border-b border-obsidian pb-1 hover:text-beige-dark hover:border-beige-dark transition-colors self-start sm:self-auto"
          >
            Continue Exploring <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.4} />
          </Link>
        </div>

        {savedProducts.length === 0 ? (
          <div className="py-20 text-center max-w-md mx-auto">
            <div className="h-14 w-14 rounded-full bg-ivory border border-obsidian/10 flex items-center justify-center mx-auto mb-5">
              <Heart className="h-5 w-5 text-stone" strokeWidth={1.3} />
            </div>
            <h2 className="font-serif text-3xl text-obsidian mb-3">
              Your wishlist is currently empty
            </h2>
            <p className="text-sm text-stone leading-relaxed mb-8">
              Tap the heart icon on any piece across our Women&apos;s and Kids&apos; collections
              to curate your personal edit.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href="/shop/women"
                className="px-7 py-3.5 bg-obsidian text-ivory text-[11px] uppercase tracking-[0.22em]"
              >
                Shop Women
              </Link>
              <Link
                href="/shop/kids"
                className="px-7 py-3.5 border border-obsidian text-obsidian text-[11px] uppercase tracking-[0.22em]"
              >
                Shop Kids
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-5 gap-y-10 lg:gap-x-7">
            {savedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
