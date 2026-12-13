"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Heart,
  Minus,
  Plus,
  Ruler,
  Truck,
  RefreshCw,
  ChevronDown,
  X,
  Check,
  ShieldCheck,
} from "lucide-react";
import { Product } from "@/lib/shopify/types";
import { useStore } from "@/context/StoreContext";
import { formatINR } from "@/lib/format";
import { ProductCard } from "./ProductCard";

interface ProductDetailClientProps {
  product: Product;
  relatedProducts: Product[];
}

export function ProductDetailClient({
  product,
  relatedProducts,
}: ProductDetailClientProps) {
  const router = useRouter();
  const { addToCart, toggleWishlist, isWishlisted } = useStore();

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string>(product.sizes[1] ?? product.sizes[0]);
  const [quantity, setQuantity] = useState(1);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<string>("description");
  const [addedFeedback, setAddedFeedback] = useState(false);

  const wishlisted = isWishlisted(product.id);
  const selectedColor = product.colors[selectedColorIdx] ?? product.colors[0];

  const handleAddToCart = () => {
    addToCart(product, selectedSize, selectedColor, quantity);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1800);
  };

  const handleBuyNow = () => {
    addToCart(product, selectedSize, selectedColor, quantity);
    router.push("/checkout");
  };

  return (
    <div className="bg-offwhite">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 py-8 lg:py-12">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-stone mb-8">
          <Link href="/" className="hover:text-obsidian transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link
            href={`/shop/${product.audience}`}
            className="hover:text-obsidian transition-colors"
          >
            {product.audience}
          </Link>
          <span>/</span>
          <Link
            href={`/shop/${product.audience}?category=${encodeURIComponent(product.category)}`}
            className="hover:text-obsidian transition-colors"
          >
            {product.category}
          </Link>
          <span>/</span>
          <span className="text-obsidian truncate">{product.name}</span>
        </nav>

        {/* Main PDP Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          {/* Gallery */}
          <div className="lg:col-span-7 flex flex-col-reverse sm:flex-row gap-4">
            {/* Thumbnails */}
            <div className="flex sm:flex-col gap-3 sm:w-20 shrink-0 overflow-x-auto sm:overflow-visible">
              {product.images.map((img, idx) => (
                <button
                  key={`${img}-${idx}`}
                  type="button"
                  onClick={() => setActiveImageIdx(idx)}
                  className={`relative aspect-[3/4] w-16 sm:w-full shrink-0 bg-ivory overflow-hidden border transition-all ${
                    activeImageIdx === idx
                      ? "border-obsidian opacity-100"
                      : "border-transparent opacity-60 hover:opacity-100"
                  }`}
                >
                  <img
                    src={img}
                    alt={`${product.name} view ${idx + 1}`}
                    className="h-full w-full object-cover object-top"
                  />
                </button>
              ))}
            </div>

            {/* Primary Image */}
            <div className="flex-1 relative aspect-[3/4] bg-ivory overflow-hidden group">
              <img
                src={product.images[activeImageIdx] ?? product.images[0]}
                alt={product.name}
                className="h-full w-full object-cover object-top transition-transform duration-700 ease-luxury group-hover:scale-105"
              />
              {product.badge && (
                <span className="absolute top-4 left-4 px-3 py-1 bg-offwhite/90 text-[10px] uppercase tracking-[0.22em] text-obsidian border border-obsidian/10">
                  {product.badge}
                </span>
              )}
            </div>
          </div>

          {/* Product Configuration & Details */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 self-start space-y-7">
            <div className="border-b border-obsidian/10 pb-6">
              <p className="text-[10px] uppercase tracking-[0.26em] text-beige-dark mb-2">
                IZEL {product.audience} · {product.category}
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl font-normal text-obsidian mb-3">
                {product.name}
              </h1>
              <div className="flex items-baseline gap-3">
                <span className="text-xl font-medium text-obsidian tabular-nums">
                  {formatINR(product.priceINR)}
                </span>
                <span className="text-[11px] text-stone">
                  Inclusive of all taxes
                </span>
              </div>
            </div>

            {/* Color Selection */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] uppercase tracking-[0.2em] text-stone">
                  Color:{" "}
                  <strong className="text-obsidian font-medium">
                    {selectedColor.name}
                  </strong>
                </span>
              </div>
              <div className="flex items-center gap-3">
                {product.colors.map((color, idx) => (
                  <button
                    key={color.name}
                    type="button"
                    onClick={() => setSelectedColorIdx(idx)}
                    aria-label={`Color ${color.name}`}
                    className={`h-8 w-8 rounded-full border transition-all ${
                      selectedColorIdx === idx
                        ? "ring-2 ring-obsidian ring-offset-2 ring-offset-offwhite border-obsidian/30"
                        : "border-obsidian/20 hover:scale-105"
                    }`}
                    style={{ backgroundColor: color.hex }}
                  />
                ))}
              </div>
            </div>

            {/* Size Selection */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] uppercase tracking-[0.2em] text-stone">
                  Select Size:{" "}
                  <strong className="text-obsidian font-medium">{selectedSize}</strong>
                </span>
                <button
                  type="button"
                  onClick={() => setSizeGuideOpen(true)}
                  className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-obsidian hover:text-beige-dark underline underline-offset-4 transition-colors"
                >
                  <Ruler className="h-3.5 w-3.5" strokeWidth={1.4} />
                  Size Guide
                </button>
              </div>

              <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`py-2.5 text-xs tracking-wider border transition-all ${
                      selectedSize === size
                        ? "bg-obsidian text-ivory border-obsidian"
                        : "bg-ivory text-obsidian border-obsidian/15 hover:border-obsidian"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
              <p className="text-[11px] text-stone mt-2.5">{product.fitNote}</p>
            </div>

            {/* Quantity & Actions */}
            <div className="space-y-3 pt-1">
              <div className="flex gap-3">
                {/* Quantity */}
                <div className="inline-flex items-center border border-obsidian/20 bg-ivory">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="px-3.5 py-3.5 text-obsidian hover:bg-beige/50 transition-colors"
                  >
                    <Minus className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </button>
                  <span className="px-4 text-xs tabular-nums font-medium">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                    aria-label="Increase quantity"
                    className="px-3.5 py-3.5 text-obsidian hover:bg-beige/50 transition-colors"
                  >
                    <Plus className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </button>
                </div>

                {/* Add to Cart */}
                <button
                  type="button"
                  onClick={handleAddToCart}
                  className="flex-1 py-4 px-6 bg-obsidian text-ivory text-[11px] uppercase tracking-[0.24em] hover:bg-charcoal transition-colors flex items-center justify-center gap-2"
                >
                  {addedFeedback ? (
                    <>
                      <Check className="h-4 w-4 text-beige-warm" strokeWidth={1.6} /> Added to Bag
                    </>
                  ) : (
                    "Add to Cart"
                  )}
                </button>

                {/* Wishlist */}
                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id, product.name)}
                  aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
                  className={`px-4 border transition-colors flex items-center justify-center ${
                    wishlisted
                      ? "bg-obsidian text-ivory border-obsidian"
                      : "bg-ivory text-obsidian border-obsidian/20 hover:border-obsidian"
                  }`}
                >
                  <Heart
                    className={`h-4 w-4 ${wishlisted ? "fill-current" : ""}`}
                    strokeWidth={1.4}
                  />
                </button>
              </div>

              <button
                type="button"
                onClick={handleBuyNow}
                className="w-full py-4 px-6 border border-obsidian text-obsidian text-[11px] uppercase tracking-[0.24em] hover:bg-ivory transition-colors"
              >
                Buy Now
              </button>
            </div>

            {/* Service Highlights */}
            <div className="grid grid-cols-3 gap-3 py-5 border-y border-obsidian/10 text-center">
              <div className="space-y-1">
                <Truck className="h-4 w-4 mx-auto text-obsidian/80" strokeWidth={1.35} />
                <p className="text-[10px] uppercase tracking-[0.14em] text-obsidian">
                  Free Shipping
                </p>
                <p className="text-[10px] text-stone">Over ₹1,999</p>
              </div>
              <div className="space-y-1">
                <RefreshCw className="h-4 w-4 mx-auto text-obsidian/80" strokeWidth={1.35} />
                <p className="text-[10px] uppercase tracking-[0.14em] text-obsidian">
                  14-Day Exchange
                </p>
                <p className="text-[10px] text-stone">Easy doorstep pickup</p>
              </div>
              <div className="space-y-1">
                <ShieldCheck className="h-4 w-4 mx-auto text-obsidian/80" strokeWidth={1.35} />
                <p className="text-[10px] uppercase tracking-[0.14em] text-obsidian">
                  Natural Textiles
                </p>
                <p className="text-[10px] text-stone">Quality inspected</p>
              </div>
            </div>

            {/* Accordion Information */}
            <div className="divide-y divide-obsidian/10 border-b border-obsidian/10">
              {[
                {
                  key: "description",
                  title: "Product Description",
                  content: <p className="text-xs text-stone leading-relaxed">{product.description}</p>,
                },
                {
                  key: "fabric",
                  title: "Fabric & Care",
                  content: (
                    <div className="space-y-2 text-xs text-stone leading-relaxed">
                      <p className="text-obsidian font-medium">{product.fabricInfo}</p>
                      <ul className="list-disc pl-4 space-y-1">
                        {product.careInstructions.map((c) => (
                          <li key={c}>{c}</li>
                        ))}
                      </ul>
                    </div>
                  ),
                },
                {
                  key: "delivery",
                  title: "Delivery Information",
                  content: <p className="text-xs text-stone leading-relaxed">{product.deliveryInfo}</p>,
                },
                {
                  key: "returns",
                  title: "Return & Exchange",
                  content: <p className="text-xs text-stone leading-relaxed">{product.returnInfo}</p>,
                },
              ].map((item) => {
                const isOpen = openAccordion === item.key;
                return (
                  <div key={item.key} className="py-4">
                    <button
                      type="button"
                      onClick={() => setOpenAccordion(isOpen ? "" : item.key)}
                      className="w-full flex items-center justify-between text-left text-xs uppercase tracking-[0.2em] text-obsidian"
                    >
                      <span>{item.title}</span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        strokeWidth={1.4}
                      />
                    </button>
                    {isOpen && <div className="pt-3 animate-fade-in">{item.content}</div>}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="mt-24 pt-16 border-t border-obsidian/10">
            <div className="flex items-end justify-between mb-10">
              <div>
                <p className="text-[10px] uppercase tracking-[0.26em] text-beige-dark mb-2">
                  Complete the Look
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-normal text-obsidian">
                  You May Also Like
                </h2>
              </div>
              <Link
                href={`/shop/${product.audience}`}
                className="text-[11px] uppercase tracking-[0.2em] text-obsidian border-b border-obsidian pb-1 hover:text-beige-dark hover:border-beige-dark transition-colors"
              >
                Shop All {product.audience}
              </Link>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-10 lg:gap-x-7">
              {relatedProducts.map((rel) => (
                <ProductCard key={rel.id} product={rel} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Size Guide Modal */}
      {sizeGuideOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={() => setSizeGuideOpen(false)}
            className="fixed inset-0 bg-obsidian/50 backdrop-blur-[2px] animate-fade-in"
          />
          <div className="relative z-10 w-full max-w-xl bg-offwhite border border-obsidian/15 p-8 shadow-2xl animate-fade-in-up max-h-[85vh] overflow-y-auto">
            <button
              type="button"
              onClick={() => setSizeGuideOpen(false)}
              aria-label="Close size guide"
              className="absolute top-5 right-5 p-1 text-obsidian/70 hover:text-obsidian"
            >
              <X className="h-5 w-5" strokeWidth={1.4} />
            </button>

            <p className="text-[10px] uppercase tracking-[0.26em] text-beige-dark mb-2">
              IZEL Atelier Sizing
            </p>
            <h3 className="font-serif text-3xl text-obsidian mb-2">
              {product.audience === "women" ? "Women's Size Guide" : "Kids' Age-Based Size Guide"}
            </h3>
            <p className="text-xs text-stone mb-6">
              All garment measurements are listed in inches for accurate fit selection.
            </p>

            {product.audience === "women" ? (
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-obsidian/20 text-[10px] uppercase tracking-[0.18em] text-stone">
                    <th className="py-3">Size</th>
                    <th className="py-3">Bust (in)</th>
                    <th className="py-3">Waist (in)</th>
                    <th className="py-3">Hip (in)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-obsidian/10">
                  {[
                    ["XS", "32", "25", "35"],
                    ["S", "34", "27", "37"],
                    ["M", "36", "29", "39"],
                    ["L", "38", "31", "41"],
                    ["XL", "40", "33", "43"],
                    ["XXL", "42", "35", "45"],
                  ].map((row) => (
                    <tr key={row[0]}>
                      <td className="py-3 font-medium text-obsidian">{row[0]}</td>
                      <td className="py-3 text-stone">{row[1]}</td>
                      <td className="py-3 text-stone">{row[2]}</td>
                      <td className="py-3 text-stone">{row[3]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-obsidian/20 text-[10px] uppercase tracking-[0.18em] text-stone">
                    <th className="py-3">Age</th>
                    <th className="py-3">Height (cm)</th>
                    <th className="py-3">Chest (in)</th>
                    <th className="py-3">Waist (in)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-obsidian/10">
                  {[
                    ["2–3Y", "92–98", "21", "20"],
                    ["3–4Y", "98–104", "22", "20.5"],
                    ["4–5Y", "104–110", "23", "21"],
                    ["5–6Y", "110–116", "24", "21.5"],
                    ["7–8Y", "122–128", "25.5", "22.5"],
                    ["9–10Y", "134–140", "27", "23.5"],
                    ["11–12Y", "146–152", "29", "25"],
                  ].map((row) => (
                    <tr key={row[0]}>
                      <td className="py-3 font-medium text-obsidian">{row[0]}</td>
                      <td className="py-3 text-stone">{row[1]}</td>
                      <td className="py-3 text-stone">{row[2]}</td>
                      <td className="py-3 text-stone">{row[3]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
