import { defineConfig, globalIgnores } from "eslint/config";
import js from "@eslint/js";
import vitest from "@vitest/eslint-plugin";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import prettier from "eslint-config-prettier/flat";

const eslintConfig = defineConfig([
  js.configs.recommended,
  ...nextVitals,
  ...nextTs,
  {
    files: ["**/*.js", "**/*.mjs", "**/*.cjs", "**/*.jsx"],
    rules: {
      "no-unused-vars": "error",
    },
  },
  {
    files: ["**/*.ts", "**/*.tsx", "**/*.mts", "**/*.cts"],
    rules: {
      "@typescript-eslint/no-unused-vars": "error",
    },
  },
  prettier,
  {
    files: ["tests/**"],
    ...vitest.configs.recommended,
  },
  {
    files: ["tests/**"],
    rules: {
      "vitest/no-restricted-vi-methods": [
        "error",
        {
          doMock: "Do not mock in tests.",
          doUnmock: "Do not mock in tests.",
          fn: "Do not mock in tests.",
          mock: "Do not mock in tests.",
          mocked: "Do not mock in tests.",
          spyOn: "Do not mock in tests.",
          unmock: "Do not mock in tests.",
        },
      ],
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
