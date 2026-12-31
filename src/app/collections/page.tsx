import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { COLLECTION_CATEGORIES, SITE_INFO } from "@/data/siteData";

export const metadata: Metadata = {
  title: "Collections",
  description:
    "Explore our masterfully crafted 22K gold jewellery, diamond rings, necklaces, earrings, bangles, and chains at Rainbow Jewellers.",
};

export default function CollectionsPage() {
  return (
    <main className="flex-grow max-w-container-max mx-auto w-full px-margin-mobile md:px-margin-desktop py-12 md:py-24">
      {/* Header */}
      <header className="text-center mb-16 md:mb-24">
        <h1 className="animate-fade-up font-display-lg-mobile text-display-lg-mobile md:font-display-lg md:text-display-lg text-on-background mb-4">
          Our Collections
        </h1>
        <div className="w-16 h-[1px] bg-primary mx-auto mb-6 animate-line-expand delay-100" />
        <p className="animate-fade-up delay-200 font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">
          Explore our masterfully crafted pieces, where tradition meets
          contemporary elegance in perfect harmony.
        </p>
      </header>

      {/* Collections Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter lg:gap-y-[36px]">
        {COLLECTION_CATEGORIES.map((category, idx) => (
          <Reveal
            key={category.slug}
            delay={(idx % 3) * 100}
            className={category.offsetClass}
          >
            <Link
              id={category.slug}
              href={`${SITE_INFO.whatsappUrl}?text=${encodeURIComponent(
                `Hello Rainbow Jewellers, I would like to enquire about your ${category.title} collection.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group block relative overflow-hidden rounded-lg bg-surface-container-lowest border-[0.5px] border-outline-variant hover:-translate-y-1 hover:shadow-[0_14px_34px_-12px_rgba(119,90,25,0.16)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-surface-container">
                <Image
                  src={category.image}
                  alt={category.alt}
                  fill
                  className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute bottom-0 left-0 w-full p-6 bg-surface-container-lowest/90 backdrop-blur-sm border-t border-outline-variant/50 translate-y-2 group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]">
                <h2 className="font-headline-sm text-headline-sm text-on-background mb-1 transition-colors duration-300 group-hover:text-primary">
                  {category.title}
                </h2>
                <p className="font-label-sm text-label-sm text-primary tracking-widest uppercase">
                  Explore Collection
                </p>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </main>
  );
}
