import { EditorialPageShell } from "@/components/EditorialPageShell";

export default function ReturnPolicyPage() {
  return (
    <EditorialPageShell
      eyebrow="Policies"
      title="Return & Exchange Policy"
      subtitle="14-day effortless returns and complimentary size exchanges."
    >
      <p>
        If a silhouette or size is not quite right, you may request a complimentary size
        exchange or return within 14 days of delivery.
      </p>
      <ul className="list-disc pl-5 space-y-2 text-stone text-xs">
        <li>Garments must be unworn, unwashed, and retain original IZEL tags and packaging.</li>
        <li>Doorstep reverse pickup is arranged across all serviceable Indian PIN codes.</li>
        <li>Exchanges dispatch immediately upon pickup scan.</li>
      </ul>
    </EditorialPageShell>
  );
}
