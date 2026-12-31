import type { Metadata } from "next";
import { Reveal } from "@/components/Reveal";
import { SITE_INFO } from "@/data/siteData";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Visit Rainbow Jewellers in Kilimanoor, Thiruvananthapuram, or reach us by phone or WhatsApp.",
};

export default function ContactPage() {
  return (
    <main className="flex-grow w-full max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-12 md:py-24 flex flex-col gap-16">
      {/* Centered Editorial Header */}
      <header className="text-center max-w-2xl mx-auto flex flex-col items-center">
        <span className="animate-fade-up font-label-sm text-label-sm uppercase text-primary tracking-[0.15em] mb-4">
          {SITE_INFO.locationShort}
        </span>
        <h1 className="animate-fade-up delay-100 font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-on-background mb-4">
          Get in Touch
        </h1>
        <div className="w-16 h-[1px] bg-primary mb-6 animate-line-expand delay-200" />
        <p className="animate-fade-up delay-200 font-body-lg text-body-lg text-on-surface-variant">
          We&apos;d love to hear from you. Visit our showroom or contact us
          directly.
        </p>
      </header>

      {/* Balanced 3-Column Contact Cards */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
        <Reveal delay={0}>
          <div className="h-full flex flex-col gap-3 p-8 bg-surface-container-lowest border-[0.5px] border-outline-variant rounded-lg transition-all duration-500 ease-out hover:-translate-y-1 hover:shadow-[0_12px_30px_-10px_rgba(119,90,25,0.12)]">
            <span className="material-symbols-outlined text-primary text-3xl mb-1 icon-fill">
              location_on
            </span>
            <h2 className="font-headline-sm text-headline-sm text-on-background">
              Location
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              {SITE_INFO.address}
            </p>
            <a
              href={SITE_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-auto pt-2 font-label-sm text-label-sm uppercase tracking-wider text-primary hover:opacity-75 transition-opacity inline-flex items-center gap-1 w-fit"
            >
              Get Directions
              <span className="material-symbols-outlined text-base">
                arrow_outward
              </span>
            </a>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="h-full flex flex-col gap-3 p-8 bg-surface-container-lowest border-[0.5px] border-outline-variant rounded-lg transition-all duration-500 ease-out hover:-translate-y-1 hover:shadow-[0_12px_30px_-10px_rgba(119,90,25,0.12)]">
            <span className="material-symbols-outlined text-primary text-3xl mb-1 icon-fill">
              call
            </span>
            <h2 className="font-headline-sm text-headline-sm text-on-background">
              Contact
            </h2>
            <a
              href={`tel:${SITE_INFO.phone}`}
              className="font-body-lg text-body-lg font-medium text-on-surface hover:text-primary transition-colors w-fit"
            >
              {SITE_INFO.phone}
            </a>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Direct showroom enquiries &amp; bridal appointments.
            </p>
          </div>
        </Reveal>

        <Reveal delay={240}>
          <div className="h-full flex flex-col gap-3 p-8 bg-surface-container-lowest border-[0.5px] border-outline-variant rounded-lg transition-all duration-500 ease-out hover:-translate-y-1 hover:shadow-[0_12px_30px_-10px_rgba(119,90,25,0.12)]">
            <span className="material-symbols-outlined text-primary text-3xl mb-1 icon-fill">
              schedule
            </span>
            <h2 className="font-headline-sm text-headline-sm text-on-background">
              Hours
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              {SITE_INFO.hoursShort}
            </p>
            <p className="font-body-md text-body-md text-secondary">
              Welcome for personal visits throughout the week.
            </p>
          </div>
        </Reveal>
      </section>

      {/* Consultation & Direct Action Panel */}
      <Reveal delay={160}>
        <section className="bg-surface-container-low/70 border-[0.5px] border-outline-variant rounded-lg p-8 md:p-12 text-center flex flex-col items-center gap-6">
          <h2 className="font-headline-md text-headline-md text-primary">
            Personal Showroom Consultation
          </h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
            Connect with our specialists for 22K gold jewellery, diamond rings,
            and bridal collection enquiries, or visit our showroom in
            Kilimanoor.
          </p>
          <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-4 pt-2 w-full sm:w-auto">
            <a
              href={`tel:${SITE_INFO.phone}`}
              className="flex items-center justify-center gap-2 bg-inverse-surface text-on-tertiary px-8 py-4 rounded-DEFAULT font-label-sm text-label-sm hover:bg-on-surface hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 w-full sm:w-auto uppercase tracking-wider shadow-sm"
            >
              <span className="material-symbols-outlined text-lg">call</span>
              Call Now
            </a>
            <a
              href={SITE_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-transparent border border-primary text-primary px-8 py-4 rounded-DEFAULT font-label-sm text-label-sm hover:bg-primary/5 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 w-full sm:w-auto uppercase tracking-wider"
            >
              <span className="material-symbols-outlined text-lg">chat</span>
              Enquire on WhatsApp
            </a>
          </div>
        </section>
      </Reveal>
    </main>
  );
}
