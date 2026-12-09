import { defineConfig } from "astro/config";

// If the repo is named <username>.github.io, the site is served from the root
// and BASE stays "/". If it's any other repo name (e.g. "portfolio"), the
// deploy workflow sets BASE_PATH to "/portfolio/".
const base = process.env.BASE_PATH || "/";
const site = process.env.SITE_URL || "https://example.github.io";

export default defineConfig({
  site,
  base,
  trailingSlash: "always",
});
