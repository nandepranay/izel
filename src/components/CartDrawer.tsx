"use client";

import Link from "next/link";
import { X, Minus, Plus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatINR } from "@/lib/format";

const FREE_SHIPPING_THRESHOLD = 1999;

export function CartDrawer() {
  const {
    cart,
    isCartOpen,
    closeCart,
    removeFromCart,
    updateQuantity,
    cartSubtotal,
    cartCount,
  } = useStore();

  if (!isCartOpen) return null;

  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - cartSubtotal);
  const progressPct = Math.min(100, (cartSubtotal / FREE_SHIPPING_THRESHOLD) * 100);

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        onClick={closeCart}
        className="fixed inset-0 bg-obsidian/45 backdrop-blur-[2px] animate-fade-in"
      />

      <aside
        aria-label="Shopping Bag"
        className="relative z-10 w-full max-w-md bg-offwhite h-full flex flex-col shadow-2xl animate-slide-left"
      >
        {/* Drawer Header */}
        <div className="px-6 py-5 border-b border-obsidian/10 flex items-center justify-between bg-ivory">
          <div className="flex items-center gap-3">
            <ShoppingBag className="h-4 w-4 text-obsidian" strokeWidth={1.4} />
            <h2 className="text-xs uppercase tracking-[0.22em] font-medium text-obsidian">
              Shopping Bag ({cartCount})
            </h2>
          </div>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close shopping bag"
            className="p-1.5 text-obsidian/70 hover:text-obsidian transition-colors"
          >
            <X className="h-5 w-5" strokeWidth={1.4} />
          </button>
        </div>

        {/* Free Shipping Bar */}
        <div className="px-6 py-3.5 bg-stone-soft border-b border-obsidian/8">
          <p className="text-[11px] text-obsidian/80 tracking-wide mb-2">
            {remainingForFreeShipping === 0
              ? "You have unlocked complimentary Express Shipping."
              : `Add ${formatINR(remainingForFreeShipping)} more for complimentary shipping.`}
          </p>
          <div className="h-1 w-full bg-beige overflow-hidden">
            <div
              className="h-full bg-obsidian transition-all duration-500 ease-luxury"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="h-14 w-14 rounded-full bg-ivory border border-obsidian/10 flex items-center justify-center mb-5">
                <ShoppingBag className="h-5 w-5 text-stone" strokeWidth={1.3} />
              </div>
              <p className="font-serif text-2xl text-obsidian mb-2">
                Your bag is empty
              </p>
              <p className="text-xs text-stone max-w-xs mb-8 leading-relaxed">
                Explore our new arrivals and curated essentials for Women and Kids.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 w-full max-w-xs">
                <Link
                  href="/shop/women"
                  onClick={closeCart}
                  className="flex-1 py-3 px-4 bg-obsidian text-ivory text-[11px] uppercase tracking-[0.2em] text-center hover:bg-charcoal transition-colors"
                >
                  Shop Women
                </Link>
                <Link
                  href="/shop/kids"
                  onClick={closeCart}
                  className="flex-1 py-3 px-4 border border-obsidian text-obsidian text-[11px] uppercase tracking-[0.2em] text-center hover:bg-ivory transition-colors"
                >
                  Shop Kids
                </Link>
              </div>
            </div>
          ) : (
            <ul className="space-y-6">
              {cart.map((item) => (
                <li
                  key={item.lineId}
                  className="flex gap-4 pb-6 border-b border-obsidian/8 last:border-b-0"
                >
                  <Link
                    href={`/products/${item.handle}`}
                    onClick={closeCart}
                    className="w-20 h-28 bg-ivory shrink-0 overflow-hidden"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover object-top"
                    />
                  </Link>

                  <div className="flex-1 flex flex-col justify-between min-w-0">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          href={`/products/${item.handle}`}
                          onClick={closeCart}
                          className="text-sm font-normal text-obsidian hover:text-beige-dark transition-colors truncate"
                        >
                          {item.name}
                        </Link>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.lineId)}
                          aria-label={`Remove ${item.name}`}
                          className="text-stone hover:text-obsidian transition-colors p-0.5"
                        >
                          <Trash2 className="h-3.5 w-3.5" strokeWidth={1.4} />
                        </button>
                      </div>

                      <p className="text-[11px] uppercase tracking-[0.15em] text-stone mt-1">
                        Size: {item.size} &nbsp;·&nbsp; {item.color.name}
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      <div className="inline-flex items-center border border-obsidian/20 bg-ivory">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.lineId, item.quantity - 1)}
                          aria-label="Decrease quantity"
                          className="px-2.5 py-1.5 text-obsidian hover:bg-beige/50 transition-colors"
                        >
                          <Minus className="h-3 w-3" strokeWidth={1.5} />
                        </button>
                        <span className="px-3 text-xs tabular-nums">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.lineId, item.quantity + 1)}
                          aria-label="Increase quantity"
                          className="px-2.5 py-1.5 text-obsidian hover:bg-beige/50 transition-colors"
                        >
                          <Plus className="h-3 w-3" strokeWidth={1.5} />
                        </button>
                      </div>

                      <span className="text-sm font-medium text-obsidian tabular-nums">
                        {formatINR(item.priceINR * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="p-6 bg-ivory border-t border-obsidian/10 space-y-4">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs text-stone">
                <span>Estimated Shipping</span>
                <span>
                  {remainingForFreeShipping === 0 ? "Complimentary" : formatINR(99)}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm font-medium text-obsidian">
                <span className="uppercase tracking-[0.16em] text-xs">Subtotal</span>
                <span className="tabular-nums text-base">{formatINR(cartSubtotal)}</span>
              </div>
              <p className="text-[10px] text-stone">
                Taxes included. Final shipping calculated at checkout.
              </p>
            </div>

            <Link
              href="/checkout"
              onClick={closeCart}
              className="w-full py-4 px-6 bg-obsidian text-ivory text-[11px] uppercase tracking-[0.24em] flex items-center justify-center gap-2 hover:bg-charcoal transition-colors"
            >
              Proceed to Checkout <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </Link>
          </div>
        )}
      </aside>
    </div>
  );
}
