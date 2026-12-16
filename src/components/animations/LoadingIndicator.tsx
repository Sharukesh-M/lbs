"use client";

import * as React from "react";
import Image, { type ImageProps } from "next/image";
import { cn } from "@/lib/utils";

interface LoadingIndicatorProps {
  variant?: "orbital" | "pulse" | "bar";
  size?: "sm" | "md" | "lg";
  label?: string;
  className?: string;
}

const sizeClasses = {
  sm: "h-5 w-5",
  md: "h-8 w-8",
  lg: "h-11 w-11",
} as const;

/**
 * Lightweight, brand-consistent loading indicator using Logic Break's purple accent.
 * Designed for route transitions, async project images, and lazy-loaded UI—never
 * replays the full brand intro.
 */
export function LoadingIndicator({
  variant = "orbital",
  size = "md",
  label = "Loading",
  className,
}: LoadingIndicatorProps) {
  if (variant === "bar") {
    return (
      <div
        role="status"
        aria-label={label}
        className={cn("w-full max-w-xs space-y-2", className)}
      >
        <div className="h-1 w-full overflow-hidden rounded-full bg-violet/15">
          <div className="animate-lbs-neural-bar h-full w-2/5 rounded-full bg-violet" />
        </div>
        {label ? (
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-gunmetal-muted">
            {label}
          </p>
        ) : null}
      </div>
    );
  }

  if (variant === "pulse") {
    return (
      <div
        role="status"
        aria-label={label}
        className={cn("inline-flex items-center gap-2", className)}
      >
        <span className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-violet motion-safe:animate-pulse" />
          <span className="h-2 w-2 rounded-full bg-plum-wine motion-safe:animate-pulse [animation-delay:150ms]" />
          <span className="h-2 w-2 rounded-full bg-violet/60 motion-safe:animate-pulse [animation-delay:300ms]" />
        </span>
        <span className="sr-only">{label}</span>
      </div>
    );
  }

  return (
    <div
      role="status"
      aria-label={label}
      className={cn("inline-flex flex-col items-center gap-2.5", className)}
    >
      <svg
        viewBox="0 0 36 36"
        aria-hidden="true"
        className={cn("text-violet motion-safe:animate-spin", sizeClasses[size])}
        style={{ animationDuration: "1.4s" }}
      >
        <circle
          cx="18"
          cy="18"
          r="14"
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.16"
          strokeWidth="2.5"
        />
        <path
          d="M18 4a14 14 0 0 1 12.12 7"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <circle cx="18" cy="18" r="2.5" fill="#592C46" />
      </svg>
      {label ? (
        <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-gunmetal-muted">
          {label}
        </span>
      ) : null}
    </div>
  );
}

interface AsyncImageProps extends ImageProps {
  wrapperClassName?: string;
}

/**
 * Reusable Next.js Image wrapper with a lightweight purple loading state
 * while asynchronous project screenshots or dynamic media load.
 */
export function AsyncImage({
  wrapperClassName,
  className,
  alt,
  onLoad,
  ...props
}: AsyncImageProps) {
  const [loaded, setLoaded] = React.useState(false);

  return (
    <div className={cn("relative overflow-hidden bg-buttercream-soft", wrapperClassName)}>
      {!loaded ? (
        <div className="absolute inset-0 flex items-center justify-center">
          <LoadingIndicator variant="pulse" size="sm" label="Loading visual" />
        </div>
      ) : null}
      <Image
        alt={alt}
        className={cn(
          "transition-opacity duration-300",
          loaded ? "opacity-100" : "opacity-0",
          className
        )}
        onLoad={(event) => {
          setLoaded(true);
          onLoad?.(event);
        }}
        {...props}
      />
    </div>
  );
}
