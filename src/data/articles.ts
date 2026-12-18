// The article pages, in reading order. The home page cards and the
// previous/next links at the bottom of each article both use this list.
import type { ImageMetadata } from "astro";
import riskChart from "../images/lc_lr_fr_ea.png";
import pipelineChart from "../images/pipeline.png";
import featureChart from "../images/calc_freq_mrpp_3yrs_cred12_gt.png";
import insuranceImage from "../images/insurance-models.png";

export type Article = {
  slug: string; // the page file name in src/pages, without .md
  title: string;
  blurb: string; // shown on the home page card
  image?: ImageMetadata; // home page card thumbnail
  topics?: string[]; // shown on the card instead, when there is no image
};

export const articles: Article[] = [
  {
    slug: "insurance-models",
    title: "Insurance Models",
    blurb: "Pricing, audit, underwriter prioritization and claims models.",
    image: insuranceImage,
  },
  {
    slug: "risk-modeling",
    title: "Risk Modeling Approaches",
    blurb: "Adding lift on top of bureau rate plans, and frequency class-relativity.",
    image: riskChart,
  },
  {
    slug: "data-preparation",
    title: "Data Preparation",
    blurb: "Traceable, repeatable pipelines for modeling datasets.",
    image: pipelineChart,
  },
  {
    slug: "feature-engineering",
    title: "Feature Engineering",
    blurb: "How domain expertise turns raw data into signal.",
    image: featureChart,
  },
];

// Reading time from each article's own text, at about 230 words a minute.
const pages = import.meta.glob<{ rawContent: () => string }>("../pages/*.md", { eager: true });

export function readingMinutes(slug: string): number {
  const page = pages[`../pages/${slug}.md`];
  if (!page) return 0;
  const text = page.rawContent().replace(/!\[[^\]]*\]\([^)]*\)/g, "");
  return Math.max(1, Math.round(text.split(/\s+/).filter(Boolean).length / 230));
}
