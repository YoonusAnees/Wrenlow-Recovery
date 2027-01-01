import { Search, ClipboardList, MapPin, type LucideIcon } from "lucide-react";

import { Container } from "@/app/components/ui/Container";
import { SectionHeading } from "@/app/components/ui/SectionHeading";

import { recoverySteps, type RecoveryStepId } from "./recovery-process-data";

const stepIcons: Record<RecoveryStepId, LucideIcon> = {
  "choose-service": Search,
  "review-details": ClipboardList,
  "prepare-information": MapPin,
};

export function RecoveryProcess() {
  return (
    <section
      id="recovery-process"
      aria-labelledby="recovery-process-heading"
      className="bg-surface"
    >
      <Container className="py-16 sm:py-20 lg:py-24">
        <SectionHeading
          as="h2"
          headingId="recovery-process-heading"
          title="How recovery works"
          description="Three simple steps to prepare for your vehicle recovery."
          align="center"
          size="lg"
        />

        <ol
          role="list"
          className="
            relative mt-12
            grid gap-8
            lg:grid-cols-3 lg:gap-10

            lg:before:absolute
            lg:before:left-[16.666%]
            lg:before:right-[16.666%]
            lg:before:top-7
            lg:before:h-px
            lg:before:bg-primary/20
          "
        >
          {recoverySteps.map((step, index) => {
            const Icon = stepIcons[step.id];

            return (
              <li
                key={step.id}
                className="
                  relative flex gap-5

                  after:absolute
                  after:left-7
                  after:top-14
                  after:-bottom-8
                  after:w-px
                  after:bg-primary/20

                  last:after:hidden

                  lg:flex-col
                  lg:items-center
                  lg:text-center
                  lg:after:hidden
                "
              >
                {/* Step icon */}
                <div
                  className="
                    relative z-10
                    flex size-14 shrink-0
                    items-center justify-center
                    rounded-2xl
                    bg-primary text-accent
                  "
                >
                  <Icon size={26} strokeWidth={2} aria-hidden="true" />

                  {/* Step number */}
                  <span
                    aria-hidden="true"
                    className="
                      absolute -right-2 -top-2
                      flex size-7
                      items-center justify-center
                      rounded-full
                      border-2 border-surface
                      bg-accent
                      text-sm font-bold
                      text-on-accent
                    "
                  >
                    {index + 1}
                  </span>
                </div>

                {/* Step information */}
                <div className="min-w-0 space-y-3 lg:max-w-xs">
                  <h3
                    className="
                      font-heading
                      text-xl font-semibold
                      text-primary
                      sm:text-2xl
                    "
                  >
                    {step.title}
                  </h3>

                  <p
                    className="
                      text-sm leading-relaxed
                      text-muted
                      sm:text-base
                    "
                  >
                    {step.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
