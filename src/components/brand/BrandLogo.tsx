import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  tone?: "dark" | "light";
  src?: string | null;
  darkSrc?: string | null;
  className?: string;
  asLink?: boolean;
}

/**
 * Modular Brand Logo component.
 *
 * Intentionally renders a clean typographic wordmark until the genuine
 * company logo file is added to `public/brand/` or referenced in `src/data/site.ts`.
 * Does NOT generate or substitute a synthetic emblem.
 */
export function BrandLogo({
  tone = "dark",
  src,
  darkSrc,
  className,
  asLink = true,
}: BrandLogoProps) {
  const { brandLogo, companyName } = siteConfig;
  const resolvedLight = src ?? brandLogo.src;
  const resolvedDark = darkSrc ?? brandLogo.darkSrc;
  const activeSrc = tone === "light" && resolvedDark ? resolvedDark : resolvedLight;

  const content = activeSrc ? (
    <Image
      src={activeSrc}
      alt={brandLogo.alt}
      width={brandLogo.width}
      height={brandLogo.height}
      priority
      className="h-9 w-auto object-contain"
    />
  ) : (
    <span className="inline-flex items-baseline gap-1.5 whitespace-nowrap select-none sm:gap-2">
      <span
        className={cn(
          "font-display text-base font-bold tracking-tight sm:text-xl",
          tone === "light" ? "text-white" : "text-gunmetal"
        )}
      >
        Logic Break
      </span>
      <span
        className={cn(
          "font-mono text-[10px] font-medium uppercase tracking-[0.1em] sm:text-xs sm:tracking-[0.14em]",
          tone === "light" ? "text-misty-blue" : "text-plum-wine"
        )}
      >
        Solutions
      </span>
    </span>
  );

  if (!asLink) {
    return <div className={cn("inline-flex items-center", className)}>{content}</div>;
  }

  return (
    <Link
      href="/"
      aria-label={`${companyName} — Home`}
      className={cn(
        "inline-flex items-center rounded-lg py-1 transition-opacity hover:opacity-85",
        className
      )}
    >
      {content}
    </Link>
  );
}
