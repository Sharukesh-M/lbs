"use client";

import * as React from "react";
import { usePaperEffects } from "@/components/effects/PaperEffectProvider";
import { ImageReveal } from "@/components/animations/ImageReveal";
import { cn } from "@/lib/utils";

interface ShaderImageProps {
  children: React.ReactNode;
  className?: string;
  reveal?: boolean;
}

/**
 * Interactive pointer-reactive sheen & subtle paper-lens highlight container.
 * Responds to both desktop mouse hover AND touch taps (`pointerDown`/`pointerUp`).
 */
export function ShaderImage({
  children,
  className,
  reveal = true,
}: ShaderImageProps) {
  const { isReducedMotion } = usePaperEffects();
  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const [coords, setCoords] = React.useState({ x: 50, y: 50, active: false });

  const updateFromEvent = React.useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      if (isReducedMotion) return;
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      const x = ((event.clientX - rect.left) / rect.width) * 100;
      const y = ((event.clientY - rect.top) / rect.height) * 100;
      setCoords({ x, y, active: true });
    },
    [isReducedMotion]
  );

  const handlePointerLeave = React.useCallback(() => {
    setCoords((prev) => ({ ...prev, active: false }));
  }, []);

  return (
    <div
      ref={containerRef}
      onPointerMove={(e) => {
        if (e.pointerType === "mouse") updateFromEvent(e);
      }}
      onPointerDown={updateFromEvent}
      onPointerUp={handlePointerLeave}
      onPointerCancel={handlePointerLeave}
      onPointerLeave={handlePointerLeave}
      className={cn("relative overflow-hidden", className)}
    >
      {reveal ? <ImageReveal className="h-full w-full">{children}</ImageReveal> : children}

      {!isReducedMotion ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: coords.active ? 1 : 0,
            background: `radial-gradient(240px circle at ${coords.x}% ${coords.y}%, rgba(124, 58, 237, 0.14), rgba(37, 99, 235, 0.05) 45%, transparent 72%)`,
          }}
        />
      ) : null}
    </div>
  );
}
