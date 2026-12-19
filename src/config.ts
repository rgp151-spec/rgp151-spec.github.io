// ---------------------------------------------------------------
// Edit this file first. Everything personal lives here.
// ---------------------------------------------------------------
export const SITE = {
  name: "Geoff Price",
  title: "",
  tagline:
    "Data scientist and engineer with extensive experience in the development of predictive models for commercial insurance, excited to lead the development of market-leading predictive systems.",
  location: "Denver, CO",

  // Credential badges, shown in this order: after the Email button on the home
  // page and to the right of your name on the About page. `image` is a file in
  // src/images/badges; `label` is the hover text and screen-reader text. Remove an
  // entry to hide that badge.
  badges: [
    {
      key: "microsoft", // also links the Microsoft certification on the resume page
      image: "msft_cert.png",
      url: "https://learn.microsoft.com/en-us/users/robertprice-0009/transcript/dlonesr2q5kpnrr",
      label: "Microsoft Certification: view transcript on Microsoft Learn",
    },
    {
      key: "mit", // also links the MIT certification on the resume page
      image: "mitpeupdatedlogo.png",
      url: "https://www.mygreatlearning.com/eportfolio/robert-price",
      label: "MIT Professional Education: view ePortfolio on Great Learning",
    },
  ],

  // Free text shown next to the Resume button on the home page.
  // Set to "" to hide it.
  status: "Consulting/Open to Full Time",

  // Key numbers shown under the introduction on the home page.
  // Keep them consistent with the resume. Set to [] to hide the row.
  highlights: [
    { value: "15+", label: "years of model development for commercial insurance" },
    { value: "100+", label: "models built, from data ingestion to production" },
    { value: "75+", label: "commercial insurers worked with" },
  ],
  email: "rgp151@gmail.com",
  linkedin: "https://www.linkedin.com/in/geoff-price-74161a13a/",

  // Your GitHub username. Used for the Projects page and repo links.
  githubUser: "rgp151-spec",

  // Only repos with this GitHub topic are shown on the Projects page.
  // Set to "" to show all public, non-fork repos.
  githubTopic: "portfolio",

  // Optional downloadable resume, placed in public/ (e.g. public/resume.pdf).
  resumePdf: "Resume_DataScience.pdf",
};

export const NAV = [
  { href: "", label: "Home" },
  { href: "about/", label: "About & Resume" },
  { href: "insurance-models/", label: "Insurance Models" },
  { href: "risk-modeling/", label: "Risk Modeling" },
  { href: "data-preparation/", label: "Data Preparation" },
  { href: "feature-engineering/", label: "Feature Engineering" },
  // Hidden for now:
  // { href: "demos/", label: "Live Demos" },
  { href: "projects/", label: "Projects" },
];
