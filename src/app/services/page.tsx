import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  ShieldCheck,
  Sparkles,
  Check,
} from "lucide-react";
import { MagneticButton } from "@/components/MagneticButton";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore iDevX services across Full-Stack Development, Cybersecurity Engineering, and AI & Digital Solutions.",
};

const SERVICE_TIERS = [
  {
    index: "01",
    title: "Full-Stack Development",
    href: "/services/full-stack-development",
    icon: Code2,
    accentFrom: "#FF5A00",
    accentTo: "#FF2E7E",
    intro:
      "Resilient, high-performance web platforms, storefronts, and internal systems engineered for real-world scale and clarity.",
    description:
      "From brand-defining business websites to transactional platforms with UPI QR payments, live telemetry, and role-based dashboards, we build full-stack products from database schema to polished UI.",
    features: [
      "Business Websites",
      "E-commerce Platforms",
      "Custom Web Applications",
      "Admin Dashboards",
      "Database Architecture",
      "API Development",
    ],
    techStack: ["Next.js", "React", "TypeScript", "Supabase", "Tailwind CSS", "PostgreSQL"],
    illustrationLabel: "Full-Stack Architecture · Client → API → Relational DB",
  },
  {
    index: "02",
    title: "Cybersecurity Engineering",
    href: "/services/cybersecurity",
    icon: ShieldCheck,
    accentFrom: "#FF2E7E",
    accentTo: "#7500FF",
    intro:
      "Proactive network visibility, Layer-2 discovery, and security operations interfaces designed for actionable defense.",
    description:
      "We engineer monitoring platforms that map IP-to-MAC bindings, govern authorized devices, surface real-time security events, and maintain immutable audit trails.",
    features: [
      "Network Monitoring",
      "Network Security Assessment",
      "Device Discovery",
      "Security Monitoring Dashboards",
      "Security Event Management",
    ],
    techStack: ["FastAPI", "Python", "IP-to-MAC Discovery", "Audit Logging", "Web Dashboards"],
    illustrationLabel: "Security Telemetry · Discovery → Policy → Quarantine",
  },
  {
    index: "03",
    title: "AI & Digital Solutions",
    href: "/services/ai-solutions",
    icon: Sparkles,
    accentFrom: "#FF5A00",
    accentTo: "#7500FF",
    intro:
      "Applied artificial intelligence, intelligent automation, and bespoke digital tools built around human-friendly workflows.",
    description:
      "We integrate foundation models, multilingual interaction layers, 3D visualization, and real-time streaming to turn complex problem spaces into intuitive digital products.",
    features: [
      "AI-powered Web Applications",
      "Intelligent Automation",
      "AI Integration",
      "Custom Digital Products",
    ],
    techStack: ["Amazon Bedrock", "Python", "Machine Learning", "Socket.io", "3D Web UI"],
    illustrationLabel: "Applied AI · Prompt / Sensor → Model Inference → Action",
  },
];

export default function ServicesPage() {
  return (
    <div className="pt-28 pb-24 sm:pt-36 sm:pb-32 editorial-grid">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Header */}
        <div className="max-w-3xl space-y-5 mb-16">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#FF5A00]">
            Services
          </p>
          <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-tight leading-[1.06] text-white">
            Three Core Disciplines.{" "}
            <span className="text-idevx-gradient">One Engineering Standard.</span>
          </h1>
          <p className="text-base sm:text-lg text-[#A1A8B8] leading-relaxed">
            Every iDevX engagement combines clean software architecture,
            security-minded engineering, and expressive user experience. Select a
            discipline below to inspect capabilities, architecture, and related builds.
          </p>
        </div>

        {/* Detailed Service Pillars */}
        <div className="space-y-10">
          {SERVICE_TIERS.map((tier) => {
            const Icon = tier.icon;
            return (
              <article
                key={tier.index}
                className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#101522] p-7 sm:p-10"
              >
                <div
                  aria-hidden="true"
                  className="absolute top-0 inset-x-0 h-[3px]"
                  style={{
                    background: `linear-gradient(90deg, ${tier.accentFrom}, ${tier.accentTo})`,
                  }}
                />

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  <div className="lg:col-span-7 space-y-5">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-sm font-bold text-[#FF5A00]">
                        /{tier.index}
                      </span>
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#080808] text-white">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                        {tier.title}
                      </h2>
                    </div>

                    <p className="text-base font-medium text-white/90">
                      {tier.intro}
                    </p>
                    <p className="text-sm sm:text-base text-[#A1A8B8] leading-relaxed">
                      {tier.description}
                    </p>

                    <div className="pt-2">
                      <p className="font-mono text-xs uppercase tracking-wider text-[#6E7689] mb-3">
                        Technology Stack
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {tier.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-white/10 bg-[#080808] px-3.5 py-1 font-mono text-xs text-[#A1A8B8]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-3">
                      <Link
                        href={tier.href}
                        className="inline-flex items-center gap-2 rounded-full bg-idevx-gradient px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(255,90,0,0.22)] hover:shadow-[0_10px_30px_rgba(117,0,255,0.35)] transition-shadow"
                      >
                        <span>Learn More</span>
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>

                  {/* Right Column: Visual Illustration + Feature Checklist */}
                  <div className="lg:col-span-5 space-y-5">
                    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#080808] p-5">
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 opacity-20"
                        style={{
                          background: `radial-gradient(circle at 20% 20%, ${tier.accentFrom}, transparent 60%), radial-gradient(circle at 85% 80%, ${tier.accentTo}, transparent 55%)`,
                        }}
                      />
                      <p className="relative z-10 font-mono text-[11px] uppercase tracking-wider text-[#A1A8B8]">
                        {tier.illustrationLabel}
                      </p>
                      <div className="relative z-10 mt-4 grid grid-cols-3 gap-2">
                        <div className="h-2 rounded-full bg-white/15" />
                        <div
                          className="h-2 rounded-full"
                          style={{ background: tier.accentFrom }}
                        />
                        <div
                          className="h-2 rounded-full"
                          style={{ background: tier.accentTo }}
                        />
                      </div>
                    </div>

                    <ul className="space-y-2.5 rounded-2xl border border-white/8 bg-[#080808]/65 p-5">
                      {tier.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-center gap-3 text-sm text-white/90"
                        >
                          <Check className="h-4 w-4 shrink-0 text-[#FF5A00]" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 rounded-3xl border border-white/10 bg-[#101522] p-8 sm:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Need a tailored architecture?
            </h2>
            <p className="text-sm sm:text-base text-[#A1A8B8]">
              Combine full-stack engineering, AI workflows, and security visibility
              in one unified build.
            </p>
          </div>
          <MagneticButton
            href="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-idevx-gradient px-7 py-3.5 text-sm font-semibold text-white"
          >
            <span>Start a Project</span>
            <ArrowUpRight className="h-4 w-4" />
          </MagneticButton>
        </div>
      </div>
    </div>
  );
}
