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
  // Replace with the official company phone number when ready
  phone: "[INSERT COMPANY CONTACT NUMBER]",
  // Replace /brand/idevx-logo.svg with your exact uploaded iDevX logo file
  logoSrc: "/brand/idevx-logo.svg",
  logoAlt: "iDevX — Build. Innovate. Transform.",
  description:
    "iDevX is a digital technology agency crafting high-performance web applications, AI-powered digital products, and cybersecurity platforms.",
  // Populate only verified social links; unconfigured links are omitted from the UI
  socialLinks: [] as SocialLink[],
} as const;
