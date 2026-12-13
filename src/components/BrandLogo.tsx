import Link from "next/link";

interface BrandLogoProps {
  size?: "sm" | "md" | "lg";
  variant?: "light-bg" | "dark-bg";
  showWordmark?: boolean;
  href?: string;
}

export function BrandLogo({
  size = "md",
  variant = "light-bg",
  showWordmark = true,
  href = "/",
}: BrandLogoProps) {
  const dimensions = {
    sm: "h-8 w-8",
    md: "h-10 w-10",
    lg: "h-14 w-14",
  }[size];

  const textSize = {
    sm: "text-base tracking-[0.28em]",
    md: "text-xl tracking-[0.34em]",
    lg: "text-2xl tracking-[0.38em]",
  }[size];

  const content = (
    <span className="inline-flex items-center gap-3 group select-none">
      <span
        className={`relative ${dimensions} shrink-0 overflow-hidden bg-ivory border ${
          variant === "dark-bg"
            ? "border-beige-warm/30"
            : "border-obsidian/10"
        } transition-transform duration-500 ease-luxury group-hover:scale-[1.03]`}
      >
        {/* Official unmodified IZEL brand mark */}
        <img
          src="/images/izel-logo.jpeg"
          alt="IZEL official brand mark"
          className="h-full w-full object-contain"
        />
      </span>
      {showWordmark && (
        <span
          className={`font-serif font-normal uppercase ${textSize} leading-none ${
            variant === "dark-bg" ? "text-ivory" : "text-obsidian"
          }`}
        >
          IZEL
        </span>
      )}
    </span>
  );

  if (!href) return content;

  return (
    <Link href={href} aria-label="IZEL Home" className="inline-flex items-center">
      {content}
    </Link>
  );
}
