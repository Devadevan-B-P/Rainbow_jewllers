import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { FEATURED_COLLECTIONS, IMAGES, SITE_INFO } from "@/data/siteData";

export default function HomePage() {
  return (
    <main className="flex-grow">
      {/* Hero Section */}
      <section className="relative w-full h-[819px] min-h-[600px] flex items-center justify-center overflow-hidden">
        <Image
          src={IMAGES.homeHero}
          alt="Exquisite 22K gold necklace layered on soft warm ivory silk fabric"
          fill
          priority
          className="object-cover object-center z-0 animate-hero-zoom"
        />
        <div className="absolute inset-0 bg-background/30 z-10" />
        <div className="relative z-20 text-center px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto flex flex-col items-center">
          <h1 className="animate-fade-up font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-primary text-shadow mb-2">
            {SITE_INFO.name}
          </h1>
          <h2 className="animate-fade-up delay-100 font-headline-sm text-headline-sm text-on-surface-variant mb-6">
            {SITE_INFO.malayalamName}
          </h2>
          <p className="animate-fade-up delay-200 font-body-lg text-body-lg text-on-surface max-w-2xl mb-10 text-shadow">
            {SITE_INFO.tagline}
          </p>
          <div className="animate-fade-up delay-300 flex flex-col sm:flex-row gap-4">
            <Link
              href="/collections"
              className="bg-inverse-surface text-on-tertiary px-8 py-4 font-label-sm text-label-sm uppercase tracking-wider rounded hover:bg-on-surface hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 shadow-sm cursor-pointer"
            >
              Explore Collection
            </Link>
            <Link
              href="/contact"
              className="bg-transparent text-primary border border-primary px-8 py-4 font-label-sm text-label-sm uppercase tracking-wider rounded hover:bg-primary/5 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 cursor-pointer"
            >
              Contact Us
            </Link>
          </div>
          <div className="animate-fade-up delay-400 mt-12 flex flex-col items-center gap-2">
            <div className="flex items-center gap-1 text-on-surface-variant font-label-sm text-label-sm">
              <span className="material-symbols-outlined text-sm">
                location_on
              </span>
              <span>{SITE_INFO.locationShort}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Collections */}
      <section className="py-20 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
        <Reveal className="text-center mb-16">
          <h3 className="font-headline-md text-headline-md text-primary mb-4">
            Featured Collections
          </h3>
          <div className="w-16 h-[1px] bg-primary mx-auto animate-line-expand" />
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
          {FEATURED_COLLECTIONS.map((item, idx) => (
            <Reveal
              key={item.title}
              delay={idx * 120}
              className={item.staggered ? "md:mt-12" : ""}
            >
              <Link href="/collections" className="group cursor-pointer block">
                <div className="relative overflow-hidden bg-surface-container-lowest border border-outline-variant/30 rounded aspect-[4/5] mb-4 transition-shadow duration-500 group-hover:shadow-[0_12px_30px_-10px_rgba(119,90,25,0.15)]">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                  />
                </div>
                <h4 className="font-headline-sm text-headline-sm text-on-surface mb-1 transition-colors duration-300 group-hover:text-primary">
                  {item.title}
                </h4>
                <p className="font-body-md text-body-md text-secondary">
                  {item.subtitle}
                </p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Visit Our Showroom */}
      <section className="py-20 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto bg-background">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter items-center">
          <Reveal>
            <div className="group relative overflow-hidden rounded border border-outline-variant/30 shadow-sm bg-surface-container-lowest aspect-[4/3]">
              <Image
                src={IMAGES.homeShowroom}
                alt="Rainbow Jewellers Showroom in Kilimanoor"
                fill
                className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
              />
            </div>
          </Reveal>
          <Reveal delay={140}>
            <div className="flex flex-col justify-center md:pl-8">
              <h3 className="font-headline-md text-headline-md text-primary mb-4">
                Visit Our Showroom
              </h3>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-8">
                Experience the warmth of our hospitality and explore our
                handcrafted 22K gold and diamond collections in person.
              </p>
              <div className="flex flex-col gap-4 mb-8 font-body-md text-body-md text-on-surface">
                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary">
                    location_on
                  </span>
                  <span>{SITE_INFO.address}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary">
                    schedule
                  </span>
                  <span>{SITE_INFO.hours}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary">
                    call
                  </span>
                  <a
                    href={`tel:${SITE_INFO.phone}`}
                    className="hover:text-primary transition-colors duration-300"
                  >
                    {SITE_INFO.phone}
                  </a>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href={SITE_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-inverse-surface text-on-tertiary px-8 py-4 font-label-sm text-label-sm uppercase tracking-wider rounded hover:bg-on-surface hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 shadow-sm w-fit"
                >
                  Get Directions
                </a>
                <Link
                  href="/contact"
                  className="bg-transparent text-primary border border-primary px-8 py-4 font-label-sm text-label-sm uppercase tracking-wider rounded hover:bg-primary/5 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 w-fit cursor-pointer"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
