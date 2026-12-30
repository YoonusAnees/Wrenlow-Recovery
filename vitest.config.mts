import { defineConfig } from "vitest/config";

export default defineConfig({
    test: {
        environment: "node",

        coverage: {
            provider: "v8",

            include: [
                "app/lib/data/service-filters.ts",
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