import type { Metadata } from "next";
import { Compass, Target, Sparkles, Shield, Layers, Cpu } from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";

export const metadata: Metadata = {
  title: "About iDevX",
  description:
    "Technology Meets Imagination — learn about iDevX's vision, mission, brand philosophy, and engineering capabilities.",
};

const DIFFERENTIATORS = [
  {
    title: "Engineering + Editorial Craft",
    detail:
      "We refuse to separate clean backend architecture from expressive visual design—every interface is built to feel deliberate and fast.",
  },
  {
    title: "Reliable Engineering by Default",
    detail:
      "With hands-on experience in OTP-verified voting systems, transactional storefronts, and real-time dashboards, reliability is built in from day one.",
  },
  {
    title: "Practical Applied AI",
    detail:
      "Rather than bolting on superficial AI widgets, we ship focused AI workflows—multilingual planning, 3D visualization, and real-time inference.",
  },
];

const CAPABILITIES = [
  {
    icon: Layers,
    label: "Full-Stack Web Systems",
    detail: "Next.js, React, TypeScript, Supabase, PostgreSQL, APIs",
  },
  {
    icon: Shield,
    label: "Network & Operations Dashboards",
    detail: "FastAPI, IP-to-MAC discovery, device governance, audit trails",
  },
  {
    icon: Cpu,
    label: "AI & Automation",
    detail: "Python ML, interactive 3D planning, multilingual workflows",
  },
];

export default function AboutPage() {
  return (
    <div className="pt-28 pb-24 sm:pt-36 sm:pb-32 bg-[#F8FAFC]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 space-y-20">
        {/* Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end pb-14 border-b border-slate-200">
          <div className="lg:col-span-8 space-y-5">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#FF6200] font-semibold">
              About iDevX
            </p>
            <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-tight leading-[1.06] text-[#0F172A]">
              Technology Meets{" "}
              <span className="text-idevx-gradient">Imagination.</span>
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              {BRAND_CONFIG.description}
            </p>
          </div>
          <div className="lg:col-span-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs">
            <p className="font-mono text-xs uppercase tracking-widest text-slate-400">
              Tagline
            </p>
            <p className="mt-2 font-display text-2xl font-bold text-idevx-gradient">
              {BRAND_CONFIG.tagline}
            </p>
          </div>
        </div>

        {/* Vision, Mission, Brand Philosophy */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-3xl border border-slate-200 bg-white p-7 space-y-3 shadow-2xs">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 border border-orange-200 text-[#FF6200]">
              <Compass className="h-5 w-5" />
            </div>
            <h2 className="font-display text-2xl font-bold text-[#0F172A]">
              Our Vision
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              To become a trusted creative technology partner for ambitious
              teams—delivering digital products where engineering rigor,
              reliability, and design clarity reinforce each other.
            </p>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-7 space-y-3 shadow-2xs">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-pink-50 border border-pink-200 text-[#FF1A75]">
              <Target className="h-5 w-5" />
            </div>
            <h2 className="font-display text-2xl font-bold text-[#0F172A]">
              Our Mission
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              To build modern web applications and intelligent AI tools that
              solve concrete operational problems without unnecessary
              complexity.
            </p>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-7 space-y-3 shadow-2xs">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-50 border border-purple-200 text-[#6D00FF]">
              <Sparkles className="h-5 w-5" />
            </div>
            <h2 className="font-display text-2xl font-bold text-[#0F172A]">
              Brand Philosophy
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Every pixel and every endpoint should earn its place. We build
              transparent, maintainable systems that teams can operate and grow
              with confidence.
            </p>
          </div>
        </div>

        {/* What Makes iDevX Different */}
        <div className="space-y-8">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0F172A]">
            What Makes iDevX Different
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {DIFFERENTIATORS.map((item, idx) => (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 space-y-3 shadow-2xs"
              >
                <span className="font-mono text-xs font-bold text-[#FF6200]">
                  0{idx + 1}
                </span>
                <h3 className="font-display text-xl font-bold text-[#0F172A]">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Technical Capabilities & Development Philosophy */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="font-display text-3xl font-bold text-[#0F172A]">
              Technical Capabilities
            </h2>
            <div className="space-y-4">
              {CAPABILITIES.map((cap) => {
                const Icon = cap.icon;
                return (
                  <div
                    key={cap.label}
                    className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-50 border border-orange-200 text-[#FF6200]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold text-[#0F172A]">
                        {cap.label}
                      </h3>
                      <p className="text-sm text-slate-600 mt-1">{cap.detail}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5 rounded-3xl border border-slate-200 bg-white p-7 sm:p-8 space-y-5 shadow-2xs">
            <p className="font-mono text-xs uppercase tracking-widest text-[#FF6200] font-semibold">
              Development Philosophy
            </p>
            <h2 className="font-display text-2xl font-bold text-[#0F172A]">
              Built for Real Users, Not Demos.
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              We prioritize clean TypeScript contracts, accessible interfaces,
              predictable state management, and honest telemetry. Whether it is
              an institutional election portal, a print-delivery storefront, or
              an AI-assisted planner, we build for dependability.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
