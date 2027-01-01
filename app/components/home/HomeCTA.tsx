// Server Component

import { ArrowRight } from "lucide-react";

import { Container } from "@/app/components/ui/Container";
import { ButtonLink } from "@/app/components/ui/ButtonLink";

export function HomeCTA() {
  return (
    <section
      id="home-cta"
      aria-labelledby="home-cta-heading"
      className="bg-accent text-on-accent"
    >
      <Container
        className="
          flex flex-col gap-8
          py-12
          sm:py-16
          lg:flex-row
          lg:items-center
          lg:justify-between
          lg:py-20
        "
      >
        {/* CTA content */}
        <div className="max-w-2xl space-y-4">
          <h2
            id="home-cta-heading"
            className="
              font-heading
              text-3xl font-bold
              leading-tight
              tracking-tight
              sm:text-4xl
              lg:text-5xl
            "
          >
            Find the right recovery service
          </h2>

          <p
            className="
              max-w-xl
              text-base leading-relaxed
              sm:text-lg
            "
          >
            Compare recovery options, availability, supported vehicles and
            starting prices to find a suitable service for your needs.
          </p>
        </div>

        {/* CTA navigation */}
        <div
          className="
            w-full rounded-lg
            focus-within:outline-2
            focus-within:outline-offset-4
            focus-within:outline-primary
            sm:w-auto
            lg:shrink-0
          "
        >
          <ButtonLink
            href="/services"
            variant="secondary"
            size="lg"
            className="w-full sm:w-auto"
          >
            View all services
            <ArrowRight size={20} aria-hidden="true" />
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
