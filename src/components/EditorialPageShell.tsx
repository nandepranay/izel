import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface EditorialPageShellProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}

export function EditorialPageShell({
  eyebrow,
  title,
  subtitle,
  children,
}: EditorialPageShellProps) {
  return (
    <div className="bg-offwhite min-h-[70vh]">
      <div className="bg-ivory border-b border-obsidian/8 py-14 lg:py-20">
        <div className="max-w-4xl mx-auto px-6 sm:px-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-stone hover:text-obsidian mb-6"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.4} /> Home
          </Link>
          <p className="text-[10px] uppercase tracking-[0.26em] text-beige-dark mb-3">
            {eyebrow}
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-normal text-obsidian mb-4">
            {title}
          </h1>
          {subtitle && (
            <p className="text-sm text-stone leading-relaxed max-w-2xl">{subtitle}</p>
          )}
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 sm:px-10 py-14 lg:py-20 space-y-8 text-sm text-obsidian/85 leading-relaxed">
        {children}
      </div>
    </div>
  );
}
