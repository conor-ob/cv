import { defineConfig } from "vite-plus";

export default defineConfig({
  fmt: {
    // ADR-0001: .astro files go through prettier-plugin-astro, which needs @astrojs/compiler-rs installed.
    astro: true,
    // Paths resolve from this file. The stylesheet is where the site imports Tailwind and its plugins.
    sortTailwindcss: { stylesheet: "./apps/web/src/styles/globals.css" },
  },
  lint: {
    jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
    rules: { "vite-plus/prefer-vite-plus-imports": "error" },
    options: { typeAware: true, typeCheck: true },
  },
  test: {
    // There are no tests yet. This keeps `vp test` a real CI step that passes until the first one lands.
    passWithNoTests: true,
  },
  run: {
    cache: true,
  },
});
