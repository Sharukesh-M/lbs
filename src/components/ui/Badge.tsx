import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium tracking-wide border",
  {
    variants: {
      variant: {
        neutral: "bg-buttercream-soft text-gunmetal border-border-subtle",
        misty: "bg-misty-soft text-gunmetal border-misty-blue",
        electric: "bg-electric-blue/10 text-electric-blue border-electric-blue/25",
        violet: "bg-violet/10 text-violet border-violet/25",
        plum: "bg-plum-wine/10 text-plum-wine border-plum-wine/25",
        buttercream: "bg-buttercream text-gunmetal border-border-subtle",
        lightOnDark: "bg-white/12 text-white border-white/25",
      },
    },
    defaultVariants: {
      variant: "neutral",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
