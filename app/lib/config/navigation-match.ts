import type { NavigationItem } from "./navigation";

export type NavigationState =
  | "page"
  | "section"
  | "inactive";

function normalizePathname(pathname: string): string {
  return pathname.replace(/\/+$/, "") || "/";
}

export function getNavigationState(
  pathname: string,
  item: NavigationItem
): NavigationState {

  const currentPath = normalizePathname(pathname);
  const targetPath = normalizePathname(item.href);

  if (currentPath === targetPath) {
    return "page";
  }

  if (
    item.match === "section" &&
    targetPath !== "/" &&
    currentPath.startsWith(`${targetPath}/`)
  ) {
    return "section";
  }

  return "inactive";
}