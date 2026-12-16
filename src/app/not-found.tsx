import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="bg-buttercream pt-32 pb-24 sm:pt-40 sm:pb-32">
      <div className="mx-auto max-w-2xl px-4 text-center sm:px-6">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-plum-wine">
          404 · Page Not Found
        </p>
        <h1 className="mt-3 font-display text-3xl font-bold text-gunmetal sm:text-4xl">
          The page you requested could not be found.
        </h1>
        <p className="mt-4 text-base text-gunmetal-muted">
          Return to the homepage or explore our services and direct contact
          channels.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/" variant="primary" size="lg">
            Back to Home
          </ButtonLink>
          <ButtonLink href="/contact" variant="secondary" size="lg">
            Contact Us
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
