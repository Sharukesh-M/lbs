import type { Metadata } from "next";
import { Info } from "lucide-react";
import { getPublishedSiteSettings } from "@/lib/cms/public-data";
import { PageHero } from "@/components/sections/PageHero";
import { ContactCards } from "@/components/sections/ContactCards";
import { ScrollReveal } from "@/components/animations/ScrollReveal";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Connect directly with Logic Break Solutions via email (logicbreaksolutions@gmail.com) or phone & WhatsApp (+91 6369959510). Operating Location: India // Global Clients.",
};

export default async function ContactPage() {
  const siteSettings = await getPublishedSiteSettings();

  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        eyebrow="Contact"
        title="Connect directly with Logic Break Solutions."
        description={siteSettings.contactDescription}
      />

      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ContactCards settings={siteSettings} />
        </div>
      </section>

      <section className="border-t border-border-subtle bg-buttercream-soft py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex items-start gap-3 rounded-2xl border border-misty-blue bg-white p-5 sm:p-6">
              <Info
                className="mt-0.5 h-5 w-5 shrink-0 text-electric-blue"
                aria-hidden="true"
              />
              <div className="space-y-1">
                <p className="font-display text-lg text-gunmetal">
                  Direct WhatsApp &amp; Email Communication
                </p>
                <p className="text-sm leading-relaxed text-gunmetal-muted">
                  Direct links above open WhatsApp ({siteSettings.whatsappNumber}) and email ({siteSettings.officialEmail}) immediately.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
