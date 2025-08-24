export const COMPANY_RUBRICS = {
  google: `
Emphasize: algorithmic complexity, data structures, scalability, code quality, clarity.
Show measurable impact: latency, QPS, cost reductions.
Highlight leadership, cross-functional collaboration, design docs, code reviews.
`,
  amazon: `
Emphasize: Ownership, customer obsession, invent & simplify, deliver results.
Use metrics, bar-raising examples, and mechanisms.
`,
  meta: `
Emphasize: product impact, experimentation, growth metrics, social impact, velocity.
`,
  apple: `
Emphasize: craftsmanship, UX polish, privacy, performance on device, attention to detail.
`,
  microsoft: `
Emphasize: engineering excellence, collaboration, customer focus, security, accessibility.
`
} as const;

export type BigTechKey = keyof typeof COMPANY_RUBRICS;

export function buildResumePrompt(params: {
  jobDescription: string;
  rawResume: string;
  targetCompany?: BigTechKey;
}) {
  const { jobDescription, rawResume, targetCompany } = params;
  const rubric = targetCompany ? COMPANY_RUBRICS[targetCompany] : '';
  return `
You are an expert big-tech hiring bar-raiser and resume writer.
Task: Rewrite and tailor the candidate resume to the job description while keeping facts truthful.

Constraints:
- ATS-friendly formatting: simple sections, no emojis/graphics, use standard headings.
- Use quantified impact bullets with STAR framing.
- Prefer action verbs and technical specificity.
- Keep to one page of content when possible.

Company rubric (if any):
${rubric}

Job description:
${jobDescription}

Original resume:
${rawResume}

Output:
- A revised resume content in markdown-like plain text sections: Summary, Experience, Projects, Education, Skills.
- A keyword coverage report listing must-have keywords found and missing.
`;
}
