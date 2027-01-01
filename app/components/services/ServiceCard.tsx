import { ArrowRight, Car } from "lucide-react";

import { Badge } from "@/app/components/ui/Badge";
import { ButtonLink } from "@/app/components/ui/ButtonLink";

import type { Service } from "@/app/lib/data/types/Service";

interface ServiceCardProps {
  service: Service;
}

const gbpFormatter = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: "GBP",
});

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <article
      className="
        flex h-full flex-col
        rounded-2xl
        border border-primary/10
        bg-background
        p-6
        shadow-sm
        transition-shadow
        hover:shadow-md
      "
    >
      {/* Service badges */}
      <div className="flex flex-wrap items-center gap-2">
        <Badge variant="neutral">{service.category}</Badge>

        <Badge variant={service.availability === "24/7" ? "accent" : "neutral"}>
          {service.availability}
        </Badge>
      </div>

      {/* Service information */}
      <h3
        className="
          mt-5 font-heading
          text-2xl font-bold
          leading-tight text-primary
        "
      >
        {service.name}
      </h3>

      <p
        className="
          mt-3 text-sm
          leading-relaxed text-muted
        "
      >
        {service.summary}
      </p>

      {/* Supported vehicles */}
      <div
        className="
          mt-4 flex items-start
          gap-2 text-sm text-muted
        "
      >
        <Car size={18} className="shrink-0" aria-hidden="true" />

        <p>{service.vehicles.join(", ")}</p>
      </div>

      {/* Pricing and navigation */}
      <div className="mt-auto pt-6">
        <div className="mb-4 border-t border-primary/10 pt-4">
          <p className="text-sm text-muted">From</p>

          <p
            className="
              font-heading
              text-3xl font-bold text-primary
            "
          >
            {gbpFormatter.format(service.priceFromGbp)}
          </p>
        </div>

        <ButtonLink
          href={`/services/${service.slug}`}
          variant="outline"
          size="md"
          className="w-full"
          aria-label={`View service: ${service.name}`}
        >
          View service
          <ArrowRight size={16} aria-hidden="true" />
        </ButtonLink>
      </div>
    </article>
  );
}
