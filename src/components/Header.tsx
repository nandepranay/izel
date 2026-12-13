"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Search, User, Heart, ShoppingBag, Menu, X, ChevronRight, ArrowRight } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { BrandLogo } from "./BrandLogo";

type MegaMenuKey = "women" | "kids" | null;

const MEGA_MENUS = {
  women: {
    title: "Women's Collection",
    subtitle: "Architectural tailoring, fluid linens & refined everyday essentials",
    categories: [
      { label: "Dresses", href: "/shop/women?category=Dresses" },
      { label: "Tops & Shirts", href: "/shop/women?category=Tops+%26+Shirts" },
      { label: "T-Shirts", href: "/shop/women?category=T-Shirts" },
      { label: "Jeans & Trousers", href: "/shop/women?category=Jeans+%26+Trousers" },
      { label: "Co-ord Sets", href: "/shop/women?category=Co-ord+Sets" },
      { label: "Ethnic Wear", href: "/shop/women?category=Ethnic+Wear" },
      { label: "Winter Wear", href: "/shop/women?category=Winter+Wear" },
    ],
    edits: [
      { label: "New Arrivals", href: "/new-arrivals?audience=women" },
      { label: "Best Sellers", href: "/shop/women?sort=bestsellers" },
      { label: "Monochrome Capsule", href: "/collections" },
      { label: "Shop All Women", href: "/shop/women" },
    ],
    image: "/images/banner-women.jpg",
    imageCaption: "Autumn / Resort Edit",
    imageHref: "/shop/women",
  },
  kids: {
    title: "Kids' Collection",
    subtitle: "Soft organic cottons & thoughtfully tailored pieces for ages 2–12",
    categories: [
      { label: "Boys Clothing", href: "/shop/kids?category=Boys+Clothing" },
      { label: "Girls Clothing", href: "/shop/kids?category=Girls+Clothing" },
      { label: "Kids T-Shirts", href: "/shop/kids?category=Kids+T-Shirts" },
      { label: "Dresses", href: "/shop/kids?category=Dresses" },
      { label: "Jeans & Bottomwear", href: "/shop/kids?category=Jeans+%26+Bottomwear" },
      { label: "Kids Sets", href: "/shop/kids?category=Kids+Sets" },
      { label: "Ethnic Wear", href: "/shop/kids?category=Ethnic+Wear" },
    ],
    edits: [
      { label: "New Arrivals", href: "/new-arrivals?audience=kids" },
      { label: "Best Sellers", href: "/shop/kids?sort=bestsellers" },
      { label: "Festive & Occasion", href: "/shop/kids?category=Ethnic+Wear" },
      { label: "Shop All Kids", href: "/shop/kids" },
    ],
    image: "/images/banner-kids.jpg",
    imageCaption: "Little Minimalists",
    imageHref: "/shop/kids",
  },
};

