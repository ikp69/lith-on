import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  globalIgnores([
    "**/.next/**",
    ".next/**",
    "**/out/**",
    "**/build/**",
    "**/next-env.d.ts",
    "**/scratch/**",
    "**/data-sources/**",
    "**/node_modules/**",
    "**/.agents/**",
    "**/.hallmark/**",
  ]),
  ...nextVitals,
  ...nextTs,
  {
    // A leading underscore marks a parameter that is unused on purpose (e.g. the saveLead() stub in /api/contact).
    rules: {
      "@typescript-eslint/no-unused-vars": ["warn", { argsIgnorePattern: "^_", varsIgnorePattern: "^_", caughtErrorsIgnorePattern: "^_" }],
    },
  },
]);

export default eslintConfig;
