import type { Metadata } from "next";
import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { IMAGES, SITE_INFO } from "@/data/siteData";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "A legacy of purity and trust in Kilimanoor, Kerala. Learn about Rainbow Jewellers' craftsmanship and heritage.",
};

export default function AboutPage() {
  return (
    <main className="flex-grow w-full max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-12 md:py-24 flex flex-col gap-16 md:gap-32">
      {/* Hero Section */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-gutter items-center">
        <div className="md:col-span-5 flex flex-col gap-6 md:pr-12">
          <h1 className="animate-fade-up font-display-lg-mobile text-display-lg-mobile md:font-display-lg md:text-display-lg text-primary">
            A Legacy of Purity &amp; Trust.
          </h1>
          <p className="animate-fade-up delay-100 font-body-lg text-body-lg text-on-surface-variant text-balance">
            Established in the heart of Kerala, Rainbow Jewellers has been a
            symbol of uncompromising quality and exquisite craftsmanship for
            generations. We weave tradition into contemporary elegance.
          </p>
        </div>
        <div className="md:col-span-7 h-[614px] min-h-[400px] w-full rounded-DEFAULT overflow-hidden relative animate-fade-in delay-200 group">
          <Image
            src={IMAGES.aboutHero}
            alt="Curated interior of Rainbow Jewellers boutique in Kerala"
            fill
            priority
            className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
          />
        </div>
      </section>

      {/* Bento Grid: Business Info & Values */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
        <Reveal delay={0}>
          <div className="h-full bg-surface-container-lowest border border-outline-variant rounded-DEFAULT p-8 flex flex-col gap-4 transition-all duration-500 ease-out hover:-translate-y-1 hover:shadow-[0_12px_30px_-10px_rgba(119,90,25,0.12)]">
            <span className="material-symbols-outlined text-primary text-4xl icon-fill">
              location_on
            </span>
            <h3 className="font-headline-sm text-headline-sm text-on-background">
              Our Home
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Proudly serving the community from our flagship store in Kilimanoor,
              Kerala. A destination for discerning patrons seeking timeless
              pieces.
            </p>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="h-full bg-surface-container-lowest border border-outline-variant rounded-DEFAULT p-8 flex flex-col gap-4 transition-all duration-500 ease-out hover:-translate-y-1 hover:shadow-[0_12px_30px_-10px_rgba(119,90,25,0.12)]">
            <span className="material-symbols-outlined text-primary text-4xl icon-fill">
              star
            </span>
            <div className="flex items-end gap-2">
              <h3 className="font-display-lg-mobile text-display-lg-mobile text-on-background m-0 leading-none">
                {SITE_INFO.rating}
              </h3>
              <span className="font-label-sm text-label-sm text-secondary pb-1">
                / 5.0 Rating
              </span>
            </div>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Built on decades of unwavering customer trust, professional service,
              and a commitment to authenticity.
            </p>
          </div>
        </Reveal>

        <Reveal delay={240}>
          <div className="h-full bg-surface-container-lowest border border-outline-variant rounded-DEFAULT p-8 flex flex-col gap-4 transition-all duration-500 ease-out hover:-translate-y-1 hover:shadow-[0_12px_30px_-10px_rgba(119,90,25,0.12)]">
            <span className="material-symbols-outlined text-primary text-4xl icon-fill">
              local_shipping
            </span>
            <h3 className="font-headline-sm text-headline-sm text-on-background">
              Secure Delivery
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant">
              We extend our exceptional service beyond our showroom doors,
              offering reliable and insured delivery services directly to you.
            </p>
          </div>
        </Reveal>
      </section>

      {/* Craftsmanship Section */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-gutter items-center">
        <Reveal className="order-2 md:order-1">
          <div className="group h-[512px] min-h-[300px] w-full rounded-DEFAULT overflow-hidden relative">
            <Image
              src={IMAGES.aboutCraftsmanship}
              alt="Master artisan hands inspecting an intricately designed 22K gold necklace"
              fill
              className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
            />
          </div>
        </Reveal>
        <Reveal delay={140} className="order-1 md:order-2">
          <div className="flex flex-col gap-6 md:pl-12">
            <h2 className="font-headline-md text-headline-md text-primary">
              The Art of Fine Jewelry
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Every piece at Rainbow Jewellers is a testament to meticulous
              craftsmanship. We source only the finest materials, ensuring purity
              and brilliance. Our master artisans blend traditional Kerala design
              philosophies with modern aesthetics, creating heirlooms that
              transcend generations.
            </p>
            <p className="font-body-md text-body-md text-on-surface-variant">
              We invite you to experience the warmth of our hospitality and the
              enduring beauty of our collections.
            </p>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
