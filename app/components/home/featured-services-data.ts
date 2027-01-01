import type { Service } from "../../lib/data/types/Service";

export const featuredServiceSlugs = [
  "roadside-breakdown-recovery",
  "accident-recovery",
  "car-transport",
] as const;

export function selectFeaturedServices(
  services: readonly Service[],
  slugs: readonly string[] = featuredServiceSlugs
): Service[] {

  const servicesBySlug = new Map(
    services.map((service) => [
      service.slug,
      service,
    ] as const)
  );

  return [...new Set(slugs)].map((slug) => {
    const service = servicesBySlug.get(slug);

    if (!service) {
      throw new Error(
        `Featured service not found: ${slug}`
      );
    }

    return service;
  });
}