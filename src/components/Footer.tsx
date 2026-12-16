import Link from "next/link";
import { BRAND_CONFIG } from "@/config/brand";
import { PROJECTS } from "@/data/projects";
import { BrandLogo } from "./BrandLogo";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Process", href: "/process" },
  { label: "Contact", href: "/contact" },
];

const SERVICE_LINKS = [
  {
    label: "Full-Stack Development",
    href: "/services/full-stack-development",
  },
  { label: "AI & Digital Solutions", href: "/services/ai-solutions" },
];

export function Footer() {
  const featuredProjects = PROJECTS.slice(0, 5);

  return (
    <footer className="border-t border-slate-200 bg-white pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-200">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-block">
              <BrandLogo />
            </Link>
            <p className="max-w-sm text-sm text-slate-600 leading-relaxed">
              {BRAND_CONFIG.description}
            </p>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF6200] font-semibold">
              {BRAND_CONFIG.tagline}
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-mono text-xs uppercase tracking-wider text-slate-400">
              Navigation
            </h3>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-600 hover:text-[#FF6200] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-mono text-xs uppercase tracking-wider text-slate-400">
              Services
            </h3>
            <ul className="space-y-2.5">
              {SERVICE_LINKS.map((service) => (
                <li key={service.href}>
                  <Link
                    href={service.href}
                    className="text-sm text-slate-600 hover:text-[#FF6200] transition-colors"
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Projects */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-mono text-xs uppercase tracking-wider text-slate-400">
              Projects
            </h3>
            <ul className="space-y-2.5">
              {featuredProjects.map((project) => (
                <li key={project.id}>
                  <Link
                    href={`/projects/${project.id}`}
                    className="text-sm text-slate-600 hover:text-[#FF6200] transition-colors"
                  >
                    {project.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-mono text-xs uppercase tracking-wider text-slate-400">
              Contact
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-600">
              <li>
                <a
                  href={`mailto:${BRAND_CONFIG.email}`}
                  className="hover:text-[#FF6200] transition-colors break-all"
                >
                  {BRAND_CONFIG.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${BRAND_CONFIG.phone.replace(/\s+/g, "")}`}
                  className="hover:text-[#FF6200] transition-colors"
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
                      className="text-xs font-mono uppercase tracking-wider text-slate-700 hover:text-[#FF6200]"
                    >
                      {social.label}
                    </a>
                  ))}
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>&copy; 2026 {BRAND_CONFIG.name}. All rights reserved.</p>
          <p className="font-mono">{BRAND_CONFIG.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
