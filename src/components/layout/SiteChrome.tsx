"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import type { ResolvedBrandLogo } from "@/lib/brand-assets";
import type { PublicSiteSettings } from "@/lib/cms/public-data";
import { IntroProvider } from "@/components/animations/IntroProvider";
import { PaperEffectProvider } from "@/components/effects/PaperEffectProvider";
import { PageTransitionCurtain } from "@/components/layout/PageTransitionCurtain";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

interface SiteChromeProps {
  logo: ResolvedBrandLogo;
  siteSettings: PublicSiteSettings;
  children: React.ReactNode;
}

/**
 * Wraps public routes with BrandIntro, Navbar, PageTransitionCurtain, and Footer.
 * Automatically renders clean standalone Admin UI without public chrome on `/admin/*`.
 */
export function SiteChrome({
  logo,
  siteSettings,
  children,
}: SiteChromeProps) {
  const pathname = usePathname();
  const isAdminRoute = pathname.startsWith("/admin");

  if (isAdminRoute) {
    return <>{children}</>;
  }

  return (
    <PaperEffectProvider>
      <IntroProvider logo={logo}>
        <PageTransitionCurtain>
          <Navbar
            logoSrc={siteSettings.brandLogoUrl || logo.src}
            navItems={siteSettings.navItems}
          />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer
            logoSrc={siteSettings.brandLogoUrl || logo.src}
            darkLogoSrc={siteSettings.brandDarkLogoUrl || logo.darkSrc}
            settings={siteSettings}
          />
        </PageTransitionCurtain>
      </IntroProvider>
    </PaperEffectProvider>
  );
}
