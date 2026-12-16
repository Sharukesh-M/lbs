"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  projectCategories,
  projects as fallbackProjects,
  type ProjectCategory,
} from "@/data/projects";
import type { PublicProject } from "@/lib/cms/public-data";
import { motionConfig } from "@/lib/motion-config";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { cn } from "@/lib/utils";

type FilterCategory = "All" | ProjectCategory;

export function PortfolioGrid({
  projects = fallbackProjects,
}: {
  projects?: PublicProject[];
} = {}) {
  const prefersReducedMotion = useReducedMotion();
  const [selectedCategory, setSelectedCategory] =
    React.useState<FilterCategory>("All");

  const filteredProjects = React.useMemo(() => {
    if (selectedCategory === "All") return projects;
    return projects.filter((project) => project.category === selectedCategory);
  }, [selectedCategory, projects]);

  return (
    <div>
      {/* Animated Category Filter Bar */}
      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="flex flex-wrap items-center gap-2"
      >
        {projectCategories.map((category) => {
          const isActive = selectedCategory === category;
          const count =
            category === "All"
              ? projects.length
              : projects.filter((p) => p.category === category).length;

          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelectedCategory(category)}
              className={cn(
                "relative inline-flex min-h-11 items-center gap-2 rounded-xl border px-4 py-2 text-sm font-medium transition-colors cursor-pointer",
                isActive
                  ? "border-electric-blue text-white"
                  : "border-border-subtle bg-white text-gunmetal hover:bg-buttercream-soft"
              )}
            >
              {isActive ? (
                <motion.span
                  layoutId="portfolio-active-filter-pill"
                  transition={{
                    type: "spring",
                    stiffness: 380,
                    damping: 32,
                  }}
                  className="absolute inset-0 rounded-[11px] bg-electric-blue"
                />
              ) : null}
              <span className="relative z-10">{category}</span>
              <span
                className={cn(
                  "relative z-10 rounded-full px-2 py-0.5 font-mono text-[11px]",
                  isActive
                    ? "bg-white/20 text-white"
                    : "bg-buttercream-soft text-gunmetal-muted"
                )}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Animated Filtered Grid */}
      <motion.div
        layout={!prefersReducedMotion}
        className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.slug}
              layout={!prefersReducedMotion}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
              transition={{
                duration: 0.28,
                delay: prefersReducedMotion ? 0 : index * 0.04,
                ease: motionConfig.easing.out,
              }}
              className="h-full"
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
