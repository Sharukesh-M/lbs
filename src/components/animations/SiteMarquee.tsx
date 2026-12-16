"use client";

import * as React from "react";
import { useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

const RIBBON_ITEMS = [
  { text: "Software Engineering", accent: "cream" },
  { text: "Intelligent Automation", accent: "misty" },
  { text: "SaaS Platforms", accent: "cream" },
  { text: "Academic Solutions", accent: "misty" },
  { text: "Creative Growth", accent: "cream" },
  { text: "Agentic AI Systems", accent: "misty" },
] as const;

interface SiteMarqueeProps {
  items?: readonly string[];
  className?: string;
}

const SPEED = 0.034;

/**
 * Architectural Plum Wine editorial marquee:
 * - Deep Plum Wine (#592C46 -> #421E33) canvas contrasting Hero white & Projects buttercream
 * - Crisp Buttercream (#F5EBDD) & Misty Blue (#C9DCE8) alternating serif inks
 * - Diagonal slash architectural separators & top micro-caption strip
 * - Mouse-only hover pause & `prefers-reduced-motion` horizontal scroll fallback
 */
export function SiteMarquee({ items, className }: SiteMarqueeProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const viewportRef = React.useRef<HTMLDivElement | null>(null);
  const trackRef = React.useRef<HTMLDivElement | null>(null);
  const hoveredRef = React.useRef(false);

  const normalizedItems = React.useMemo(
    () =>
      items
        ? items.map((text, idx) => ({
            text,
            accent: idx % 2 === 0 ? ("cream" as const) : ("misty" as const),
          }))
        : RIBBON_ITEMS,
    [items]
  );

  React.useEffect(() => {
    if (prefersReducedMotion) return;

    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;

    let unit = 0;
    let offset = 0;
    let visible = false;
    let rafId = 0;
    let lastTime = performance.now();

    const measure = () => {
      const firstGroup = track.children[0] as HTMLElement | undefined;
      if (!firstGroup) return;
      unit = firstGroup.offsetWidth;
      if (unit > 0) offset %= unit;
    };

    const write = () => {
      track.style.transform = `translate3d(${offset}px, 0, 0)`;
    };

    const tick = (now: number) => {
      const dt = Math.min(now - lastTime, 48);
      lastTime = now;

      if (visible && !hoveredRef.current && unit > 0) {
        offset -= unit * SPEED * (dt / 1000);
        if (Math.abs(offset) >= unit) {
          offset += unit;
        }
        write();
      }
      rafId = window.requestAnimationFrame(tick);
    };

    measure();
    write();

    const ro = new ResizeObserver(() => {
      measure();
      write();
    });
    ro.observe(track);

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries.some((e) => e.isIntersecting);
      },
      { rootMargin: "120px" }
    );
    io.observe(viewport);

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) {
    return (
      <div
        aria-label="Logic Break Solutions capabilities"
        className={cn(
          "w-full overflow-x-auto border-y border-plum-wine-deep bg-plum-wine py-5 text-white sm:py-6",
          className
        )}
      >
        <div className="mx-auto flex w-max items-center gap-6 px-4 sm:px-6 lg:px-8">
          {normalizedItems.map((item, idx) => (
            <React.Fragment key={item.text}>
              <span
                className={cn(
                  "font-display text-[clamp(1.35rem,3.4vw,2.2rem)] leading-none whitespace-nowrap",
                  item.accent === "misty"
                    ? "italic text-misty-blue"
                    : "text-buttercream"
                )}
              >
                {item.text}
              </span>
              {idx < normalizedItems.length - 1 ? (
                <span
                  aria-hidden="true"
                  className="font-mono text-lg text-white/35"
                >
                  /
                </span>
              ) : null}
            </React.Fragment>
          ))}
        </div>
      </div>
    );
  }

  const renderGroup = (groupKey: string, ariaHidden?: boolean) => (
    <div
      key={groupKey}
      aria-hidden={ariaHidden}
      className="flex shrink-0 items-center gap-6 pr-6 sm:gap-9 sm:pr-9"
    >
      {normalizedItems.map((item) => (
        <React.Fragment key={`${groupKey}-${item.text}`}>
          <span
            className={cn(
              "shrink-0 font-display text-[clamp(1.45rem,3.6vw,2.55rem)] leading-none font-normal tracking-[-0.015em] whitespace-nowrap",
              item.accent === "misty"
                ? "italic text-misty-blue"
                : "text-buttercream"
            )}
          >
            {item.text}
          </span>
          <span
            aria-hidden="true"
            className="shrink-0 font-mono text-base font-light text-white/35 sm:text-xl"
          >
            /
          </span>
        </React.Fragment>
      ))}
    </div>
  );

  return (
    <div
      ref={viewportRef}
      aria-label="Logic Break Solutions capabilities ribbon"
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") {
          hoveredRef.current = true;
        }
      }}
      onPointerLeave={() => {
        hoveredRef.current = false;
      }}
      className={cn(
        "relative w-full overflow-x-clip border-y border-plum-wine-deep bg-linear-to-r from-[#4A2239] via-[#592C46] to-[#4A2239] text-white",
        className
      )}
    >
      <div className="bg-architectural-grid-dark pointer-events-none absolute inset-0 opacity-35" />

      {/* Micro top architectural trim bar */}
      <div className="relative z-10 border-b border-white/10 bg-black/10 px-4 py-1.5 text-center">
        <p className="font-mono text-[9px] tracking-[0.24em] text-misty-blue/80 uppercase sm:text-[10px]">
          Capabilities &amp; Practice Areas · Logic Break Solutions
        </p>
      </div>

      {/* Side fades matching Plum Wine gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-7 bottom-0 left-0 z-10 w-10 bg-linear-to-r from-[#4A2239] to-transparent sm:w-20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-7 bottom-0 right-0 z-10 w-10 bg-linear-to-l from-[#4A2239] to-transparent sm:w-20"
      />

      <div className="relative py-4 sm:py-5">
        <div
          ref={trackRef}
          className="flex w-max items-center will-change-transform"
        >
          {renderGroup("a", false)}
          {renderGroup("b", true)}
        </div>
      </div>
    </div>
  );
}
