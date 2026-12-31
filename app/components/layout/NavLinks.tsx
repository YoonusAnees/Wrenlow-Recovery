"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { navigationItems } from "@/app/lib/config/navigation";
import { getNavigationState } from "@/app/lib/config/navigation-match";

export function NavLinks() {
  const pathname = usePathname();

  return (
    <ul className="flex items-center gap-8">
      {navigationItems.map((item) => {
        const state = getNavigationState(pathname, item);

        const isActive = state !== "inactive";

        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={
                state === "page"
                  ? "page"
                  : state === "section"
                    ? "location"
                    : undefined
              }
              className={`
                inline-flex min-h-11 items-center
                border-b-2 px-1
                font-sans font-semibold
                transition-colors
                focus-visible:outline-2
                focus-visible:outline-offset-2
                focus-visible:outline-primary

                ${
                  isActive
                    ? "border-accent text-primary"
                    : "border-transparent text-muted hover:text-primary"
                }
              `}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
