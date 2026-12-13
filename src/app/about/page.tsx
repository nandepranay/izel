import { EditorialPageShell } from "@/components/EditorialPageShell";

export default function AboutPage() {
  return (
    <EditorialPageShell
      eyebrow="The House of IZEL"
      title="About IZEL"
      subtitle="Contemporary architectural wardrobes for Women and Kids—guided by calm proportions, breathable natural textiles, and accessible luxury."
    >
      <div className="aspect-[16/9] overflow-hidden bg-ivory mb-8">
        <img
          src="/images/editorial-everyday.jpg"
          alt="IZEL Atelier campaign"
          className="h-full w-full object-cover object-center"
        />
      </div>
      <p>
        Born from the desire to bring international atelier tailoring into everyday Indian
        wardrobes without excessive markups, IZEL focuses on timeless silhouettes in warm
        ivory, sand beige, soft grey, and obsidian black.
      </p>
      <p>
        Every piece is thoughtfully cut from natural and breathable fibers—combed organic
        cotton, European linen blends, and fine merino knits—balancing enduring comfort
        with refined structure across both our Women&apos;s and Kids&apos; lines.
      </p>
    </EditorialPageShell>
  );
}
