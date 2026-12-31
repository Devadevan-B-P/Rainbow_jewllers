import Link from "next/link";
import { SITE_INFO } from "@/data/siteData";

export function Footer() {
  return (
    <footer className="w-full bg-surface-container-low mt-auto">
      <div className="px-margin-mobile md:px-margin-desktop py-12 grid grid-cols-1 md:grid-cols-4 gap-gutter max-w-container-max mx-auto">
        <div>
          <h4 className="font-headline-sm text-headline-sm text-primary mb-4">
            {SITE_INFO.name}
          </h4>
          <p className="font-label-sm text-label-sm text-secondary leading-relaxed">
            © {SITE_INFO.name} Kilimanoor. All rights reserved.
          </p>
        </div>
        <div className="flex flex-col gap-2">
          <Link
            className="font-body-md text-body-md text-primary font-bold hover:text-primary underline transition-all focus:ring-1 focus:ring-primary w-fit"
            href="/collections#gold"
          >
            Gold
          </Link>
          <Link
            className="font-body-md text-body-md text-secondary hover:text-primary underline transition-all focus:ring-1 focus:ring-primary w-fit"
            href="/collections#rings"
          >
            Rings
          </Link>
        </div>
        <div className="flex flex-col gap-2">
          <Link
            className="font-body-md text-body-md text-secondary hover:text-primary underline transition-all focus:ring-1 focus:ring-primary w-fit"
            href="/collections#necklaces"
          >
            Necklaces
          </Link>
          <Link
            className="font-body-md text-body-md text-secondary hover:text-primary underline transition-all focus:ring-1 focus:ring-primary w-fit"
            href="/privacy"
          >
            Privacy Policy
          </Link>
        </div>
        <div className="flex flex-col gap-2">
          <Link
            className="font-body-md text-body-md text-secondary hover:text-primary underline transition-all focus:ring-1 focus:ring-primary w-fit"
            href="/about"
          >
            About Us
          </Link>
          <Link
            className="font-body-md text-body-md text-secondary hover:text-primary underline transition-all focus:ring-1 focus:ring-primary w-fit"
            href="/contact"
          >
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}
