"use client";

import {
  ArrowUpRight,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { siteConfig } from "@/data/site";
import type { PublicSiteSettings } from "@/lib/cms/public-data";
import { Badge } from "@/components/ui/Badge";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/StaggerContainer";

export function ContactCards({
  settings,
}: {
  settings?: PublicSiteSettings;
} = {}) {
  const whatsappDisplay =
    settings?.whatsappNumber ?? siteConfig.contact.whatsapp.displayValue;
  const whatsappHref =
    settings?.whatsappHref ?? siteConfig.contact.whatsapp.href;
  const emailDisplay =
    settings?.officialEmail ?? siteConfig.contact.email.displayValue;
  const emailHref = settings?.emailHref ?? siteConfig.contact.email.href;
  const phoneDisplay =
    settings?.contactNumber ?? siteConfig.contact.phone.displayValue;
  const phoneHref = settings?.phoneHref ?? siteConfig.contact.phone.href;
  const trackRecordDisplay =
    settings?.trackRecordSummary ?? siteConfig.contact.workingHours.displayValue;
  const locationDisplay =
    settings?.operatingLocation ?? siteConfig.contact.location.displayValue;

  return (
    <div id="contact-channels" className="space-y-8">
      {/* Animated Direct Communication Channels */}
      <StaggerContainer className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {/* WhatsApp Card */}
        <StaggerItem>
          <article className="flex h-full flex-col justify-between rounded-2xl border border-border-subtle bg-white p-6 transition-shadow duration-200 hover:shadow-xs">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-electric-blue/10 text-electric-blue">
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                </span>
                <Badge variant="electric">WhatsApp</Badge>
              </div>
              <h2 className="mt-5 font-display text-xl font-normal text-gunmetal">
                WhatsApp
              </h2>
              <p className="mt-4 rounded-xl bg-buttercream-soft px-3.5 py-2.5 font-mono text-xs text-gunmetal break-all">
                {whatsappDisplay}
              </p>
            </div>
            <div className="mt-6">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-electric-blue px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-electric-blue-hover"
              >
                Message on WhatsApp
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </article>
        </StaggerItem>

        {/* Official Email Card */}
        <StaggerItem>
          <article className="flex h-full flex-col justify-between rounded-2xl border border-border-subtle bg-white p-6 transition-shadow duration-200 hover:shadow-xs">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-plum-wine/10 text-plum-wine">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </span>
                <Badge variant="plum">Official Email</Badge>
              </div>
              <h2 className="mt-5 font-display text-xl font-normal text-gunmetal">
                Email
              </h2>
              <p className="mt-4 rounded-xl bg-buttercream-soft px-3.5 py-2.5 font-mono text-xs text-gunmetal break-all">
                {emailDisplay}
              </p>
            </div>
            <div className="mt-6">
              <a
                href={emailHref}
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-plum-wine px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-plum-wine-deep"
              >
                Send Email
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </article>
        </StaggerItem>

        {/* Direct Phone Card */}
        <StaggerItem>
          <article className="flex h-full flex-col justify-between rounded-2xl border border-border-subtle bg-white p-6 transition-shadow duration-200 hover:shadow-xs">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-misty-soft text-gunmetal">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <Badge variant="misty">Direct Line</Badge>
              </div>
              <h2 className="mt-5 font-display text-xl font-normal text-gunmetal">
                Phone
              </h2>
              <p className="mt-4 rounded-xl bg-buttercream-soft px-3.5 py-2.5 font-mono text-xs text-gunmetal break-all">
                {phoneDisplay}
              </p>
            </div>
            <div className="mt-6">
              <a
                href={phoneHref}
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-border-strong bg-white px-4 py-2.5 text-sm font-medium text-gunmetal transition-colors hover:bg-buttercream-soft"
              >
                Call {phoneDisplay}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </article>
        </StaggerItem>
      </StaggerContainer>

      {/* Track Record & Operations */}
      <ScrollReveal>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-border-subtle bg-buttercream p-6">
            <div className="flex items-center gap-3">
              <Clock className="h-5 w-5 text-plum-wine" aria-hidden="true" />
              <h2 className="font-display text-lg font-normal text-gunmetal">
                Company Track Record
              </h2>
            </div>
            <p className="mt-3 text-sm font-medium text-gunmetal">
              {trackRecordDisplay}
            </p>
          </div>

          <div className="rounded-2xl border border-border-subtle bg-white p-6">
            <div className="flex items-center gap-3">
              <MapPin className="h-5 w-5 text-electric-blue" aria-hidden="true" />
              <h2 className="font-display text-lg font-normal text-gunmetal">
                Operating Location
              </h2>
            </div>
            <p className="mt-3 font-mono text-sm text-gunmetal">
              {locationDisplay}
            </p>
          </div>
        </div>
      </ScrollReveal>
    </div>
  );
}
