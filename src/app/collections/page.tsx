import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { CatalogView } from "@/components/CatalogView";

const CAPSULES = [
  {
    title: "Monochrome Capsule",
    subtitle: "Crisp ivory, obsidian tailoring & clean architectural lines.",
    image: "/images/hero-campaign.jpg",
    href: "/shop/women?category=Jeans+%26+Trousers",
  },
  {
    title: "Resort & Linen Edit",
    subtitle: "Sunlit dresses, breathable co-ord sets & warm sand tones.",
    image: "/images/women-coord-set.jpg",
    href: "/shop/women?category=Co-ord+Sets",
  },
  {
    title: "Little Minimalists",
    subtitle: "Organic cotton essentials & festive silk-cotton for ages 2–12.",
    image: "/images/banner-kids.jpg",
    href: "/shop/kids",
  },
];

export default function CollectionsPage() {
  return (
    <div>
      {/* Capsule Highlights */}
      <section className="bg-ivory border-b border-obsidian/8 py-16 lg:py-20">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="max-w-2xl mb-12">
            <p className="text-[10px] uppercase tracking-[0.28em] text-beige-dark mb-3">
              IZEL Lookbook &amp; Capsules
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-obsidian mb-4">
              Seasonal Collections
            </h1>
            <p className="text-sm text-stone leading-relaxed">
              Explore our signature capsules or browse the complete IZEL wardrobe below.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CAPSULES.map((cap) => (
              <Link
                key={cap.title}
                href={cap.href}
                className="group block bg-offwhite border border-obsidian/8 overflow-hidden"
              >
                <div className="aspect-[4/3] overflow-hidden bg-ivory">
                  <img
                    src={cap.image}
                    alt={cap.title}
                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-luxury group-hover:scale-105"
                  />
                </div>
                <div className="p-6 flex items-end justify-between gap-4">
                  <div>
                    <h2 className="font-serif text-2xl text-obsidian mb-1">
                      {cap.title}
                    </h2>
                    <p className="text-xs text-stone leading-relaxed">{cap.subtitle}</p>
                  </div>
                  <ArrowRight
                    className="h-4 w-4 text-obsidian shrink-0 transition-transform duration-300 group-hover:translate-x-1"
                    strokeWidth={1.4}
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CatalogView
        products={PRODUCTS}
        audienceFilter="all"
        eyebrow="Complete Catalogue"
        title="All IZEL Pieces"
        subtitle="Filter across Women's and Kids' lines by category, size, and price."
      />
    </div>
  );
}
