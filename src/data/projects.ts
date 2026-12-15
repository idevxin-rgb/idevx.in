export type ProjectCategory =
  | "All Projects"
  | "Full-Stack"
  | "Cybersecurity"
  | "AI & Innovation";

export type ProjectStatus = "Deployed" | "In Development" | "Concept";

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  tagline: string;
  category: Exclude<ProjectCategory, "All Projects">;
  status: ProjectStatus;
  statusDetail: string;
  techStack: string[];
  overview: string;
  problem: string;
  solution: string;
  architecture: string;
  features: string[];
  accentPrimary: string;
  accentSecondary: string;
  screenshotPlaceholderLabel: string;
  screenshotSrc?: string;
  liveUrl?: string;
  githubUrl?: string;
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "All Projects",
  "Full-Stack",
  "Cybersecurity",
  "AI & Innovation",
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "acet-evote",
    number: "01",
    title: "ACET eVote",
    tagline: "Student Council Election Platform",
    category: "Full-Stack",
    status: "Deployed",
    statusDetail: "Deployed on Vercel",
    techStack: ["React", "Supabase", "Email OTP Authentication", "Vercel"],
    overview:
      "A secure digital voting platform built for student council elections, replacing manual paper ballots with verified email OTP authentication and structured ballot management.",
    problem:
      "Campus elections require strict voter eligibility verification, tamper-resistant ballot submission, and fast tallying without long physical queues.",
    solution:
      "Engineered a streamlined React voting interface backed by Supabase for verified email OTP login, single-vote enforcement, and real-time administrative oversight.",
    architecture:
      "React client deployed on Vercel communicating with Supabase Auth (Email OTP) and PostgreSQL row-level security policies to enforce one-person-one-vote integrity.",
    features: [
      "Email OTP voter verification",
      "Structured candidate and position ballots",
      "Single-submission vote enforcement",
      "Admin election monitoring and result tallying",
    ],
    accentPrimary: "#FF5A00",
    accentSecondary: "#FF2E7E",
    screenshotPlaceholderLabel:
      "Editable Screenshot Placeholder — ACET eVote Ballot & OTP Flow",
  },
  {
    id: "printxpress",
    number: "02",
    title: "PrintXpress",
    tagline: "Commercial Print & Delivery Web Platform",
    category: "Full-Stack",
    status: "Deployed",
    statusDetail: "Production Web Platform",
    techStack: [
      "Next.js",
      "React",
      "Supabase",
      "UPI QR Gateway",
      "Live Telemetry",
    ],
    overview:
      "An end-to-end commercial print ordering and delivery platform enabling customers to upload print jobs, pay via UPI QR, and track fulfillment with live telemetry.",
    problem:
      "Traditional print shops rely on manual file sharing, fragmented pricing quotes, and opaque order status updates.",
    solution:
      "Built a unified Next.js ordering storefront and operations backend with integrated UPI QR payment flows and real-time job status telemetry.",
    architecture:
      "Next.js App Router frontend connected to Supabase storage, database tables, and live telemetry updates for order state transitions.",
    features: [
      "Document upload and print specification configurator",
      "UPI QR payment gateway integration",
      "Live order and delivery telemetry tracking",
      "Operations dashboard for print queue management",
    ],
    accentPrimary: "#FF5A00",
    accentSecondary: "#7500FF",
    screenshotPlaceholderLabel:
      "Editable Screenshot Placeholder — PrintXpress Ordering & Telemetry UI",
  },
  {
    id: "acet-camri",
    number: "03",
    title: "ACET Camri",
    tagline: "Institutional Department Web Platform",
    category: "Full-Stack",
    status: "In Development",
    statusDetail: "Status: Under Production",
    techStack: ["React", "Supabase", "Full-Stack Architecture"],
    overview:
      "An institutional department web platform designed to centralize academic announcements, departmental resources, and faculty-student workflows.",
    problem:
      "Departmental updates, schedules, and academic resources are often scattered across informal channels with no central source of truth.",
    solution:
      "Developing a cohesive React and Supabase full-stack portal tailored for structured departmental publishing and role-aware content management.",
    architecture:
      "Modular React frontend paired with Supabase authentication, relational data modeling, and managed media storage.",
    features: [
      "Departmental announcements and academic notices",
      "Structured resource and curriculum directory",
      "Role-based administrative content updates",
      "Responsive mobile-first institutional layout",
    ],
    accentPrimary: "#FF2E7E",
    accentSecondary: "#7500FF",
    screenshotPlaceholderLabel:
      "Editable Screenshot Placeholder — ACET Camri Department Portal",
  },
  {
    id: "stock-bridge-shieldai",
    number: "04",
    title: "Stock Bridge & ShieldAI",
    tagline: "Applied AI Hackathon Systems",
    category: "AI & Innovation",
    status: "Concept",
    statusDetail: "Hackathon Prototype",
    techStack: ["Amazon Bedrock", "Python", "Machine Learning", "Socket.io"],
    overview:
      "Applied AI systems developed in a rapid hackathon environment, combining foundation model reasoning via Amazon Bedrock with real-time event streaming over Socket.io.",
    problem:
      "Decision-makers in fast-moving environments need immediate synthesis of incoming signals rather than static post-hoc reports.",
    solution:
      "Paired Python ML pipelines and Amazon Bedrock inference with a Socket.io real-time transport layer to surface live insights and automated alerts.",
    architecture:
      "Python backend orchestrating Amazon Bedrock model calls and ML scoring, pushing live events over Socket.io to an interactive web client.",
    features: [
      "Amazon Bedrock foundation model integration",
      "Python machine learning inference pipeline",
      "Low-latency Socket.io real-time event streaming",
      "Interactive live monitoring interface",
    ],
    accentPrimary: "#7500FF",
    accentSecondary: "#FF5A00",
    screenshotPlaceholderLabel:
      "Editable Screenshot Placeholder — Stock Bridge & ShieldAI System View",
  },
  {
    id: "lumiere",
    number: "05",
    title: "LUMIÈRE",
    tagline: "Modern Fine Dining Website",
    category: "Full-Stack",
    status: "Deployed",
    statusDetail: "Brand Experience",
    techStack: ["HTML", "CSS", "JavaScript"],
    overview:
      "A refined black-and-gold fine dining web experience crafted to translate culinary artistry and atmosphere into an editorial digital presence.",
    problem:
      "Luxury hospitality brands often lose their tactile atmosphere on generic templates that fail to convey ambiance and craft.",
    solution:
      "Designed and coded a bespoke black-and-gold visual system with curated typography, menu storytelling, and smooth client-side interactions.",
    architecture:
      "Lightweight semantic HTML, custom CSS design tokens, and vanilla JavaScript transitions optimized for fast initial load.",
    features: [
      "Editorial black-and-gold visual direction",
      "Curated tasting menu and culinary showcase",
      "Smooth scroll choreography and interactive sections",
      "Responsive reservation and venue presentation",
    ],
    accentPrimary: "#D4AF37",
    accentSecondary: "#FF5A00",
    screenshotPlaceholderLabel:
      "Editable Screenshot Placeholder — LUMIÈRE Fine Dining Experience",
  },
  {
    id: "ai-house-design",
    number: "06",
    title: "AI House Design",
    tagline: "AI-Powered Home Design Platform",
    category: "AI & Innovation",
    status: "In Development",
    statusDetail: "Developing Platform",
    techStack: [
      "AI Planning Engine",
      "3D Visualization",
      "Multilingual UI",
      "Budget Estimation",
    ],
    overview:
      "An AI-assisted residential planning platform that generates land-size-aware layouts, multilingual guidance, 3D house visualization, and preliminary budget estimates.",
    problem:
      "Homeowners and small builders struggle to translate plot dimensions and regional language requirements into early spatial concepts and realistic cost ranges.",
    solution:
      "Created an interactive workflow combining plot-dimension inputs, multilingual interaction, 3D spatial previews, and structured budget estimation.",
    architecture:
      "Interactive web frontend coordinating land-parameter prompts, multilingual state, 3D scene rendering, and cost-breakdown calculation modules.",
    features: [
      "Land-size-based architectural planning",
      "Multilingual user interaction support",
      "Interactive 3D house visualization",
      "Automated preliminary budget estimation",
    ],
    accentPrimary: "#FF5A00",
    accentSecondary: "#7500FF",
    screenshotPlaceholderLabel:
      "Editable Screenshot Placeholder — AI House Design 3D Planner",
  },
  {
    id: "bazaar",
    number: "07",
    title: "Bazaar",
    tagline: "E-commerce Shopping Platform",
    category: "Full-Stack",
    status: "In Development",
    statusDetail: "Developing Storefront",
    techStack: ["Modern Web Stack", "Product Catalog", "Cart & Checkout Flow"],
    overview:
      "An e-commerce shopping platform focused on clean product discovery, responsive catalog browsing, and a friction-free cart and checkout experience.",
    problem:
      "Online shoppers abandon cluttered storefronts with slow filtering, unclear product details, and confusing cart state.",
    solution:
      "Implemented a structured storefront layout with intuitive category browsing, product detail views, and responsive cart management.",
    architecture:
      "Component-driven storefront architecture with modular product catalog state, cart persistence, and clean checkout presentation.",
    features: [
      "Responsive product catalog and category browsing",
      "Interactive shopping cart state management",
      "Clean product detail presentation",
      "Mobile-friendly checkout flow",
    ],
    accentPrimary: "#FF2E7E",
    accentSecondary: "#FF5A00",
    screenshotPlaceholderLabel:
      "Editable Screenshot Placeholder — Bazaar Storefront & Cart Flow",
  },
  {
    id: "l2-unmasker",
    number: "08",
    title: "L2-Unmasker (L2U)",
    tagline: "Cybersecurity and Network Monitoring Platform",
    category: "Cybersecurity",
    status: "In Development",
    statusDetail: "Active Platform Engineering",
    techStack: [
      "FastAPI",
      "Web Dashboard Architecture",
      "IP-to-MAC Discovery",
      "Security Audit Engine",
    ],
    overview:
      "A network visibility and Layer-2 security monitoring platform providing IP-to-MAC discovery, authorized-device governance, alerting, quarantine status tracking, and audit history.",
    problem:
      "Unauthorized or spoofed devices on local networks often go undetected until lateral movement or service disruption occurs.",
    solution:
      "Built a FastAPI backend and security dashboard that continuously maps IP-to-MAC bindings, flags anomalies, tracks quarantine states, and logs full audit history.",
    architecture:
      "FastAPI service layer handling network discovery telemetry, device authorization rules, alert generation, and audit persistence, paired with a real-time web dashboard.",
    features: [
      "Automated IP-to-MAC device discovery",
      "Authorized-device inventory management",
      "Real-time security alerts and anomaly flagging",
      "Device quarantine status and immutable audit history",
    ],
    accentPrimary: "#7500FF",
    accentSecondary: "#FF2E7E",
    screenshotPlaceholderLabel:
      "Editable Screenshot Placeholder — L2-Unmasker Security Dashboard",
  },
  {
    id: "shield-ai",
    number: "09",
    title: "Shield AI",
    tagline: "AI-Powered Website Project",
    category: "AI & Innovation",
    status: "In Development",
    statusDetail: "Developing AI Web Experience",
    techStack: ["AI Web Architecture", "Interactive UI", "Modern Frontend"],
    overview:
      "An AI-powered web project designed to deliver intelligent user assistance and security-minded digital workflows through a clean, modern interface.",
    problem:
      "Users navigating complex digital tools often face steep learning curves without contextual, intelligent guidance.",
    solution:
      "Designed an interactive AI-driven web interface that pairs clear visual hierarchy with responsive intelligent workflows.",
    architecture:
      "Modern web frontend structured for modular AI capability integration, responsive state handling, and clean API communication.",
    features: [
      "AI-assisted interactive web workflows",
      "Clean, high-contrast user interface",
      "Modular integration-ready architecture",
      "Responsive layout across desktop and mobile",
    ],
    accentPrimary: "#FF5A00",
    accentSecondary: "#7500FF",
    screenshotPlaceholderLabel:
      "Editable Screenshot Placeholder — Shield AI Interface Preview",
  },
  {
    id: "water-reminder",
    number: "10",
    title: "Water Reminder",
    tagline: "Smart Drinking-Water Reminder Application",
    category: "Full-Stack",
    status: "Deployed",
    statusDetail: "Functional Utility App",
    techStack: ["Web Application", "Notification API", "Habit Tracking"],
    overview:
      "A focused hydration utility application featuring scheduled notification reminders and daily intake tracking to build consistent wellness habits.",
    problem:
      "Busy professionals and students frequently forget regular hydration during long work or study sessions.",
    solution:
      "Created a lightweight, distraction-free reminder app with browser notification support and intuitive daily progress feedback.",
    architecture:
      "Client-side web application leveraging browser Notification APIs, interval scheduling, and local state persistence.",
    features: [
      "Customizable hydration reminder intervals",
      "Native browser notification alerts",
      "Daily water intake progress tracking",
      "Lightweight, accessible interface",
    ],
    accentPrimary: "#FF5A00",
    accentSecondary: "#FF2E7E",
    screenshotPlaceholderLabel:
      "Editable Screenshot Placeholder — Water Reminder App Interface",
  },
];
