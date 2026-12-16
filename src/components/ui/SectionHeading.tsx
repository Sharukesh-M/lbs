"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";
import { motionConfig } from "@/lib/motion-config";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  italicWord?: string;
  description?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
  as?: "h1" | "h2" | "h3";
  animate?: boolean;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  italicWord,
  description,
  align = "left",
  tone = "dark",
  as: HeadingTag = "h2",
  animate = true,
  className,
}: SectionHeadingProps) {
  const prefersReducedMotion = useReducedMotion();
  const shouldAnimate = animate && !prefersReducedMotion;
  const isCentered = align === "center";
  const isLight = tone === "light";

  const renderTitle = () => {
    if (!italicWord || !title.includes(italicWord)) {
      return title;
    }
    const parts = title.split(italicWord);
    return (
      <>
        {parts[0]}
        <em
          className={cn(
            "font-display italic",
            isLight ? "text-buttercream" : "text-plum-wine"
          )}
        >
          {italicWord}
        </em>
        {parts.slice(1).join(italicWord)}
      </>
    );
  };

  if (!shouldAnimate) {
    return (
      <div
        className={cn(
          "max-w-3xl",
          isCentered ? "mx-auto text-center" : "text-left",
          className
        )}
      >
        {eyebrow ? (
          <p
            className={cn(
              "mb-3 font-mono text-xs font-normal uppercase tracking-[0.16em]",
              isLight ? "text-misty-blue" : "text-plum-wine"
            )}
          >
            {eyebrow}
          </p>
        ) : null}
        <HeadingTag
          className={cn(
            "font-display text-[clamp(2rem,4.4vw,3.75rem)] font-normal leading-[1.06] tracking-[-0.025em] break-words",
            isLight ? "text-white" : "text-gunmetal"
          )}
        >
          {renderTitle()}
        </HeadingTag>
        {description ? (
          <p
            className={cn(
              "mt-4 text-[15px] leading-relaxed sm:text-lg",
              isLight ? "text-white/85" : "text-gunmetal-muted"
            )}
          >
            {description}
          </p>
        ) : null}
      </div>
    );
  }

  const MotionHeading =
    HeadingTag === "h1"
      ? motion.h1
      : HeadingTag === "h3"
        ? motion.h3
        : motion.h2;

  return (
    <div
      className={cn(
        "max-w-3xl",
        isCentered ? "mx-auto text-center" : "text-left",
        className
      )}
    >
      {eyebrow ? (
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={motionConfig.viewport}
          transition={{ duration: 0.55, ease: motionConfig.easing.out }}
          className={cn(
            "mb-3 font-mono text-xs font-normal uppercase tracking-[0.16em]",
            isLight ? "text-misty-blue" : "text-plum-wine"
          )}
        >
          {eyebrow}
        </motion.p>
      ) : null}
      <MotionHeading
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={motionConfig.viewport}
        transition={{
          duration: 0.68,
          delay: eyebrow ? 0.05 : 0,
          ease: motionConfig.easing.out,
        }}
        className={cn(
          "font-display text-[clamp(2rem,4.4vw,3.75rem)] font-normal leading-[1.06] tracking-[-0.025em] break-words",
          isLight ? "text-white" : "text-gunmetal"
        )}
      >
        {renderTitle()}
      </MotionHeading>
      {description ? (
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={motionConfig.viewport}
          transition={{
            duration: 0.62,
            delay: eyebrow ? 0.14 : 0.09,
            ease: motionConfig.easing.out,
          }}
          className={cn(
            "mt-4 text-[15px] leading-relaxed sm:text-lg",
            isLight ? "text-white/85" : "text-gunmetal-muted"
          )}
        >
          {description}
        </motion.p>
      ) : null}
    </div>
  );
}
