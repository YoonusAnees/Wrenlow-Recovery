// Server Component

import { Clock, Truck, Car, Tag, type LucideIcon } from "lucide-react";

import { Container } from "@/app/components/ui/Container";
import { getAllServices } from "@/app/lib/data/services";

import {
  getTrustIndicators,
  type TrustIndicatorId,
} from "./trust-indicators-data";

const indicatorIcons: Record<TrustIndicatorId, LucideIcon> = {
  availability: Clock,
  services: Truck,
  vehicles: Car,
  pricing: Tag,
};

export function TrustIndicators() {
  const indicators = getTrustIndicators(getAllServices());

  if (indicators.length === 0) {
    return null;
  }

  return (
    <section
      id="trust-indicators"
      aria-labelledby="trust-heading"
      className="border-b border-mist bg-surface"
    >
      <Container className="py-8 lg:py-10">
        <h2 id="trust-heading" className="sr-only">
          Recovery service information
        </h2>

        <ul
          role="list"
          className="
            grid grid-cols-2
            gap-x-4 gap-y-6
            md:gap-8
            lg:grid-cols-4
            lg:gap-6
          "
        >
          {indicators.map((indicator) => {
            const Icon = indicatorIcons[indicator.id];

            return (
              <li
                key={indicator.id}
                className="
                  flex flex-col items-start gap-3
                  md:flex-row
                "
              >
                {/* Decorative icon */}
                <div
                  className="
                    flex size-11 shrink-0
                    items-center justify-center
                    rounded-lg
                    bg-accent text-on-accent
                  "
                >
                  <Icon size={22} strokeWidth={2} aria-hidden="true" />
                </div>

                {/* Indicator information */}
                <div className="space-y-1">
                  <p
                    className="
                      font-heading text-lg
                      font-semibold text-primary
                    "
                  >
                    {indicator.title}
                  </p>

                  <p
                    className="
                      text-sm leading-relaxed
                      text-muted
                    "
                  >
                    {indicator.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
