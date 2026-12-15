export interface SocialLink {
  label: string;
  href: string;
}

export const BRAND_CONFIG = {
  name: "iDevX",
  tagline: "Build. Innovate. Transform.",
  email: "idevx.in@gmail.com",
  website: "idevx.in",
  websiteUrl: "https://idevx.in",
  // Company contact number
  phone: "+91 9597308730",
  // Replace /brand/idevx-logo.svg with your exact uploaded iDevX logo file
  logoSrc: "/brand/idevx-logo.svg",
  logoAlt: "iDevX — Build. Innovate. Transform.",
  description:
    "iDevX is a digital technology agency crafting high-performance web applications, AI-powered digital products, and cybersecurity platforms.",
  // Populate only verified social links; unconfigured links are omitted from the UI
  socialLinks: [] as SocialLink[],
} as const;
