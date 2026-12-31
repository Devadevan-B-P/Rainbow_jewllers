"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_ITEMS, SITE_INFO } from "@/data/siteData";

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="hidden md:block sticky top-0 z-50 w-full bg-background/85 backdrop-blur-md border-b border-outline-variant/20 transition-colors duration-300">
      <div className="flex justify-between items-center w-full px-margin-desktop py-4 max-w-container-max mx-auto">
        <Link
          href="/"
          className="font-headline-sm text-headline-sm font-semibold text-primary transition-opacity duration-300 hover:opacity-80"
        >
          {SITE_INFO.name}
        </Link>

        <nav className="flex items-center space-x-8" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={
                  isActive
                    ? "relative font-label-sm text-label-sm text-primary pb-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[1px] after:bg-primary after:transition-transform after:duration-300"
                    : "relative font-label-sm text-label-sm text-secondary hover:text-primary pb-1 transition-colors duration-300 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[1px] after:bg-primary after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-300"
                }
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <a
          href={SITE_INFO.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-inverse-surface text-on-tertiary px-6 py-3 font-label-sm text-label-sm uppercase tracking-wider rounded hover:bg-on-surface hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 inline-flex items-center justify-center shadow-sm"
        >
          Enquire Now
        </a>
      </div>
    </header>
  );
}
