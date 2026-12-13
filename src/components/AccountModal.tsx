"use client";

import { useState } from "react";
import Link from "next/link";
import { X, User, Heart, ShoppingBag, ShieldCheck } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export function AccountModal() {
  const { isAccountOpen, closeAccount, wishlist, cartCount, openCart } = useStore();
  const [email, setEmail] = useState("");
  const [notice, setNotice] = useState(false);

  if (!isAccountOpen) return null;

  const handlePreviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setNotice(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        onClick={closeAccount}
        className="fixed inset-0 bg-obsidian/50 backdrop-blur-[2px] animate-fade-in"
      />

      <div className="relative z-10 w-full max-w-md bg-offwhite border border-obsidian/10 p-8 shadow-2xl animate-fade-in-up">
        <button
          type="button"
          onClick={closeAccount}
          aria-label="Close account dialog"
          className="absolute top-5 right-5 p-1 text-obsidian/70 hover:text-obsidian"
        >
          <X className="h-5 w-5" strokeWidth={1.4} />
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="h-10 w-10 bg-ivory border border-obsidian/10 flex items-center justify-center">
            <User className="h-4 w-4 text-obsidian" strokeWidth={1.4} />
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-beige-dark">
              IZEL Atelier
            </p>
            <h2 className="font-serif text-2xl text-obsidian">Client Account</h2>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-6">
          <Link
            href="/wishlist"
            onClick={closeAccount}
            className="flex items-center gap-2.5 p-3.5 bg-ivory border border-obsidian/10 hover:border-obsidian transition-colors"
          >
            <Heart className="h-4 w-4 text-obsidian" strokeWidth={1.4} />
            <div>
              <p className="text-xs font-medium text-obsidian">Wishlist</p>
              <p className="text-[11px] text-stone">{wishlist.length} saved</p>
            </div>
          </Link>

          <button
            type="button"
            onClick={() => {
              closeAccount();
              openCart();
            }}
            className="flex items-center gap-2.5 p-3.5 bg-ivory border border-obsidian/10 hover:border-obsidian transition-colors text-left"
          >
            <ShoppingBag className="h-4 w-4 text-obsidian" strokeWidth={1.4} />
            <div>
              <p className="text-xs font-medium text-obsidian">Shopping Bag</p>
              <p className="text-[11px] text-stone">{cartCount} items</p>
            </div>
          </button>
        </div>

        <form onSubmit={handlePreviewSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="account-email"
              className="block text-[10px] uppercase tracking-[0.2em] text-stone mb-2"
            >
              Email Address
            </label>
            <input
              id="account-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full px-4 py-3 bg-ivory border border-obsidian/15 text-sm text-obsidian focus:outline-none focus:border-obsidian"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3.5 bg-obsidian text-ivory text-[11px] uppercase tracking-[0.22em] hover:bg-charcoal transition-colors"
          >
            Continue with Email
          </button>
        </form>

        {notice && (
          <div className="mt-5 p-4 bg-ivory border border-beige-warm/40 flex gap-3 items-start">
            <ShieldCheck className="h-4 w-4 text-beige-dark shrink-0 mt-0.5" strokeWidth={1.5} />
            <p className="text-xs text-obsidian/80 leading-relaxed">
              Authentication and order history will activate once connected to Shopify
              Customer Accounts API. Your bag and wishlist remain saved locally on this device.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
