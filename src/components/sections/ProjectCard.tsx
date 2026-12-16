import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { PublicProject } from "@/lib/cms/public-data";
import { SafeRichText } from "@/components/ui/SafeRichText";
import { AsyncImage } from "@/components/animations/LoadingIndicator";
import { ShaderImage } from "@/components/effects/ShaderImage";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: PublicProject;
  className?: string;
}

function getCategoryBadgeVariant(category: PublicProject["category"]) {
  switch (category) {
    case "AI":
      return "violet" as const;
    case "Web":
    case "SaaS":
      return "electric" as const;
    case "Mobile":
      return "plum" as const;
    case "Creative":
      return "misty" as const;
  }
}

export function ProjectCard({ project, className }: ProjectCardProps) {
  return (
    <article
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-[24px] border border-border-subtle bg-white transition-all duration-300 hover:-translate-y-1 hover:border-violet/40 hover:shadow-sm",
        className
      )}
    >
      <ShaderImage className="border-b border-border-subtle bg-buttercream-soft">
        {project.image ? (
          <AsyncImage
            src={project.image}
            alt={project.imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            wrapperClassName="aspect-16/10 w-full"
            className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04]"
          />
        ) : (
          <div className="flex aspect-16/10 w-full flex-col justify-between p-5">
            <div className="flex items-center justify-between gap-2">
              <Badge variant={getCategoryBadgeVariant(project.category)}>
                {project.category}
              </Badge>
              <Badge variant="neutral">{project.status}</Badge>
            </div>
            <div className="my-2 flex flex-1 items-center justify-center overflow-hidden">
              <Image
                src={project.visualFallback}
                alt={project.imageAlt}
                width={320}
                height={220}
                className="h-28 w-auto object-contain transition-transform duration-300 ease-out group-hover:scale-[1.04]"
              />
            </div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-plum-wine">
              PROJECT {project.number}
            </p>
          </div>
        )}
      </ShaderImage>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div className="space-y-4">
          <h3 className="font-display text-2xl font-normal leading-tight text-gunmetal">
            {project.name}
          </h3>

          {project.description ? (
            <p className="text-sm leading-relaxed text-gunmetal-muted">
              {project.description}
            </p>
          ) : project.fullDescription ? (
            <SafeRichText
              content={project.fullDescription}
              className="line-clamp-3 text-sm leading-relaxed text-gunmetal-muted"
            />
          ) : (
            <p className="text-sm leading-relaxed text-gunmetal-muted">
              Project description, key capabilities, technology stack, and architecture specifications pending supplied content.
            </p>
          )}

          {project.capabilities.length > 0 ? (
            <ul className="space-y-1.5 text-sm text-gunmetal">
              {project.capabilities.map((cap) => (
                <li key={cap}>• {cap}</li>
              ))}
            </ul>
          ) : null}
        </div>

        <div className="mt-6 border-t border-border-subtle pt-4">
          {project.techStack.length > 0 ? (
            <div className="mb-4 flex flex-wrap gap-1.5">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full bg-misty-soft px-2.5 py-1 font-mono text-[11px] text-gunmetal"
                >
                  {tech}
                </span>
              ))}
            </div>
          ) : null}

          <div className="flex flex-wrap items-center gap-3">
            {project.architectureSpecHref ? (
              <Link
                href={project.architectureSpecHref}
                className="inline-flex min-h-9 items-center gap-1.5 text-sm font-semibold text-plum-wine transition-colors hover:text-violet"
              >
                Architecture Specifications
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            ) : (
              <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-gunmetal-muted">
                50+ Projects Completed Track Record
              </span>
            )}
            {project.externalUrl ? (
              <a
                href={project.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-9 items-center gap-1 text-xs font-semibold text-electric-blue hover:underline"
              >
                Live Project
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
}
