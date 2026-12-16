import * as React from "react";
import { HeroAnimation } from "@/components/animations/HeroAnimation";

interface HeroVisualSlotProps {
  /**
   * Drop-in slot for a future custom animation component or interactive template.
   * When omitted, renders <HeroAnimation />.
   */
  customAnimation?: React.ReactNode;
}

export function HeroVisualSlot({ customAnimation }: HeroVisualSlotProps) {
  if (customAnimation) {
    return <div className="relative w-full">{customAnimation}</div>;
  }

  return <HeroAnimation />;
}
