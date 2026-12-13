import Link from "next/link";
import { EditorialPageShell } from "@/components/EditorialPageShell";

export default function SupportPage() {
  return (
    <EditorialPageShell
      eyebrow="Client Care"
      title="Customer Support"
      subtitle="Answers to sizing, order dispatch, and garment care enquiries."
    >
      <div className="space-y-6">
        <div className="border-b border-obsidian/10 pb-5">
          <h2 className="font-serif text-2xl text-obsidian mb-2">
            How do I choose between Women&apos;s and Kids&apos; sizes?
          </h2>
          <p className="text-xs text-stone">
            Women&apos;s garments span XS to XXL with tailored or relaxed fit notes on every
            product page. Kids&apos; sizes follow age-based bands from 2–3Y through 11–12Y,
            complete with height and chest charts inside each Size Guide.
          </p>
        </div>

        <div className="border-b border-obsidian/10 pb-5">
          <h2 className="font-serif text-2xl text-obsidian mb-2">
            How long does pan-India delivery take?
          </h2>
          <p className="text-xs text-stone">
            Orders dispatch within 24 hours and arrive within 2–4 business days in metro
            cities. Read our{" "}
            <Link href="/policies/shipping" className="underline text-obsidian">
              Shipping Policy
            </Link>{" "}
            for full details.
          </p>
        </div>

        <div>
          <h2 className="font-serif text-2xl text-obsidian mb-2">
            Need help with a size exchange?
          </h2>
          <p className="text-xs text-stone">
            We offer 14-day complimentary size exchanges and returns with doorstep pickup.
            Visit our{" "}
            <Link href="/policies/returns" className="underline text-obsidian">
              Return Policy
            </Link>{" "}
            or email concierge@izelatelier.com.
          </p>
        </div>
      </div>
    </EditorialPageShell>
  );
}
