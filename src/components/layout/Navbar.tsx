"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { siteConfig, type NavItem } from "@/data/site";
import { motionConfig } from "@/lib/motion-config";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { MobileNav } from "@/components/layout/MobileNav";
import { cn } from "@/lib/utils";

interface NavbarProps {
  logoSrc?: string | null;
  navItems?: NavItem[];
}

const COMPACT_SCROLL_THRESHOLD = 45;

function subscribeScrollCompact(callback: () => void) {
  window.addEventListener("scroll", callback, { passive: true });
  return () => window.removeEventListener("scroll", callback);
}

function getCompactSnapshot(): boolean {
  return window.scrollY > COMPACT_SCROLL_THRESHOLD;
}

function getServerCompactSnapshot(): boolean {
  return false;
}

/**
 * Fixed responsive navigation:
 * - Transparent integrated top state on initial load
 * - Smooth spring-like compact paper bar transition on scroll across desktop & tablet
 * - Mobile animated hamburger drawer
 */
export function Navbar({ logoSrc, navItems = siteConfig.navItems }: NavbarProps) {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();
  const compact = React.useSyncExternalStore(
    subscribeScrollCompact,
    getCompactSnapshot,
    getServerCompactSnapshot
  );
  const [openServicesPath, setOpenServicesPath] = React.useState<string | null>(
    null
  );
  const servicesOpen = openServicesPath === pathname;

  return (
    <motion.header
      initial={prefersReducedMotion ? false : { opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: motionConfig.easing.out }}
      className="pointer-events-none fixed inset-x-0 top-0 z-40 flex justify-center transition-all duration-300"
    >
      <div
        className={cn(
          "pointer-events-auto flex w-full items-center justify-between gap-3 transition-all duration-300 ease-out sm:gap-4",
          compact
            ? "mx-2.5 mt-2 h-[54px] max-w-5xl rounded-2xl border border-border-subtle bg-buttercream-soft/94 px-3.5 shadow-xs backdrop-blur-md sm:mx-6 sm:mt-2.5 sm:h-[62px] sm:px-6"
            : "h-[64px] max-w-7xl border-b border-transparent bg-transparent px-4 sm:h-[80px] sm:px-6 lg:px-8"
        )}
      >
        <div
          className={cn(
            "shrink-0 transition-transform duration-300",
            compact ? "scale-95 origin-left" : "scale-100 origin-left"
          )}
        >
          <BrandLogo src={logoSrc} />
        </div>

        {/* Desktop navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-0.5 lg:flex xl:gap-1"
        >
          {navItems.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            if (item.children) {
              return (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => setOpenServicesPath(pathname)}
                  onMouseLeave={() => setOpenServicesPath(null)}
                >
                  <Link
                    href={item.href}
                    className={cn(
                      "inline-flex items-center gap-1 whitespace-nowrap rounded-full px-3 py-1.5 text-[13px] font-medium transition-colors duration-200 xl:px-3.5 xl:text-sm",
                      isActive
                        ? "bg-white text-plum-wine shadow-2xs"
                        : "text-gunmetal hover:bg-white/75"
                    )}
                  >
                    {item.label}
                    <ChevronDown
                      className={cn(
                        "h-3.5 w-3.5 transition-transform duration-200",
                        servicesOpen && "rotate-180"
                      )}
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </Link>

                  <AnimatePresence>
                    {servicesOpen ? (
                      <motion.div
                        initial={
                          prefersReducedMotion ? false : { opacity: 0, y: 6 }
                        }
                        animate={{ opacity: 1, y: 0 }}
                        exit={
                          prefersReducedMotion
                            ? { opacity: 0 }
                            : { opacity: 0, y: 4 }
                        }
                        transition={{
                          duration: 0.18,
                          ease: motionConfig.easing.out,
                        }}
                        className="absolute left-0 top-full w-80 pt-2"
                      >
                        <div className="rounded-2xl border border-border-subtle bg-white p-2 shadow-sm">
                          {item.children.map((child) => (
                            <Link
                              key={child.href}
                              href={child.href}
                              className={cn(
                                "block rounded-xl px-3.5 py-2.5 transition-colors",
                                pathname === child.href
                                  ? "bg-buttercream-soft text-plum-wine"
                                  : "hover:bg-buttercream-soft/60"
                              )}
                            >
                              <p className="text-sm font-semibold text-gunmetal">
                                {child.label}
                              </p>
                              <p className="mt-0.5 text-xs text-gunmetal-muted">
                                {child.description}
                              </p>
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "whitespace-nowrap rounded-full px-3 py-1.5 text-[13px] font-medium transition-colors duration-200 xl:px-3.5 xl:text-sm",
                  isActive
                    ? "bg-white text-plum-wine shadow-2xs"
                    : "text-gunmetal hover:bg-white/75"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <Link
            href="/contact"
            className={cn(
              "hidden min-h-10 items-center gap-1.5 whitespace-nowrap rounded-full bg-plum-wine px-4 py-2 text-[13px] font-medium text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-plum-wine-deep lg:inline-flex xl:text-sm",
              pathname.startsWith("/contact") && "ring-2 ring-violet/35 ring-offset-2"
            )}
          >
            Connect Directly
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          </Link>
          <MobileNav pathname={pathname} logoSrc={logoSrc} navItems={navItems} />
        </div>
      </div>
    </motion.header>
  );
}
