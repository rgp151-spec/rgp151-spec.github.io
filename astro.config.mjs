import { defineConfig } from "astro/config";
import rehypeExternalLinks from "rehype-external-links";

// If the repo is named <username>.github.io, the site is served from the root
// and BASE stays "/". If it's any other repo name (e.g. "portfolio"), the
// deploy workflow sets BASE_PATH to "/portfolio/".
const base = process.env.BASE_PATH || "/";
const site = process.env.SITE_URL || "https://rgp151-spec.github.io";

export default defineConfig({
  site,
  base,
  trailingSlash: "always",
  markdown: {
    // Links to other sites in Markdown pages open in a new tab.
    rehypePlugins: [[rehypeExternalLinks, { target: "_blank", rel: ["noopener", "noreferrer"] }]],
  },
});
