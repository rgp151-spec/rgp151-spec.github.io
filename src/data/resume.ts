// Your resume content. The About & Resume page renders from this file,
// and prints as a clean resume (File > Print, or Save as PDF).
// Source: public/Resume_DataScience.pdf

export const summary =
  "Data scientist and engineer with extensive experience in the development of predictive models for commercial insurance, excited to lead the development of market-leading predictive systems.";

export const overview = [
  "Over 15 years of model development experience for commercial insurance, primarily Worker’s Compensation. Lead data engineer and SME at Valen Analytics, a third-party model provider for commercial insurers. While at Valen I worked with over 75 different commercial insurers to develop predictive solutions for their books. At Valen I led the development of a one-of-a-kind private commercial data consortium and used that consortium to develop numerous predictive models for major insurers. Lines of insurance that I worked with at Valen include Worker’s Compensation, Commercial Auto, Homeowners, and Personal Auto.",
  "My role as a data engineer and SME at Valen put me at the heart of the development of over 100 models from initial data ingestion to full production implementation and support. One of my key roles at Valen was the development of novel predictive features, using transactional customer data as well as third-party sources, such as the Bureau of Labor Statistics, SAFER, OSHA, Experian, Dun & Bradstreet, and more. I also mentored and onboarded both data scientists and engineers.",
  "My role as an SME, feature engineer, and project lead continued when I joined Pie Insurance, where I also expanded my role as a data scientist. At Pie Insurance I led the development of next-generation pricing models that helped bring Pie’s loss ratio under control and get the startup insurer on the road to profitability. I also collaborated with Ford on the development of risk models for Commercial Auto, including the development of a telematics model.",
  "My experience with predictive modeling spans the entire predictive solution lifecycle and goes beyond just the development of predictive algorithms. Keys to success include structured and traceable data preparation, intelligent feature design, designing for production usage, sophisticated target definition, identification of model limitations, traceable post-model transformations, and actionable monitoring. I have worked to develop a deep understanding of insurance pricing and to use that understanding for the optimization of predictive solutions.",
  "Prior to my experience in the insurance industry at Valen and Pie, I was involved in all aspects of software development, from coding to design, quality assurance testing, customer support, and project management. I have worked with a wide range of stakeholders, from end-users to executives to engineers.",
];

export type Job = { role: string; org: string; when: string; points?: string[]; tools?: string };

export const experience: Job[] = [
  {
    role: "Data Science Consultant",
    org: "Denver, CO",
    when: "June 2026 – present",
    points: [
      "Consulting with Omaha National Insurance to guide them in the development and implementation of their first predictive model for Worker’s Compensation pricing. The project uses a combination of Python and DataRobot.",
      "Consulting with Insurity on improvements to their data intake processes, as well as a risk model for Commercial Auto.",
    ],
  },
  {
    role: "Senior Data Architect / Data Scientist / SME",
    org: "Pie Insurance, Denver, CO",
    when: "2021 – June 2026",
    points: [
      "Brought in to develop new pricing models while Pie was struggling with loss ratio containment.",
      "Developed and implemented new GLM pricing models using Snowflake and DataRobot.",
      "Measured new model improvement and presented results to leadership for approval.",
      "Worked with Pricing to develop model usage guidelines and post-model transformations.",
      "Worked with Engineering teams to implement new models.",
      "Took on lead role in growing Data Science team.",
      "Worked with Data Scientists to develop new model building and evaluation framework in Python.",
      "Developed new traceable data preparation pipeline in Python with Hamilton using Claude Code.",
      "Developed new generation of pricing models using Python with XGBoost.",
      "Developed a risk model for Allianz Portugal from their raw data as part of an investor program.",
    ],
    tools: "Python, Snowflake, Claude Code, DataRobot",
  },
  {
    role: "Senior Data Analyst / Data Engineer / SME",
    org: "Valen Analytics, Denver, CO",
    when: "2009 – 2021",
    points: [
      "Primary role as a data engineer was acquisition, assessment, and transformation of external data into predictive modeling data sets.",
      "Worked with clients to explain data acquisition requirements, to gain understanding of their data, to review data quality metrics, and to iterate through any data acquisition issues.",
      "Extensive and continuous assessment of data quality using methods from ad-hoc analysis to benchmarking and profiling tools and standardized reports.",
      "Heavily involved in “dual-control” testing process to ensure accurate implementation of models in production environments.",
      "Standardized and streamlined what were disparate and inefficient processes, scripts and schemas.",
      "Developed novel predictive features to enhance model performance.",
      "Developed and maintained model monitoring dashboards using cloud-based solutions.",
      "Developed consortium data warehouse for Worker’s Compensation and Commercial Auto insurance lines.",
      "Implemented dimensional analysis database and developed SSAS cubes.",
      "Mentored and led junior analysts and data scientists on multiple projects.",
    ],
    tools: "SQL Server, SSIS, R, Liquibase",
  },
  { role: "Project Manager", org: "InComm, Denver, CO", when: "2008 – 2009" },
  { role: "Project Coordinator", org: "OmniVision / CDM Optics, Boulder, CO", when: "2007 – 2008" },
  { role: "Business Analyst", org: "LNR Property, Miami, FL", when: "2005 – 2007" },
  { role: "Software Engineer", org: "Housing and Development Software, Ft. Lauderdale, FL", when: "2003 – 2004" },
  { role: "Software Engineer", org: "MedEvolve, Little Rock, AR", when: "1998 – 2003" },
];

export const education: { degree: string; school: string; when?: string }[] = [
  { degree: "Applied AI and Data Science Program (16 CEUs)", school: "MIT" },
  { degree: "Executive Project Management Program (105 hours)", school: "Florida Atlantic University" },
  { degree: "B.S., Biology, minor in Chemistry", school: "University of Arkansas at Little Rock" },
];

// `badge` links the certification name to the same page as that badge in
// src/config.ts (SITE.badges, matched by key).
export type Certification = { name: string; detail?: string; year: string; badge?: string };

export const certifications: Certification[] = [
  { name: "Applied AI and Data Science (MIT)", detail: "winner of course hackathon", year: "2026", badge: "mit" },
  { name: "Microsoft Certified IT Professional: Database Developer 2008 (MCITP)", year: "2012", badge: "microsoft" },
  { name: "Project Management Professional (PMP)", year: "2006" },
  { name: "Executive Certificate in Project Management (FAU)", year: "2006" },
  { name: "IEEE Certified Software Development Professional (CSDP)", year: "2004" },
];

export const skills = {
  "Data science": ["Predictive Modeling", "Feature Engineering", "Data Engineering"],
  Delivery: ["Project Management", "Business Analysis", "Process Engineering"],
  Tools: ["SQL", "Python", "Claude Code", "DataRobot"],
};
