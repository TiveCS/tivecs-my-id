// @ts-check
import { defineConfig } from "astro/config";

import tailwindcss from "@tailwindcss/vite";

import react from "@astrojs/react";

import sitemap from "@astrojs/sitemap";

// https://astro.build/config
// Fonts are self-hosted through the @fontsource-variable packages imported in src/styles/global.css.
export default defineConfig({
  // Canonical address of the site; used for the canonical link, share tags and sitemap.
  site: "https://tivecs.my.id",

  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [react(), sitemap()],
});
