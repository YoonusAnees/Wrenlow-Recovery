"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { navigationItems } from "@/app/lib/config/navigation";
import { getNavigationState } from "@/app/lib/config/navigation-match";

interface NavLinksProps {
  layout?: "desktop" | "mobile";
  onLinkClick?: () => void;
}

export function NavLinks({ layout = "desktop", onLinkClick }: NavLinksProps) {
  const pathname = usePathname();

  const isMobile = layout === "mobile";

  return (
    <ul
      className={isMobile ? "flex flex-col gap-2" : "flex items-center gap-8"}
    >
      {navigationItems.map((item) => {
        const state = getNavigationState(pathname, item);

        const isActive = state !== "inactive";

        const classes = [
          "font-sans font-semibold transition-colors",
          "focus-visible:outline-2",
          "focus-visible:outline-offset-2",
          "focus-visible:outline-primary",

          isMobile
            ? "flex min-h-11 w-full items-center rounded-md border-l-2 px-3 hover:bg-surface"
            : "inline-flex min-h-11 items-center border-b-2 px-1",

          isActive
            ? "border-primary text-primary"
            : "border-transparent text-muted hover:text-primary",

          isMobile && isActive ? "bg-surface" : "",
        ]
          .filter(Boolean)
          .join(" ");

        return (
          <li key={item.href}>
            <Link
              href={item.href}
              className={classes}
              onClick={onLinkClick}
              aria-current={
                state === "page"
                  ? "page"
                  : state === "section"
                    ? "location"
                    : undefined
              }
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
