"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_ITEMS } from "@/data/siteData";

export function MobileBottomNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Mobile navigation"
      className="md:hidden fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-margin-mobile pb-safe bg-background/95 backdrop-blur-md border-t border-outline-variant h-16"
    >
      {NAV_ITEMS.map((item) => {
        const isActive = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive ? "page" : undefined}
            className={
              isActive
                ? "flex flex-col items-center justify-center text-primary font-bold scale-95 transition-all duration-300 w-full h-full"
                : "flex flex-col items-center justify-center text-secondary hover:text-primary active:bg-surface-container transition-all duration-300 w-full h-full"
            }
          >
            <span
              className="material-symbols-outlined mb-1 text-[24px] transition-transform duration-300"
              style={isActive ? { fontVariationSettings: "'FILL' 1" } : undefined}
            >
              {item.icon}
            </span>
            <span className="font-label-sm text-[10px]">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
