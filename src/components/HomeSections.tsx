"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { WOMEN_CATEGORIES, KIDS_CATEGORIES } from "@/data/categories";
import { PRODUCTS } from "@/data/products";
import { ProductCard } from "./ProductCard";
import { Reveal } from "./Reveal";

export function CategoryShowcase() {
  const [audience, setAudience] = useState<"women" | "kids">("women");
  const categories = audience === "women" ? WOMEN_CATEGORIES : KIDS_CATEGORIES;

  return (
    <section className="py-20 lg:py-28 bg-offwhite">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 pb-6 border-b border-obsidian/10">
            <div>
              <p className="text-[10px] uppercase tracking-[0.26em] text-beige-dark mb-2.5">
                Curated Wardrobe
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-obsidian tracking-tight">
                Shop by Category
              </h2>
            </div>

            <div className="inline-flex border border-obsidian/15 bg-ivory p-1 self-start md:self-auto">
              <button
                type="button"
                onClick={() => setAudience("women")}
                className={`px-6 py-2.5 text-[11px] uppercase tracking-[0.22em] transition-all duration-300 ${
                  audience === "women"
                    ? "bg-obsidian text-ivory"
                    : "text-obsidian/70 hover:text-obsidian"
                }`}
              >
                Women
              </button>
              <button
                type="button"
                onClick={() => setAudience("kids")}
                className={`px-6 py-2.5 text-[11px] uppercase tracking-[0.22em] transition-all duration-300 ${
                  audience === "kids"
                    ? "bg-obsidian text-ivory"
                    : "text-obsidian/70 hover:text-obsidian"
                }`}
              >
                Kids
              </button>
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-4 lg:gap-5">
          {categories.map((cat, idx) => (
            <Reveal key={cat.id} delayMs={idx * 45}>
              <Link
                href={`/shop/${cat.audience}?category=${encodeURIComponent(cat.slug)}`}
                className="group block"
              >
                <div className="relative aspect-[3/4] bg-ivory overflow-hidden mb-3">
                  <img
                    src={cat.image}
                    alt={`${cat.audience} ${cat.name}`}
                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-luxury group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian/35 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
                </div>
                <div className="flex items-center justify-between gap-1">
                  <h3 className="text-xs uppercase tracking-[0.16em] text-obsidian group-hover:text-beige-dark transition-colors">
                    {cat.name}
                  </h3>
                  <ArrowRight
                    className="h-3 w-3 text-stone opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300"
                    strokeWidth={1.5}
                  />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function NewArrivalsSection() {
  const newArrivals = PRODUCTS.filter((p) => p.isNewArrival).slice(0, 8);

  return (
    <section className="py-20 lg:py-24 bg-ivory border-y border-obsidian/8">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-[10px] uppercase tracking-[0.26em] text-beige-dark mb-2.5">
                Season Debut
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-obsidian">
                New Arrivals
              </h2>
            </div>
            <Link
              href="/new-arrivals"
              className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-obsidian border-b border-obsidian pb-1 hover:text-beige-dark hover:border-beige-dark transition-colors self-start sm:self-auto"
            >
              View All New Arrivals <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.4} />
            </Link>
          </div>
        </Reveal>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-10 lg:gap-x-7 lg:gap-y-12">
          {newArrivals.map((product, idx) => (
            <Reveal key={product.id} delayMs={idx * 40}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function BestSellersSection() {
  const [filter, setFilter] = useState<"all" | "women" | "kids">("all");

  const items = PRODUCTS.filter((p) => {
    if (!p.isBestSeller) return false;
    if (filter === "all") return true;
    return p.audience === filter;
  }).slice(0, 8);

  return (
    <section className="py-20 lg:py-28 bg-offwhite">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-[10px] uppercase tracking-[0.26em] text-beige-dark mb-2.5">
                Client Favorites
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-obsidian">
                Best Sellers
              </h2>
            </div>

            <div className="flex items-center gap-6 border-b border-obsidian/10 pb-2 self-start md:self-auto">
              {(["all", "women", "kids"] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={`text-[11px] uppercase tracking-[0.22em] pb-2 -mb-2.5 border-b transition-colors ${
                    filter === tab
                      ? "border-obsidian text-obsidian font-medium"
                      : "border-transparent text-stone hover:text-obsidian"
                  }`}
                >
                  {tab === "all" ? "All Trending" : tab}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-10 lg:gap-x-7 lg:gap-y-12">
          {items.map((product, idx) => (
            <Reveal key={product.id} delayMs={idx * 40}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <section className="py-24 lg:py-32 bg-ivory border-t border-obsidian/8">
      <div className="max-w-2xl mx-auto px-6 text-center">
        <Reveal>
          <p className="text-[10px] uppercase tracking-[0.28em] text-beige-dark mb-3">
            The Private List
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl font-normal text-obsidian tracking-wide mb-4">
            BE THE FIRST TO KNOW.
          </h2>
          <p className="text-sm text-stone leading-relaxed mb-10 max-w-md mx-auto">
            Receive early access to seasonal lookbooks, limited capsule releases, and
            private invitations from the IZEL Atelier.
          </p>

          {subscribed ? (
            <div className="inline-flex items-center gap-3 px-6 py-4 bg-offwhite border border-beige-warm/40 text-xs uppercase tracking-[0.2em] text-obsidian animate-fade-in">
              <Check className="h-4 w-4 text-beige-dark" strokeWidth={1.6} />
              Welcome to IZEL. You are on the private list.
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                aria-label="Email address for IZEL newsletter"
                className="flex-1 px-5 py-4 bg-offwhite border border-obsidian/20 text-sm text-obsidian placeholder:text-stone/70 focus:outline-none focus:border-obsidian transition-colors"
              />
              <button
                type="submit"
                className="px-8 py-4 bg-obsidian text-ivory text-[11px] uppercase tracking-[0.24em] hover:bg-charcoal transition-colors shrink-0"
              >
                Subscribe
              </button>
            </form>
          )}

          <p className="text-[11px] text-stone/80 mt-5">
            By subscribing, you agree to our{" "}
            <Link href="/policies/privacy" className="underline underline-offset-4 hover:text-obsidian">
              Privacy Policy
            </Link>
            . Unsubscribe at any time.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
