export type NavigationMatch = "exact" | "section";

export interface NavigationItem {
  readonly label: string;
  readonly href: `/${string}`;
  readonly match: NavigationMatch;
}

export const navigationItems = [
  {
    label: "Home",
    href: "/",
    match: "exact",
  },
  {
    label: "Services",
    href: "/services",
    match: "section",
  },
] as const satisfies readonly NavigationItem[];