import { cn } from "@/lib/utils";

interface SeamBandProps {
  topColor?: string;
  bottomColor?: string;
  className?: string;
}

/**
 * Clean, lightweight SVG editorial wave transition between sections.
 * Zero GPU overhead and works identically across all browsers and devices.
 */
export function SeamBand({
  topColor = "#EDE7FF",
  bottomColor = "#FFFFFF",
  className,
}: SeamBandProps) {
  return (
    <div
      aria-hidden="true"
      className={cn("relative -mt-px h-12 w-full overflow-hidden sm:h-16", className)}
      style={{ backgroundColor: topColor }}
    >
      <svg
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
      >
        <path
          d="M0 36C320 6 620 64 960 38C1180 20 1320 42 1440 28V80H0V36Z"
          fill={bottomColor}
        />
        <path
          d="M0 36C320 6 620 64 960 38C1180 20 1320 42 1440 28"
          fill="none"
          stroke="#7C3AED"
          strokeOpacity="0.22"
          strokeWidth="1.5"
        />
      </svg>
    </div>
  );
}