export function Header() {
  const { cartCount, wishlist, openCart, openSearch, openAccount } = useStore();
  const [activeMega, setActiveMega] = useState<MegaMenuKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<"women" | "kids" | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Subtle Top Editorial Announcement */}
      <div className="bg-obsidian text-ivory text-[10px] sm:text-[11px] tracking-[0.22em] uppercase py-2 px-4 text-center">
        Complimentary Pan-India Shipping Over ₹1,999 &nbsp;·&nbsp; New Season Capsule Now Live
      </div>

      <header
        onMouseLeave={() => setActiveMega(null)}
        className={`sticky top-0 z-40 transition-all duration-300 border-b ${
          scrolled
            ? "bg-offwhite/95 backdrop-blur-md border-obsidian/10 shadow-[0_4px_24px_rgba(17,17,17,0.04)]"
            : "bg-ivory/95 backdrop-blur-sm border-obsidian/8"
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-3 items-center h-16 lg:h-20">
            {/* Left Navigation (Desktop) / Hamburger (Mobile) */}
            <div className="flex items-center">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open menu"
                className="lg:hidden p-2 -ml-2 text-obsidian hover:text-beige-dark transition-colors"
              >
                <Menu className="h-5 w-5" strokeWidth={1.4} />
              </button>

              <nav aria-label="Primary" className="hidden lg:flex items-center gap-7 xl:gap-9">
                <div
                  onMouseEnter={() => setActiveMega("women")}
                  className="py-6"
                >
                  <Link
                    href="/shop/women"
                    onClick={() => setActiveMega(null)}
                    className={`text-[11px] uppercase tracking-[0.2em] transition-colors relative pb-1 ${
                      activeMega === "women"
                        ? "text-obsidian font-medium after:w-full"
                        : "text-obsidian/80 hover:text-obsidian after:w-0"
                    } after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-[1px] after:bg-obsidian after:transition-all after:duration-300`}
                  >
                    WOMEN
                  </Link>
                </div>

                <div
                  onMouseEnter={() => setActiveMega("kids")}
                  className="py-6"
                >
                  <Link
                    href="/shop/kids"
                    onClick={() => setActiveMega(null)}
                    className={`text-[11px] uppercase tracking-[0.2em] transition-colors relative pb-1 ${
                      activeMega === "kids"
                        ? "text-obsidian font-medium after:w-full"
                        : "text-obsidian/80 hover:text-obsidian after:w-0"
                    } after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-[1px] after:bg-obsidian after:transition-all after:duration-300`}
                  >
                    KIDS
                  </Link>
                </div>

                <Link
                  href="/new-arrivals"
                  onMouseEnter={() => setActiveMega(null)}
                  className="text-[11px] uppercase tracking-[0.2em] text-obsidian/80 hover:text-obsidian transition-colors py-2"
                >
                  NEW ARRIVALS
                </Link>

                <Link
                  href="/collections"
                  onMouseEnter={() => setActiveMega(null)}
                  className="text-[11px] uppercase tracking-[0.2em] text-obsidian/80 hover:text-obsidian transition-colors py-2"
                >
                  COLLECTIONS
                </Link>
              </nav>
            </div>

            {/* Center Brand Logo */}
            <div className="flex justify-center">
              <BrandLogo size="md" variant="light-bg" showWordmark />
            </div>

            {/* Right Utility Icons */}
            <div className="flex items-center justify-end gap-3 sm:gap-5">
              <button
                type="button"
                onClick={openSearch}
                aria-label="Search products"
                className="p-1.5 text-obsidian/85 hover:text-obsidian transition-colors"
              >
                <Search className="h-[18px] w-[18px]" strokeWidth={1.35} />
              </button>

              <button
                type="button"
                onClick={openAccount}
                aria-label="Account"
                className="hidden sm:inline-flex p-1.5 text-obsidian/85 hover:text-obsidian transition-colors"
              >
                <User className="h-[18px] w-[18px]" strokeWidth={1.35} />
              </button>

              <Link
                href="/wishlist"
                aria-label="Wishlist"
                className="relative p-1.5 text-obsidian/85 hover:text-obsidian transition-colors"
              >
                <Heart className="h-[18px] w-[18px]" strokeWidth={1.35} />
                {wishlist.length > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 h-4 min-w-[16px] px-1 rounded-full bg-beige-warm text-ivory text-[9px] font-medium flex items-center justify-center">
                    {wishlist.length}
                  </span>
                )}
              </Link>

              <button
                type="button"
                onClick={openCart}
                aria-label="Shopping bag"
                className="relative p-1.5 text-obsidian/85 hover:text-obsidian transition-colors"
              >
                <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.35} />
                {cartCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 h-4 min-w-[16px] px-1 rounded-full bg-obsidian text-ivory text-[9px] font-medium flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Desktop Mega Menu */}
        {activeMega && (
          <div
            onMouseEnter={() => setActiveMega(activeMega)}
            onMouseLeave={() => setActiveMega(null)}
            className="hidden lg:block absolute left-0 right-0 top-full bg-offwhite border-b border-obsidian/10 shadow-[0_20px_50px_rgba(17,17,17,0.08)] animate-fade-in"
          >
            <div className="max-w-[1440px] mx-auto px-12 py-10 grid grid-cols-12 gap-10">
              <div className="col-span-4 border-r border-obsidian/8 pr-8">
                <p className="text-[10px] uppercase tracking-[0.24em] text-beige-dark mb-2">
                  IZEL Atelier
                </p>
                <h3 className="font-serif text-3xl font-normal text-obsidian mb-3">
                  {MEGA_MENUS[activeMega].title}
                </h3>
                <p className="text-xs text-stone leading-relaxed mb-6 max-w-xs">
                  {MEGA_MENUS[activeMega].subtitle}
                </p>
                <Link
                  href={MEGA_MENUS[activeMega].imageHref}
                  onClick={() => setActiveMega(null)}
                  className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-obsidian border-b border-obsidian pb-1 hover:text-beige-dark hover:border-beige-dark transition-colors"
                >
                  Explore Full Line <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.4} />
                </Link>
              </div>

              <div className="col-span-3">
                <p className="text-[10px] uppercase tracking-[0.24em] text-stone mb-4">
                  Shop by Category
                </p>
                <ul className="space-y-2.5">
                  {MEGA_MENUS[activeMega].categories.map((cat) => (
                    <li key={cat.label}>
                      <Link
                        href={cat.href}
                        onClick={() => setActiveMega(null)}
                        className="text-sm text-obsidian/80 hover:text-obsidian hover:translate-x-1 inline-block transition-all duration-200"
                      >
                        {cat.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="col-span-2">
                <p className="text-[10px] uppercase tracking-[0.24em] text-stone mb-4">
                  Curated Edits
                </p>
                <ul className="space-y-2.5">
                  {MEGA_MENUS[activeMega].edits.map((edit) => (
                    <li key={edit.label}>
                      <Link
                        href={edit.href}
                        onClick={() => setActiveMega(null)}
                        className="text-sm text-obsidian/80 hover:text-obsidian hover:translate-x-1 inline-block transition-all duration-200"
                      >
                        {edit.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="col-span-3">
                <Link
                  href={MEGA_MENUS[activeMega].imageHref}
                  onClick={() => setActiveMega(null)}
                  className="group block relative aspect-[4/3] overflow-hidden bg-ivory"
                >
                  <img
                    src={MEGA_MENUS[activeMega].image}
                    alt={MEGA_MENUS[activeMega].imageCaption}
                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-luxury group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian/55 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-ivory">
                    <span className="text-[10px] uppercase tracking-[0.22em]">
                      {MEGA_MENUS[activeMega].imageCaption}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </div>
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 bg-obsidian/45 backdrop-blur-xs animate-fade-in"
          />
          <div className="relative z-10 w-full max-w-sm bg-offwhite h-full flex flex-col justify-between overflow-y-auto shadow-2xl">
            <div>
              <div className="flex items-center justify-between px-6 py-5 border-b border-obsidian/10">
                <BrandLogo size="sm" variant="light-bg" showWordmark />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                  className="p-2 -mr-2 text-obsidian"
                >
                  <X className="h-5 w-5" strokeWidth={1.4} />
                </button>
              </div>

              <div className="px-6 py-6 space-y-1">
                {/* Women Expandable */}
                <div className="border-b border-obsidian/8 py-3">
                  <button
                    type="button"
                    onClick={() =>
                      setMobileSection(mobileSection === "women" ? null : "women")
                    }
                    className="w-full flex items-center justify-between text-xs uppercase tracking-[0.22em] text-obsidian py-1"
                  >
                    <span>WOMEN</span>
                    <ChevronRight
                      className={`h-4 w-4 transition-transform duration-200 ${
                        mobileSection === "women" ? "rotate-90" : ""
                      }`}
                      strokeWidth={1.4}
                    />
                  </button>
                  {mobileSection === "women" && (
                    <div className="mt-3 pl-3 space-y-2.5 pb-2">
                      <Link
                        href="/shop/women"
                        onClick={() => setMobileOpen(false)}
                        className="block text-xs font-medium uppercase tracking-[0.16em] text-beige-dark"
                      >
                        Shop All Women
                      </Link>
                      {MEGA_MENUS.women.categories.map((cat) => (
                        <Link
                          key={cat.label}
                          href={cat.href}
                          onClick={() => setMobileOpen(false)}
                          className="block text-sm text-obsidian/80"
                        >
                          {cat.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                {/* Kids Expandable */}
                <div className="border-b border-obsidian/8 py-3">
                  <button
                    type="button"
                    onClick={() =>
                      setMobileSection(mobileSection === "kids" ? null : "kids")
                    }
                    className="w-full flex items-center justify-between text-xs uppercase tracking-[0.22em] text-obsidian py-1"
                  >
                    <span>KIDS</span>
                    <ChevronRight
                      className={`h-4 w-4 transition-transform duration-200 ${
                        mobileSection === "kids" ? "rotate-90" : ""
                      }`}
                      strokeWidth={1.4}
                    />
                  </button>
                  {mobileSection === "kids" && (
                    <div className="mt-3 pl-3 space-y-2.5 pb-2">
                      <Link
                        href="/shop/kids"
                        onClick={() => setMobileOpen(false)}
                        className="block text-xs font-medium uppercase tracking-[0.16em] text-beige-dark"
                      >
                        Shop All Kids
                      </Link>
                      {MEGA_MENUS.kids.categories.map((cat) => (
                        <Link
                          key={cat.label}
                          href={cat.href}
                          onClick={() => setMobileOpen(false)}
                          className="block text-sm text-obsidian/80"
                        >
                          {cat.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                <Link
                  href="/new-arrivals"
                  onClick={() => setMobileOpen(false)}
                  className="block border-b border-obsidian/8 py-4 text-xs uppercase tracking-[0.22em] text-obsidian"
                >
                  NEW ARRIVALS
                </Link>

                <Link
                  href="/collections"
                  onClick={() => setMobileOpen(false)}
                  className="block border-b border-obsidian/8 py-4 text-xs uppercase tracking-[0.22em] text-obsidian"
                >
                  COLLECTIONS
                </Link>

                <Link
                  href="/wishlist"
                  onClick={() => setMobileOpen(false)}
                  className="block border-b border-obsidian/8 py-4 text-xs uppercase tracking-[0.22em] text-obsidian"
                >
                  WISHLIST ({wishlist.length})
                </Link>
              </div>
            </div>

            <div className="p-6 bg-ivory border-t border-obsidian/10 space-y-3">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  openAccount();
                }}
                className="w-full flex items-center justify-center gap-2 py-3 border border-obsidian text-obsidian text-[11px] uppercase tracking-[0.2em]"
              >
                <User className="h-4 w-4" strokeWidth={1.4} /> Account &amp; Orders
              </button>
              <p className="text-[11px] text-stone text-center">
                IZEL Atelier · Premium Everyday Style
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
