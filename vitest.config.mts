import { defineConfig } from "vitest/config";

export default defineConfig({
    test: {
        environment: "node",

        coverage: {
            provider: "v8",

            include: [
                  "app/lib/data/service-filters.ts",
  "app/lib/config/navigation-match.ts",
  "app/components/home/trust-indicators-data.ts",
    "app/components/home/featured-services-data.ts",
    "app/lib/data/active-service-filters.ts",
    "app/lib/data/service-filter-state.ts",
    "app/lib/data/service-result-summary.ts",

            ],

            reporter: ["text", "html"], 

            reportsDirectory: "./coverage",

            thresholds: {
                statements: 100,
                branches: 100,
                functions: 100,
                lines: 100,
            },
        },
    },
});