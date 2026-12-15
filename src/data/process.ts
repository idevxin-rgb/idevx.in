export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  deliverable: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "Discover",
    description: "Understand the client's business and requirements.",
    deliverable: "Scope brief & technical discovery",
  },
  {
    step: "02",
    title: "Strategize",
    description: "Plan architecture, technology and experience.",
    deliverable: "System blueprint & stack roadmap",
  },
  {
    step: "03",
    title: "Design",
    description: "Create a polished, intuitive interface.",
    deliverable: "Design system & interactive prototypes",
  },
  {
    step: "04",
    title: "Develop",
    description: "Build secure, responsive and scalable applications.",
    deliverable: "Production code, APIs & security checks",
  },
  {
    step: "05",
    title: "Deploy",
    description: "Test, launch and deliver the final product.",
    deliverable: "QA verification, launch & handover",
  },
];
