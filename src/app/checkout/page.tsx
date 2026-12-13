"use client";

import { useState } from "react";
import Link from "next/link";
import { Lock, ArrowLeft, Info, Code2 } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatINR } from "@/lib/format";
import { shopifyConfig } from "@/lib/shopify/client";

export default function CheckoutPage() {
  const { cart, cartSubtotal } = useStore();
  const [shippingMethod, setShippingMethod] = useState<"standard" | "express">("standard");
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });
  const [showIntegrationPreview, setShowIntegrationPreview] = useState(false);

  const baseShipping = cartSubtotal >= 1999 ? 0 : 99;
  const shippingFee = shippingMethod === "express" ? 199 : baseShipping;
  const total = cartSubtotal + shippingFee;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowIntegrationPreview(true);
  };

  if (cart.length === 0) {
    return (
      <div className="bg-offwhite min-h-[75vh] flex flex-col items-center justify-center px-6 text-center py-20">
        <p className="text-[10px] uppercase tracking-[0.26em] text-beige-dark mb-3">
          IZEL Checkout
        </p>
        <h1 className="font-serif text-4xl text-obsidian mb-3">
          Your shopping bag is empty
        </h1>
        <p className="text-sm text-stone max-w-md mb-8">
          Select pieces from our Women&apos;s or Kids&apos; collections before proceeding to checkout.
        </p>
        <Link
          href="/collections"
          className="px-8 py-4 bg-obsidian text-ivory text-[11px] uppercase tracking-[0.22em]"
        >
          Explore Collection
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-offwhite min-h-screen py-12 lg:py-16">
      <div className="max-w-[1280px] mx-auto px-6 sm:px-10">
        <div className="flex items-center justify-between border-b border-obsidian/10 pb-6 mb-10">
          <div>
            <Link
              href="/collections"
              className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-stone hover:text-obsidian mb-3"
            >
              <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.4} /> Continue Shopping
            </Link>
            <h1 className="font-serif text-3xl sm:text-4xl text-obsidian">
              Checkout
            </h1>
          </div>
          <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-stone">
            <Lock className="h-3.5 w-3.5" strokeWidth={1.4} />
            Shopify-Ready Architecture
          </div>
        </div>

        {/* Transparent Integration Banner */}
        <div className="mb-10 p-5 bg-ivory border border-beige-warm/50 flex gap-3.5 items-start">
          <Info className="h-5 w-5 text-beige-dark shrink-0 mt-0.5" strokeWidth={1.5} />
          <div className="text-xs text-obsidian/85 leading-relaxed space-y-1">
            <p className="font-medium uppercase tracking-[0.16em] text-[11px]">
              Storefront Preview Mode — No Live Payment Connected
            </p>
            <p className="text-stone">
              This storefront is architected for Shopify Storefront API (`cartCreate`{" "}
              checkout redirect).{" "}
              {shopifyConfig.isConfigured
                ? `Connected to ${shopifyConfig.domain}.`
                : "Configure `NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN` and `NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN` in `.env.local` to enable live payment processing and order management."}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Shipping & Delivery Form */}
          <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-8">
            <section className="space-y-4">
              <h2 className="text-xs uppercase tracking-[0.22em] text-obsidian border-b border-obsidian/10 pb-3">
                1. Contact &amp; Shipping Address
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-[10px] uppercase tracking-[0.18em] text-stone mb-1.5">
                    Full Name *
                  </label>
                  <input
                    required
                    type="text"
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    placeholder="Ananya Sharma"
                    className="w-full px-4 py-3 bg-ivory border border-obsidian/15 text-sm focus:outline-none focus:border-obsidian"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-[0.18em] text-stone mb-1.5">
                    Email *
                  </label>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="ananya@example.com"
                    className="w-full px-4 py-3 bg-ivory border border-obsidian/15 text-sm focus:outline-none focus:border-obsidian"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-[0.18em] text-stone mb-1.5">
                    Mobile Number *
                  </label>
                  <input
                    required
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91 98765 43210"
                    className="w-full px-4 py-3 bg-ivory border border-obsidian/15 text-sm focus:outline-none focus:border-obsidian"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-[10px] uppercase tracking-[0.18em] text-stone mb-1.5">
                    Street Address / Apartment *
                  </label>
                  <input
                    required
                    type="text"
                    value={form.address}
                    onChange={(e) => setForm({ ...form, address: e.target.value })}
                    placeholder="402, Pali Hill Residence, Bandra West"
                    className="w-full px-4 py-3 bg-ivory border border-obsidian/15 text-sm focus:outline-none focus:border-obsidian"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-[0.18em] text-stone mb-1.5">
                    City *
                  </label>
                  <input
                    required
                    type="text"
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    placeholder="Mumbai"
                    className="w-full px-4 py-3 bg-ivory border border-obsidian/15 text-sm focus:outline-none focus:border-obsidian"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.18em] text-stone mb-1.5">
                      State *
                    </label>
                    <input
                      required
                      type="text"
                      value={form.state}
                      onChange={(e) => setForm({ ...form, state: e.target.value })}
                      placeholder="Maharashtra"
                      className="w-full px-4 py-3 bg-ivory border border-obsidian/15 text-sm focus:outline-none focus:border-obsidian"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.18em] text-stone mb-1.5">
                      PIN Code *
                    </label>
                    <input
                      required
                      type="text"
                      value={form.pincode}
                      onChange={(e) => setForm({ ...form, pincode: e.target.value })}
                      placeholder="400050"
                      className="w-full px-4 py-3 bg-ivory border border-obsidian/15 text-sm focus:outline-none focus:border-obsidian"
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* Delivery Method */}
            <section className="space-y-4">
              <h2 className="text-xs uppercase tracking-[0.22em] text-obsidian border-b border-obsidian/10 pb-3">
                2. Delivery Method
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label
                  className={`p-4 border cursor-pointer transition-colors ${
                    shippingMethod === "standard"
                      ? "bg-ivory border-obsidian"
                      : "bg-offwhite border-obsidian/15"
                  }`}
                >
                  <input
                    type="radio"
                    name="shipping"
                    checked={shippingMethod === "standard"}
                    onChange={() => setShippingMethod("standard")}
                    className="sr-only"
                  />
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs uppercase tracking-[0.16em] font-medium">
                      Standard Courier
                    </span>
                    <span className="text-xs font-medium">
                      {baseShipping === 0 ? "Free" : formatINR(baseShipping)}
                    </span>
                  </div>
                  <p className="text-[11px] text-stone">3–5 business days across India</p>
                </label>

                <label
                  className={`p-4 border cursor-pointer transition-colors ${
                    shippingMethod === "express"
                      ? "bg-ivory border-obsidian"
                      : "bg-offwhite border-obsidian/15"
                  }`}
                >
                  <input
                    type="radio"
                    name="shipping"
                    checked={shippingMethod === "express"}
                    onChange={() => setShippingMethod("express")}
                    className="sr-only"
                  />
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs uppercase tracking-[0.16em] font-medium">
                      Priority Air Dispatch
                    </span>
                    <span className="text-xs font-medium">{formatINR(199)}</span>
                  </div>
                  <p className="text-[11px] text-stone">1–2 business days in metro cities</p>
                </label>
              </div>
            </section>

            <button
              type="submit"
              className="w-full py-4 px-6 bg-obsidian text-ivory text-[11px] uppercase tracking-[0.24em] hover:bg-charcoal transition-colors"
            >
              Preview Shopify Checkout Payload
            </button>

            {showIntegrationPreview && (
              <div className="p-6 bg-obsidian text-ivory space-y-4 animate-fade-in">
                <div className="flex items-center gap-2.5 text-beige-warm">
                  <Code2 className="h-4 w-4" strokeWidth={1.5} />
                  <h3 className="text-xs uppercase tracking-[0.2em]">
                    Checkout Readiness Summary (No Charge Placed)
                  </h3>
                </div>
                <p className="text-xs text-ivory/80 leading-relaxed">
                  Shipping details validated for{" "}
                  <strong>{form.fullName || "Guest"}</strong> ({form.city || "India"}).
                  Because no live Shopify Storefront Access Token or payment gateway is
                  configured yet, no order has been created or billed. Connect Shopify in{" "}
                  <code className="text-beige-sand">.env.local</code> to redirect shoppers to
                  Shopify&apos;s hosted PCI-compliant checkout URL.
                </p>
                <pre className="text-[11px] bg-charcoal p-4 overflow-x-auto text-beige-sand leading-relaxed">
{JSON.stringify(
  {
    mutation: "cartCreate",
    buyerIdentity: { email: form.email, countryCode: "IN" },
    lines: cart.map((item) => ({
      merchandiseId: item.variantId,
      quantity: item.quantity,
      attributes: [
        { key: "Size", value: item.size },
        { key: "Color", value: item.color.name },
      ],
    })),
    estimatedTotalINR: total,
  },
  null,
  2
)}
                </pre>
              </div>
            )}
          </form>

          {/* Order Summary */}
          <aside className="lg:col-span-5">
            <div className="bg-ivory border border-obsidian/10 p-6 sm:p-8 lg:sticky lg:top-28">
              <h2 className="text-xs uppercase tracking-[0.22em] text-obsidian border-b border-obsidian/10 pb-4 mb-6">
                Order Summary
              </h2>

              <ul className="space-y-4 pb-6 border-b border-obsidian/10 max-h-[42vh] overflow-y-auto pr-1">
                {cart.map((item) => (
                  <li key={item.lineId} className="flex gap-4">
                    <div className="w-16 h-20 bg-offwhite shrink-0 overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-obsidian truncate">{item.name}</p>
                      <p className="text-[11px] text-stone mt-0.5">
                        {item.size} · {item.color.name} · Qty {item.quantity}
                      </p>
                    </div>
                    <span className="text-sm text-obsidian tabular-nums shrink-0">
                      {formatINR(item.priceINR * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="space-y-3 py-5 border-b border-obsidian/10 text-xs">
                <div className="flex justify-between text-stone">
                  <span>Subtotal</span>
                  <span className="tabular-nums text-obsidian">
                    {formatINR(cartSubtotal)}
                  </span>
                </div>
                <div className="flex justify-between text-stone">
                  <span>Shipping</span>
                  <span className="tabular-nums text-obsidian">
                    {shippingFee === 0 ? "Complimentary" : formatINR(shippingFee)}
                  </span>
                </div>
              </div>

              <div className="flex justify-between items-baseline pt-5">
                <span className="text-xs uppercase tracking-[0.2em] text-obsidian font-medium">
                  Total (INR)
                </span>
                <span className="font-serif text-2xl text-obsidian tabular-nums">
                  {formatINR(total)}
                </span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
