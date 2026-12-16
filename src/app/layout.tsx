import type { Metadata } from "next";
import { fontClassNames } from "@/lib/fonts";
import { siteConfig } from "@/data/site";
import { resolveBrandLogo } from "@/lib/brand-assets";
import { getPublishedSiteSettings } from "@/lib/cms/public-data";
import { SiteChrome } from "@/components/layout/SiteChrome";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: `${siteConfig.companyName} | Intelligent Software, AI & Digital Solutions`,
    template: `%s | ${siteConfig.companyName}`,
  },
  description: siteConfig.description,
  keywords: [
    "Logic Break Solutions",
    "custom software development",
    "AI automation solutions",
    "agentic AI",
    "SaaS product development",
    "college final year projects",
    "academic project solutions",
    "digital marketing and video editing",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.siteUrl,
    siteName: siteConfig.companyName,
    title: `${siteConfig.companyName} | ${siteConfig.heroHeadline}`,
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.companyName} | ${siteConfig.heroHeadline}`,
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const preHydrationIntroScript = `(function(){try{var p=window.location.pathname==="/";var r=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;document.documentElement.dataset.lbsIntro=(p&&!r)?"pending":"done";}catch(e){document.documentElement.dataset.lbsIntro="done";}})();`;

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const [resolvedLogo, siteSettings] = await Promise.all([
    Promise.resolve(resolveBrandLogo()),
    getPublishedSiteSettings(),
  ]);

  return (
    <html
      lang="en"
      className={`${fontClassNames} antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{ __html: preHydrationIntroScript }}
        />
      </head>
      <body className="flex min-h-screen flex-col bg-white text-gunmetal">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-65 focus:rounded-full focus:bg-plum-wine focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to main content
        </a>
        <SiteChrome logo={resolvedLogo} siteSettings={siteSettings}>
          {children}
        </SiteChrome>
      </body>
    </html>
  );
}
