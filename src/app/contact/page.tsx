import { EditorialPageShell } from "@/components/EditorialPageShell";

export default function ContactPage() {
  return (
    <EditorialPageShell
      eyebrow="Atelier & Studios"
      title="Contact IZEL"
      subtitle="Our client concierge team is available Monday through Saturday, 10:00 AM – 7:00 PM IST."
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        <div className="p-6 bg-ivory border border-obsidian/10 space-y-2">
          <p className="text-[10px] uppercase tracking-[0.22em] text-beige-dark">
            Client Concierge
          </p>
          <p className="font-serif text-2xl text-obsidian">Orders &amp; Styling</p>
          <p className="text-xs text-stone">concierge@izelatelier.com</p>
          <p className="text-xs text-stone">+91 22 4890 1120</p>
        </div>

        <div className="p-6 bg-ivory border border-obsidian/10 space-y-2">
          <p className="text-[10px] uppercase tracking-[0.22em] text-beige-dark">
            Press &amp; Collaborations
          </p>
          <p className="font-serif text-2xl text-obsidian">Editorial Desk</p>
          <p className="text-xs text-stone">press@izelatelier.com</p>
          <p className="text-xs text-stone">Mumbai · New Delhi · Bengaluru</p>
        </div>
      </div>
    </EditorialPageShell>
  );
}
