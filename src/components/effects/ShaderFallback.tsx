import { cn } from "@/lib/utils";

interface ShaderFallbackProps {
  variant?: "hero" | "card" | "lavender";
  className?: string;
}

/**
 * Graceful CSS-only fallback rendered when WebGPU is unavailable,
 * initializing, or disabled for reduced motion / mobile efficiency.
 */
export function ShaderFallback({
  variant = "hero",
  className,
}: ShaderFallbackProps) {
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0", className)}
      style={{
        background:
          variant === "lavender"
            ? "radial-gradient(circle at 24% 20%, rgba(124, 58, 237, 0.14), transparent 52%), radial-gradient(circle at 82% 76%, rgba(37, 99, 235, 0.10), transparent 50%), linear-gradient(135deg, #EDE7FF 0%, #F5EBDD 100%)"
            : variant === "card"
              ? "radial-gradient(circle at 75% 22%, rgba(124, 58, 237, 0.11), transparent 55%), linear-gradient(135deg, #FAF4EC 0%, #EDE7FF 100%)"
              : "radial-gradient(circle at 78% 20%, rgba(124, 58, 237, 0.14), transparent 48%), radial-gradient(circle at 18% 82%, rgba(201, 220, 232, 0.42), transparent 52%), linear-gradient(135deg, #F5EBDD 0%, #EDE7FF 58%, #F5EBDD 100%)",
      }}
    />
  );
}
