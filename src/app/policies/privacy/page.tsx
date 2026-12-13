import { EditorialPageShell } from "@/components/EditorialPageShell";

export default function PrivacyPolicyPage() {
  return (
    <EditorialPageShell
      eyebrow="Policies"
      title="Privacy Policy"
      subtitle="How IZEL protects your personal information."
    >
      <p>
        IZEL respects your privacy. Currently, shopping bag items and saved wishlist
        selections are stored locally in your browser (`localStorage`) and are never shared
        with third parties.
      </p>
      <p className="text-stone text-xs">
        When connected to a live Shopify Storefront, personal checkout and account data
        are processed directly over encrypted HTTPS channels in accordance with Shopify&apos;s
        security and Indian data protection standards.
      </p>
    </EditorialPageShell>
  );
}
