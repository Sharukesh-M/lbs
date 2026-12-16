import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  BrainCircuit,
  Check,
  Code2,
  GraduationCap,
  Palette,
} from "lucide-react";
import type { ServiceCategory } from "@/data/services";
import { ShaderImage } from "@/components/effects/ShaderImage";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

const iconMap = {
  Code2,
  BrainCircuit,
  GraduationCap,
  Palette,
} as const;

const accentStyles: Record<
  ServiceCategory["accent"],
  {
    iconBg: string;
    badgeVariant: "electric" | "violet" | "plum" | "misty";
    hoverBorder: string;
  }
> = {
  electric: {
    iconBg: "bg-electric-blue/10 text-electric-blue group-hover:bg-electric-blue group-hover:text-white",
    badgeVariant: "electric",
    hoverBorder: "hover:border-electric-blue/45",
  },
  violet: {
    iconBg: "bg-violet/10 text-violet group-hover:bg-violet group-hover:text-white",
    badgeVariant: "violet",
    hoverBorder: "hover:border-violet/45",
  },
  plum: {
    iconBg: "bg-plum-wine/10 text-plum-wine group-hover:bg-plum-wine group-hover:text-white",
    badgeVariant: "plum",
    hoverBorder: "hover:border-plum-wine/45",
  },
  misty: {
    iconBg: "bg-misty-soft text-gunmetal border border-misty-blue group-hover:bg-electric-blue group-hover:text-white group-hover:border-electric-blue",
    badgeVariant: "misty",
    hoverBorder: "hover:border-electric-blue/40",
  },
};

interface ServiceCardProps {
  service: ServiceCategory;
  showIllustration?: boolean;
  className?: string;
}

export function ServiceCard({
  service,
  showIllustration = true,
  className,
}: ServiceCardProps) {
  const Icon = iconMap[service.iconName];
  const style = accentStyles[service.accent];

  return (
    <article
      className={cn(
        "group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-border-subtle bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-sm",
        style.hoverBorder,
        className
      )}
    >
      <div>
        {showIllustration ? (
          <ShaderImage className="border-b border-border-subtle bg-buttercream-soft/70">
            <div className="relative flex h-36 w-full items-center justify-center px-5 py-3 sm:h-44 sm:px-6 sm:py-4">
              <Image
                src={service.illustration}
                alt={service.illustrationAlt}
                width={420}
                height={290}
                className="h-full w-auto object-contain transition-transform duration-300 ease-out group-hover:scale-[1.04]"
              />
            </div>
          </ShaderImage>
        ) : null}

        <div className="p-5 sm:p-7">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <span
              className={cn(
                "inline-flex h-11 w-11 items-center justify-center rounded-xl transition-all duration-300 group-hover:scale-105 group-hover:-rotate-2",
                style.iconBg
              )}
            >
              <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            </span>
            <Badge variant={style.badgeVariant}>{service.audience}</Badge>
          </div>

          <p className="mt-5 font-mono text-xs text-gunmetal-muted">
            CATEGORY {service.code}
          </p>
          <h3 className="mt-1.5 font-display text-xl font-bold text-gunmetal transition-colors duration-200 group-hover:text-plum-wine">
            {service.title}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-gunmetal-muted">
            {service.summary}
          </p>

          <ul className="mt-5 space-y-2 border-t border-border-subtle pt-5">
            {service.highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm text-gunmetal"
              >
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0 text-electric-blue"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="px-5 pb-5 sm:px-7 sm:pb-7">
        <Link
          href={service.href}
          className="inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-electric-blue transition-colors hover:text-electric-blue-hover"
        >
          Explore {service.shortTitle}
          <ArrowUpRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            strokeWidth={1.75}
            aria-hidden="true"
          />
        </Link>
      </div>
    </article>
  );
}
