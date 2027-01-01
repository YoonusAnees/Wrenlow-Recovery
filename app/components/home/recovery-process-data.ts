interface RecoveryStep {
  readonly id: string;
  readonly title: string;
  readonly description: string;
}

export const recoverySteps = [
  {
    id: "choose-service",
    title: "Choose a recovery service",
    description:
      "Explore breakdown recovery, accident recovery and vehicle transport options to find the right service for your vehicle.",
  },
  {
    id: "review-details",
    title: "Review the service details",
    description:
      "Check supported vehicle types, service availability, what is included and the published starting price.",
  },
  {
    id: "prepare-information",
    title: "Prepare your recovery information",
    description:
      "Have your vehicle details, location and preferred destination ready when arranging recovery assistance.",
  },
] as const satisfies readonly RecoveryStep[];

export type RecoveryStepId =
  (typeof recoverySteps)[number]["id"];