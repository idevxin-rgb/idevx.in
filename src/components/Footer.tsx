import { BRAND_CONFIG } from "@/config/brand";
import { SERVICE_CATEGORIES } from "@/data/services";
import { BrandLogo } from "./BrandLogo";

const QUICK_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#080808] pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/8">
          {/* Brand Summary */}
          <div className="lg:col-span-5 space-y-4">
            <BrandLogo />
            <p className="max-w-sm text-sm text-[#A1A8B8] leading-relaxed">
              {BRAND_CONFIG.description}
            </p>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF5A00]">
              {BRAND_CONFIG.tagline}
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-mono text-xs uppercase tracking-wider text-[#6E7689]">
              Navigation
            </h3>
            <ul className="space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-[#A1A8B8] hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-mono text-xs uppercase tracking-wider text-[#6E7689]">
              Services
            </h3>
            <ul className="space-y-2.5">
              {SERVICE_CATEGORIES.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="text-sm text-[#A1A8B8] hover:text-white transition-colors"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-mono text-xs uppercase tracking-wider text-[#6E7689]">
              Contact
            </h3>
            <ul className="space-y-2.5 text-sm text-[#A1A8B8]">
              <li>
                <a
                  href={`mailto:${BRAND_CONFIG.email}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {BRAND_CONFIG.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${BRAND_CONFIG.phone.replace(/\s+/g, "")}`}
                  className="hover:text-white transition-colors"
                >
                  {BRAND_CONFIG.phone}
                </a>
              </li>
              <li>{BRAND_CONFIG.website}</li>
              {BRAND_CONFIG.socialLinks.length > 0 && (
                <li className="pt-2 flex flex-wrap gap-3">
                  {BRAND_CONFIG.socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-mono uppercase tracking-wider text-white/80 hover:text-[#FF5A00]"
                    >
                      {social.label}
                    </a>
                  ))}
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6E7689]">
          <p>
            &copy; 2026 {BRAND_CONFIG.name}. All rights reserved.
          </p>
          <p className="font-mono">{BRAND_CONFIG.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
