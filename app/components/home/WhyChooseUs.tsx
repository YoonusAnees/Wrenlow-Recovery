// Server Component

import { Check } from "lucide-react";

import { Container } from "@/app/components/ui/Container";
import { SectionHeading } from "@/app/components/ui/SectionHeading";

import { recoveryBenefits } from "./why-choose-us-data";

export function WhyChooseUs() {
  return (
    <section
      id="why-choose-us"
      aria-labelledby="why-choose-us-heading"
      className="bg-primary text-on-primary"
    >
      <Container
        className="
          grid items-center gap-10
          py-16
          sm:py-20
          lg:grid-cols-[0.85fr_1.15fr]
          lg:gap-16
          lg:py-24
        "
      >
        {/* Section introduction */}
        <div>
          <SectionHeading
            as="h2"
            headingId="why-choose-us-heading"
            title="Why choose Wrenlow Recovery?"
            description="Understand your recovery options before arranging assistance."
            tone="inverse"
            size="lg"
            align="left"
          />
        </div>

        {/* Recovery benefits */}
        <ul role="list" className="grid gap-4">
          {recoveryBenefits.map((benefit) => (
            <li
              key={benefit.id}
              className="
                flex items-start gap-4
                rounded-2xl
                border border-on-primary/15
                bg-on-primary/5
                p-5 sm:p-6
                transition-colors
                hover:bg-on-primary/10
              "
            >
              {/* Decorative benefit icon */}
              <div
                className="
                  flex size-11 shrink-0
                  items-center justify-center
                  rounded-xl
                  bg-accent text-on-accent
                "
              >
                <Check size={24} strokeWidth={2.5} aria-hidden="true" />
              </div>

              {/* Benefit information */}
              <div className="min-w-0 space-y-2">
                <h3
                  className="
                    font-heading
                    text-xl font-semibold
                    text-on-primary
                    sm:text-2xl
                  "
                >
                  {benefit.title}
                </h3>

                <p
                  className="
                    text-sm leading-relaxed
                    text-on-primary/80
                    sm:text-base
                  "
                >
                  {benefit.description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
