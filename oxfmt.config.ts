import { defineConfig } from "oxfmt";

export default defineConfig({
  sortImports: {
    newlinesBetween: false,
    groups: [
      "type-import",
      ["value-builtin", "value-external"],
      "type-internal",
      "value-internal",
      ["type-parent", "type-sibling", "type-index"],
      ["value-parent", "value-sibling", "value-index"],
      { newlinesBetween: true },
      "style",
      { newlinesBetween: true },
      "unknown",
    ],
  },
  sortTailwindcss: {
    stylesheet: "./src/styles/global.css",
    preserveWhitespace: true,
  },
  astro: true,
});
