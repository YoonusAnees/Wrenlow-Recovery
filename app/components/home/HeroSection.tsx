import Image from "next/image";
import Link from "next/link";

import { Container } from "@/app/components/ui/Container";
import { ButtonLink } from "@/app/components/ui/ButtonLink";

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="
        relative isolate overflow-hidden
        bg-primary text-on-primary
      "
    >
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/home/recovery-truck.webp"
          alt="Vehicle recovery truck transporting a car"
          fill
          unoptimized
          loading="eager"
          fetchPriority="high"
          className="
            object-cover
            object-[80%_center]
            lg:object-[65%_center]
          "
        />

        {/* Responsive gradient overlay */}
        <div
          aria-hidden="true"
          className="
            pointer-events-none
            absolute inset-0

            bg-linear-to-b
            from-primary/85
            via-primary/75
            to-primary/90

            lg:bg-linear-to-r
            lg:from-primary/95
            lg:via-primary/85
            lg:via-60%
            lg:to-primary/25
          "
        />
      </div>

      {/* Hero content */}
      <Container
        className="
          relative z-10
          flex items-center
          min-h-[calc(100svh_-_5rem)]
          py-16
          sm:py-20
          lg:py-24
        "
      >
        <div className="w-full max-w-2xl space-y-8">
          {/* Hero heading */}
          <h1
            id="hero-heading"
            className="
              font-heading
              text-4xl
              font-bold
              leading-[1.05]
              tracking-tight
              sm:text-5xl
              md:text-6xl
              lg:text-7xl
              xl:text-[5rem]
            "
          >
            Vehicle recovery{" "}
            <span className="block text-accent">when you need it</span>
          </h1>

          {/* Hero description */}
          <p
            className="
              max-w-lg
              text-lg
              leading-relaxed
              text-on-primary
              sm:text-xl
            "
          >
            Explore roadside breakdown, accident recovery and vehicle transport
            services.
          </p>

          {/* Calls to action */}
          <div
            className="
              flex flex-col gap-4
              sm:flex-row
              sm:flex-wrap
              sm:items-center
            "
          >
            {/* Primary CTA */}
            <ButtonLink
              href="/services/roadside-breakdown-recovery"
              variant="primary"
              size="lg"
              className="w-full sm:w-auto"
            >
              Breakdown recovery
            </ButtonLink>

            {/* Secondary CTA */}
            <Link
              href="/services"
              className="
                inline-flex min-h-12
                items-center justify-center
                rounded-md
                border border-on-primary/50
                px-6 py-3
                font-semibold
                transition-colors
                hover:bg-on-primary/10
                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-accent
              "
            >
              Explore all services
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
