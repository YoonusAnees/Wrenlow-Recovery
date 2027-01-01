interface RecoveryBenefit {
  readonly id: string;
  readonly title: string;
  readonly description: string;
}

export const recoveryBenefits = [
  {
    id: "clear-service-details",
    title: "Know what's included",
    description:
      "Explore what each recovery service includes, helping you understand your options before making a decision.",
  },
  {
    id: "vehicle-suitability",
    title: "Find the right fit for your vehicle",
    description:
      "Check which vehicle types each recovery service supports so you can choose a suitable option.",
  },
  {
    id: "clear-information",
    title: "Plan with clear information",
    description:
      "Review service availability and published starting prices to help plan your next step.",
  },
] as const satisfies readonly RecoveryBenefit[];