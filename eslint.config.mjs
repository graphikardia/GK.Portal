import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Legacy/non-active code that should not be linted:
    "_legacy/**",
    "design-system/**",
  ]),
  {
    rules: {
      // The project uses plain apostrophes and quotes in natural-language
      // content (e.g. legal policies). Escaping every entity is unnecessary
      // here, so this stylistic rule is disabled.
      "react/no-unescaped-entities": "off",
    },
  },
]);

export default eslintConfig;
