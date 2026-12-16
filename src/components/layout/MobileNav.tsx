"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, ChevronDown, X } from "lucide-react";
import { siteConfig, type NavItem } from "@/data/site";
import { motionConfig } from "@/lib/motion-config";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { cn } from "@/lib/utils";

interface MobileNavProps {
  pathname: string;
  logoSrc?: string | null;
  navItems?: NavItem[];
}

const noopSubscribe = () => () => {};

/**
 * Spacious paper-style mobile & tablet navigation drawer:
 * - Animated hamburger-to-close icon morph
 * - Staggered editorial link reveals
 * - Body scroll lock + Escape + backdrop dismissal + keyboard focus handling
 */
export function MobileNav({
  pathname,
  logoSrc,
  navItems = siteConfig.navItems,
}: MobileNavProps) {
  const prefersReducedMotion = useReducedMotion();
  const isClient = React.useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false
  );
  const [openPathname, setOpenPathname] = React.useState<string | null>(null);
  const [servicesExpanded, setServicesExpanded] = React.useState(true);
  const open = openPathname === pathname;
  const closeButtonRef = React.useRef<HTMLButtonElement | null>(null);

  const closeDrawer = React.useCallback(() => {
    setOpenPathname(null);
  }, []);

  React.useEffect(() => {
    if (!open) return;

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenPathname(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const drawerContent = (
    <AnimatePresence>
      {open ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={closeDrawer}
            aria-hidden="true"
            className="fixed inset-0 bg-gunmetal/30 backdrop-blur-xs"
          />

          <motion.div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={
              prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: "100%" }
            }
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, x: 0 }}
            exit={
              prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: "100%" }
            }
            transition={{ duration: 0.28, ease: motionConfig.easing.out }}
            className="fixed inset-y-0 right-0 flex w-full max-w-md flex-col bg-buttercream-soft shadow-xl"
          >
            {/* Header */}
            <div className="flex h-[74px] shrink-0 items-center justify-between border-b border-border-subtle px-5 sm:px-6">
              <BrandLogo asLink={false} src={logoSrc} />
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeDrawer}
                aria-label="Close navigation menu"
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-border-subtle bg-white text-gunmetal transition-colors hover:bg-buttercream cursor-pointer"
              >
                <X className="h-5 w-5" strokeWidth={1.75} />
              </button>
            </div>

            {/* Spacious Staggered Editorial Links */}
            <nav
              aria-label="Mobile navigation links"
              className="flex-1 overflow-y-auto px-5 py-6 sm:px-6"
            >
              <div className="flex flex-col gap-1">
                {navItems.map((item, idx) => {
                  const isActive =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(item.href);

                  return (
                    <motion.div
                      key={item.href}
                      initial={
                        prefersReducedMotion ? false : { opacity: 0, y: 12 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.3,
                        delay: prefersReducedMotion ? 0 : 0.06 + idx * 0.045,
                        ease: motionConfig.easing.out,
                      }}
                      className="border-b border-border-subtle/70 py-1.5"
                    >
                      {item.children ? (
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <Link
                              href={item.href}
                              onClick={closeDrawer}
                              className={cn(
                                "flex min-h-11 flex-1 items-center font-display text-2xl font-normal tracking-tight",
                                isActive ? "text-plum-wine italic" : "text-gunmetal"
                              )}
                            >
                              {item.label}
                            </Link>
                            <button
                              type="button"
                              onClick={() =>
                                setServicesExpanded((prev) => !prev)
                              }
                              aria-expanded={servicesExpanded}
                              aria-label="Toggle service sub-links"
                              className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-full text-gunmetal-muted hover:bg-white/60 cursor-pointer"
                            >
                              <ChevronDown
                                className={cn(
                                  "h-4 w-4 transition-transform duration-200",
                                  servicesExpanded && "rotate-180"
                                )}
                                strokeWidth={1.75}
                              />
                            </button>
                          </div>
                          <AnimatePresence initial={false}>
                            {servicesExpanded ? (
                              <motion.div
                                initial={
                                  prefersReducedMotion
                                    ? false
                                    : { opacity: 0, height: 0 }
                                }
                                animate={{ opacity: 1, height: "auto" }}
                                exit={
                                  prefersReducedMotion
                                    ? { opacity: 0 }
                                    : { opacity: 0, height: 0 }
                                }
                                transition={{ duration: 0.2 }}
                                className="mt-1 mb-2 ml-2 flex flex-col gap-1 overflow-hidden border-l border-plum-wine/25 pl-4"
                              >
                                {item.children.map((child) => (
                                  <Link
                                    key={child.href}
                                    href={child.href}
                                    onClick={closeDrawer}
                                    className={cn(
                                      "flex min-h-10 items-center text-sm font-medium",
                                      pathname === child.href
                                        ? "text-plum-wine"
                                        : "text-gunmetal-muted hover:text-gunmetal"
                                    )}
                                  >
                                    {child.label}
                                  </Link>
                                ))}
                              </motion.div>
                            ) : null}
                          </AnimatePresence>
                        </div>
                      ) : (
                        <Link
                          href={item.href}
                          onClick={closeDrawer}
                          className={cn(
                            "flex min-h-11 items-center font-display text-2xl font-normal tracking-tight",
                            isActive ? "text-plum-wine italic" : "text-gunmetal"
                          )}
                        >
                          {item.label}
                        </Link>
                      )}
                    </motion.div>
                  );
                })}
              </div>
            </nav>

            {/* Drawer Footer CTA */}
            <div className="shrink-0 border-t border-border-subtle bg-white p-5 sm:p-6">
              <Link
                href="/contact"
                onClick={closeDrawer}
                className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-plum-wine px-5 py-3 text-base font-medium text-white transition-colors hover:bg-plum-wine-deep"
              >
                Connect Directly
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() =>
          setOpenPathname((prev) => (prev === pathname ? null : pathname))
        }
        aria-expanded={open}
        aria-controls="mobile-navigation-drawer"
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-border-subtle bg-white/90 text-gunmetal transition-colors hover:bg-buttercream cursor-pointer"
      >
        {/* Animated hamburger-to-close icon */}
        <span className="relative flex h-4 w-5 flex-col items-center justify-center">
          <motion.span
            animate={
              prefersReducedMotion
                ? undefined
                : open
                  ? { rotate: 45, y: 0 }
                  : { rotate: 0, y: -5 }
            }
            transition={{ duration: 0.22, ease: motionConfig.easing.out }}
            className="absolute h-[1.75px] w-5 rounded-full bg-current"
          />
          <motion.span
            animate={
              prefersReducedMotion
                ? undefined
                : open
                  ? { opacity: 0, scaleX: 0 }
                  : { opacity: 1, scaleX: 1 }
            }
            transition={{ duration: 0.16 }}
            className="absolute h-[1.75px] w-5 rounded-full bg-current"
          />
          <motion.span
            animate={
              prefersReducedMotion
                ? undefined
                : open
                  ? { rotate: -45, y: 0 }
                  : { rotate: 0, y: 5 }
            }
            transition={{ duration: 0.22, ease: motionConfig.easing.out }}
            className="absolute h-[1.75px] w-5 rounded-full bg-current"
          />
        </span>
      </button>

      {isClient ? createPortal(drawerContent, document.body) : null}
    </div>
  );
}
