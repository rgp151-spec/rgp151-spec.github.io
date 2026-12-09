// Your resume content. The About & Resume page renders from this file,
// and prints as a clean resume (File > Print, or Save as PDF).

export const summary =
  "Data scientist with N years in property & casualty insurance, specialising in pricing, claims analytics and model governance. Replace this with your own two or three sentences.";

export const experience = [
  {
    role: "Senior Data Scientist",
    org: "Company Name",
    when: "2022 – present",
    points: [
      "Built a frequency/severity pricing model for personal auto that improved Gini by X points over the incumbent GLM.",
      "Led model documentation and validation for regulatory rate filings.",
    ],
  },
  {
    role: "Actuarial Analyst",
    org: "Company Name",
    when: "2018 – 2022",
    points: [
      "Maintained loss reserving triangles and IBNR estimates for commercial lines.",
      "Automated monthly loss ratio reporting in Python, cutting turnaround from 3 days to 3 hours.",
    ],
  },
];

export const education = [
  { degree: "M.S., Data Science", school: "University Name", when: "2021" },
  { degree: "B.S., Mathematics", school: "University Name", when: "2018" },
];

export const certifications = ["Actuarial exams / designations (e.g. ACAS)", "Cloud or ML certifications"];

export const skills = {
  Modeling: ["GLMs (Poisson, Gamma, Tweedie)", "Gradient boosting", "Survival analysis", "Model monitoring"],
  Insurance: ["Ratemaking", "Loss reserving", "Claims triage", "Fraud detection"],
  Tools: ["Python", "SQL", "R", "scikit-learn", "XGBoost / LightGBM", "Git"],
};
