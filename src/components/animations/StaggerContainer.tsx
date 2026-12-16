"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  motionConfig,
  revealUpVariants,
  staggerContainerVariants,
} from "@/lib/motion-config";

interface StaggerContainerProps {
  children: React.ReactNode;
  className?: string;
  triggerOnMount?: boolean;
}

export function StaggerContainer({
  children,
  className,
  triggerOnMount = false,
}: StaggerContainerProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  if (triggerOnMount) {
    return (
      <motion.div
        variants={staggerContainerVariants}
        initial="hidden"
        animate="visible"
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      variants={staggerContainerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={motionConfig.viewport}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerItemProps {
  children: React.ReactNode;
  className?: string;
}

export function StaggerItem({ children, className }: StaggerItemProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div variants={revealUpVariants} className={className}>
      {children}
    </motion.div>
  );
}
