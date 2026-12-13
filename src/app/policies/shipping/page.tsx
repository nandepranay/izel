import { EditorialPageShell } from "@/components/EditorialPageShell";

export default function ShippingPolicyPage() {
  return (
    <EditorialPageShell
      eyebrow="Policies"
      title="Shipping Policy"
      subtitle="Complimentary pan-India shipping on orders above ₹1,999."
    >
      <p>
        All in-stock IZEL orders are inspected, steamed, and dispatched from our atelier
        within 24 business hours.
      </p>
      <ul className="list-disc pl-5 space-y-2 text-stone text-xs">
        <li>Complimentary Standard Delivery on all orders over ₹1,999 (₹99 flat fee below ₹1,999).</li>
        <li>Priority Air Dispatch available at ₹199 for 1–2 business day metro delivery.</li>
        <li>Real-time courier tracking links are shared upon dispatch once Shopify fulfillment is active.</li>
      </ul>
    </EditorialPageShell>
  );
}
