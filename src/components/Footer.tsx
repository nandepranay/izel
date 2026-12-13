import Link from "next/link";
import { Instagram } from "lucide-react";
import { BrandLogo } from "./BrandLogo";

export function Footer() {
  return (
    <footer className="bg-obsidian text-ivory border-t border-beige-warm/20">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-ivory/10">
          {/* Brand Column */}
          <div className="md:col-span-4 space-y-6">
            <BrandLogo size="lg" variant="dark-bg" showWordmark />
            <p className="text-xs text-ivory/70 leading-relaxed max-w-xs">
              IZEL crafts contemporary essentials for Women and Kids—uniting architectural
              tailoring, breathable natural textiles, and quiet luxury at considered prices.
            </p>
            <div className="flex items-center gap-4 pt-1">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="IZEL on Instagram"
                className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-ivory/80 hover:text-beige-warm transition-colors"
              >
                <Instagram className="h-4 w-4" strokeWidth={1.4} />
                Instagram
              </a>
              <span className="text-ivory/25">·</span>
              <a
                href="https://pinterest.com"
                target="_blank"
                rel="noreferrer"
                className="text-[11px] uppercase tracking-[0.2em] text-ivory/80 hover:text-beige-warm transition-colors"
              >
                Pinterest
              </a>
              <span className="text-ivory/25">·</span>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="text-[11px] uppercase tracking-[0.2em] text-ivory/80 hover:text-beige-warm transition-colors"
              >
                Lookbook
              </a>
            </div>
          </div>

          {/* Shop Links */}
          <div className="md:col-span-2 space-y-4">
            <h4 className="text-[10px] uppercase tracking-[0.24em] text-beige-warm">
              Shop
            </h4>
            <ul className="space-y-2.5 text-xs text-ivory/75">
              <li>
                <Link href="/shop/women" className="hover:text-ivory transition-colors">
                  Women&apos;s Collection
                </Link>
              </li>
              <li>
                <Link href="/shop/kids" className="hover:text-ivory transition-colors">
                  Kids&apos; Collection
                </Link>
              </li>
              <li>
                <Link href="/new-arrivals" className="hover:text-ivory transition-colors">
                  New Arrivals
                </Link>
              </li>
              <li>
                <Link href="/collections" className="hover:text-ivory transition-colors">
                  Collections
                </Link>
              </li>
              <li>
                <Link href="/wishlist" className="hover:text-ivory transition-colors">
                  Wishlist
                </Link>
              </li>
            </ul>
          </div>

          {/* House & Client Care */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-[10px] uppercase tracking-[0.24em] text-beige-warm">
              The House &amp; Care
            </h4>
            <ul className="space-y-2.5 text-xs text-ivory/75">
              <li>
                <Link href="/about" className="hover:text-ivory transition-colors">
                  About IZEL
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-ivory transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/support" className="hover:text-ivory transition-colors">
                  Customer Support
                </Link>
              </li>
              <li>
                <Link href="/policies/shipping" className="hover:text-ivory transition-colors">
                  Shipping Policy
                </Link>
              </li>
              <li>
                <Link href="/policies/returns" className="hover:text-ivory transition-colors">
                  Return Policy
                </Link>
              </li>
              <li>
                <Link href="/policies/privacy" className="hover:text-ivory transition-colors">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Atelier Info */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-[10px] uppercase tracking-[0.24em] text-beige-warm">
              Client Concierge
            </h4>
            <div className="space-y-2 text-xs text-ivory/75 leading-relaxed">
              <p>Monday – Saturday, 10:00 AM – 7:00 PM IST</p>
              <p>concierge@izelatelier.com</p>
              <p className="text-ivory/50 pt-2">
                Mumbai · New Delhi · Bengaluru
              </p>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-ivory/50 tracking-wider">
          <p>© {new Date().getFullYear()} IZEL. All rights reserved.</p>
          <p className="uppercase tracking-[0.2em]">
            Crafted for Modern Minimalism · Prices Inclusive of All Taxes
          </p>
        </div>
      </div>
    </footer>
  );
}
