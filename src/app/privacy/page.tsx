import type { Metadata } from "next";
import Link from "next/link";
import { SITE_INFO } from "@/data/siteData";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for Rainbow Jewellers, Kilimanoor.",
};

export default function PrivacyPage() {
  return (
    <main className="flex-grow w-full max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-12 md:py-24">
      <div className="max-w-2xl flex flex-col gap-6 animate-fade-up">
        <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-primary">
          Privacy Policy
        </h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant">
          {SITE_INFO.name} respects your privacy and handles all showroom and
          WhatsApp enquiries with strict confidentiality.
        </p>
        <p className="font-body-md text-body-md text-on-surface-variant">
          Any contact information you share when calling us at{" "}
          <a
            href={`tel:${SITE_INFO.phone}`}
            className="text-primary underline hover:opacity-80 transition-opacity"
          >
            {SITE_INFO.phone}
          </a>{" "}
          or messaging us on WhatsApp is used solely to assist with your
          jewellery enquiry and showroom visit in {SITE_INFO.locationShort}.
        </p>
        <div className="pt-4">
          <Link
            href="/contact"
            className="bg-transparent text-primary border border-primary px-6 py-3 font-label-sm text-label-sm uppercase tracking-wider rounded hover:bg-primary/5 hover:-translate-y-0.5 transition-all duration-300 inline-block"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </main>
  );
}
