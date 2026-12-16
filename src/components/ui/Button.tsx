import * as React from "react";
import Link from "next/link";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "inline-flex max-w-full items-center justify-center gap-2 text-center font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet disabled:pointer-events-none disabled:opacity-50 whitespace-normal sm:whitespace-nowrap cursor-pointer",
  {
    variants: {
      variant: {
        primary:
          "bg-plum-wine text-white hover:bg-plum-wine-deep border border-transparent",
        secondary:
          "bg-white text-gunmetal border border-border-strong hover:bg-buttercream-soft",
        electric:
          "bg-electric-blue text-white hover:bg-electric-blue-hover border border-transparent",
        buttercream:
          "bg-buttercream text-gunmetal hover:bg-white border border-border-subtle",
        outlineLight:
          "bg-transparent text-white border border-white/35 hover:bg-white/10",
        ghost: "bg-transparent text-gunmetal hover:bg-buttercream-soft",
      },
      size: {
        sm: "min-h-10 px-4 py-2 text-sm rounded-full",
        md: "min-h-11 px-5 py-2.5 text-sm rounded-full",
        lg: "min-h-12 px-7 py-3 text-[15px] rounded-full",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export function Button({
  className,
  variant,
  size,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export interface ButtonLinkProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement>,
    VariantProps<typeof buttonVariants> {
  href: string;
  external?: boolean;
}

export function ButtonLink({
  href,
  external = false,
  className,
  variant,
  size,
  children,
  ...props
}: ButtonLinkProps) {
  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(buttonVariants({ variant, size }), className)}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <Link
      href={href}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    >
      {children}
    </Link>
  );
}
