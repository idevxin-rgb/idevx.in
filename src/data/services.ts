export interface ServiceCategory {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  accentFrom: string;
  accentTo: string;
  items: string[];
  summary: string;
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: "full-stack",
    index: "01",
    title: "FULL-STACK DEVELOPMENT",
    subtitle: "Resilient Web Platforms & Engineered Systems",
    accentFrom: "#FF5A00",
    accentTo: "#FF2E7E",
    summary:
      "End-to-end digital products architected for speed, maintainability, and seamless user conversion.",
    items: [
      "Business Websites",
      "E-commerce Platforms",
      "Custom Web Applications",
      "Admin Dashboards",
      "Database Architecture",
      "API Development",
    ],
  },
  {
    id: "cybersecurity",
    index: "02",
    title: "CYBERSECURITY",
    subtitle: "Visibility, Defense & Network Intelligence",
    accentFrom: "#FF2E7E",
    accentTo: "#7500FF",
    summary:
      "Proactive network telemetry, asset discovery, and security operations interfaces built for real-time clarity.",
    items: [
      "Network Monitoring",
      "Network Security Assessment",
      "Device Discovery",
      "Security Monitoring Dashboards",
      "Security Event Management",
    ],
  },
  {
    id: "ai-digital",
    index: "03",
    title: "AI & DIGITAL SOLUTIONS",
    subtitle: "Applied Intelligence & Automated Workflows",
    accentFrom: "#FF5A00",
    accentTo: "#7500FF",
    summary:
      "Practical AI integrations and bespoke digital tools that turn complex workflows into intuitive experiences.",
    items: [
      "AI-powered Web Applications",
      "Intelligent Automation",
      "AI Integration",
      "Custom Digital Products",
    ],
  },
];
