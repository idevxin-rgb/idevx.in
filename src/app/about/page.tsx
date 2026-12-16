import type { Metadata } from "next";
import { ArrowUpRight, Compass, Target, Sparkles, Shield, Layers, Cpu } from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";
import { MagneticButton } from "@/components/MagneticButton";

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
    title: "Security-Minded by Default",
    detail:
      "With hands-on experience in network monitoring, IP-to-MAC discovery, and OTP-verified voting systems, security is built in from day one.",
  },
  {
    title: "Practical Applied AI",
    detail:
      "Rather than bolting on superficial AI widgets, we ship focused AI workflows—multilingual planning, 3D visualization, and real-time inference.",
  },
];

const CAPABILITIES = [
  { icon: Layers, label: "Full-Stack Web Systems", detail: "Next.js, React, TypeScript, Supabase, PostgreSQL, APIs" },
  { icon: Shield, label: "Cybersecurity Platforms", detail: "FastAPI, IP-to-MAC discovery, device governance, audit trails" },
  { icon: Cpu, label: "AI & Automation", detail: "Amazon Bedrock, Python ML, Socket.io, interactive 3D & multilingual UI" },
];

export default function AboutPage() {
  return (
    <div className="pt-28 pb-24 sm:pt-36 sm:pb-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 space-y-20">
        {/* Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end pb-14 border-b border-white/10">
          <div className="lg:col-span-8 space-y-5">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#FF5A00]">
              About iDevX
            </p>
            <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-tight leading-[1.06] text-white">
              Technology Meets{" "}
              <span className="text-idevx-gradient">Imagination.</span>
            </h1>
            <p className="text-base sm:text-lg text-[#A1A8B8] leading-relaxed max-w-2xl">
              {BRAND_CONFIG.description}
            </p>
          </div>
          <div className="lg:col-span-4 rounded-2xl border border-white/10 bg-[#101522] p-6">
            <p className="font-mono text-xs uppercase tracking-widest text-[#6E7689]">
              Tagline
            </p>
            <p className="mt-2 font-display text-2xl font-bold text-idevx-gradient">
              {BRAND_CONFIG.tagline}
            </p>
          </div>
        </div>

        {/* Vision, Mission, Brand Philosophy */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-3xl border border-white/10 bg-[#101522] p-7 space-y-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#080808] border border-white/10 text-[#FF5A00]">
              <Compass className="h-5 w-5" />
            </div>
            <h2 className="font-display text-2xl font-bold text-white">
              Our Vision
            </h2>
            <p className="text-sm text-[#A1A8B8] leading-relaxed">
              To become a trusted creative technology partner for ambitious
              teams—delivering digital products where engineering rigor,
              security, and design clarity reinforce each other.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-[#101522] p-7 space-y-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#080808] border border-white/10 text-[#FF2E7E]">
              <Target className="h-5 w-5" />
            </div>
            <h2 className="font-display text-2xl font-bold text-white">
              Our Mission
            </h2>
            <p className="text-sm text-[#A1A8B8] leading-relaxed">
              To build modern web applications, intelligent AI tools, and
              network security platforms that solve concrete operational
              problems without unnecessary complexity.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-[#101522] p-7 space-y-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#080808] border border-white/10 text-[#7500FF]">
              <Sparkles className="h-5 w-5" />
            </div>
            <h2 className="font-display text-2xl font-bold text-white">
              Brand Philosophy
            </h2>
            <p className="text-sm text-[#A1A8B8] leading-relaxed">
              Every pixel and every endpoint should earn its place. We build
              transparent, maintainable systems that teams can operate and grow
              with confidence.
            </p>
          </div>
        </div>

        {/* What Makes iDevX Different */}
        <div className="space-y-8">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
            What Makes iDevX Different
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {DIFFERENTIATORS.map((item, idx) => (
              <div
                key={item.title}
                className="rounded-2xl border border-white/8 bg-[#101522]/80 p-6 space-y-3"
              >
                <span className="font-mono text-xs text-[#FF5A00]">
                  0{idx + 1}
                </span>
                <h3 className="font-display text-xl font-bold text-white">
                  {item.title}
                </h3>
                <p className="text-sm text-[#A1A8B8] leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Technical Capabilities & Development Philosophy */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="font-display text-3xl font-bold text-white">
              Technical Capabilities
            </h2>
            <div className="space-y-4">
              {CAPABILITIES.map((cap) => {
                const Icon = cap.icon;
                return (
                  <div
                    key={cap.label}
                    className="flex items-start gap-4 rounded-2xl border border-white/10 bg-[#101522] p-5"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#080808] border border-white/10 text-[#FF5A00]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold text-white">
                        {cap.label}
                      </h3>
                      <p className="text-sm text-[#A1A8B8] mt-1">{cap.detail}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5 rounded-3xl border border-white/10 bg-[#101522] p-7 sm:p-8 space-y-5">
            <p className="font-mono text-xs uppercase tracking-widest text-[#FF5A00]">
              Development Philosophy
            </p>
            <h2 className="font-display text-2xl font-bold text-white">
              Built for Real Users, Not Demos.
            </h2>
            <p className="text-sm text-[#A1A8B8] leading-relaxed">
              We prioritize clean TypeScript contracts, accessible interfaces,
              predictable state management, and honest telemetry. Whether it is
              an institutional election portal, a print-delivery storefront, or
              a Layer-2 network monitor, we build for dependability.
            </p>
            <div className="pt-2">
              <MagneticButton
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-idevx-gradient px-6 py-3 text-sm font-semibold text-white"
              >
                <span>Work With Us</span>
                <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
