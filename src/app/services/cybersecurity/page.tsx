import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Activity,
  Radar,
  Network,
  BellRing,
  ShieldAlert,
  Laptop,
} from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { MagneticButton } from "@/components/MagneticButton";

export const metadata: Metadata = {
  title: "Cybersecurity Engineering",
  description:
    "Network monitoring, device discovery, IP-to-MAC visibility, security event management, and L2-Unmasker architecture by iDevX.",
};

const CAPABILITIES = [
  {
    icon: Activity,
    title: "Network Monitoring",
    detail:
      "Continuous visibility into active hosts, link states, and local network telemetry.",
  },
  {
    icon: Radar,
    title: "Network Device Discovery",
    detail:
      "Automated enumeration of connected endpoints to eliminate blind spots across subnets.",
  },
  {
    icon: Network,
    title: "IP & MAC Visibility",
    detail:
      "Real-time IP-to-MAC binding inspection to surface unauthorized or spoofed hardware.",
  },
  {
    icon: BellRing,
    title: "Security Event Monitoring",
    detail:
      "Structured alerting and chronological event feeds for rapid anomaly triage.",
  },
  {
    icon: ShieldAlert,
    title: "Network Security Assessment",
    detail:
      "Posture evaluation across local infrastructure to identify misconfigurations and exposure.",
  },
  {
    icon: Laptop,
    title: "Device Management",
    detail:
      "Authorized-device allowlists, quarantine status workflows, and immutable audit history.",
  },
];

export default function CybersecurityServicePage() {
  const l2u = PROJECTS.find((p) => p.id === "l2-unmasker");

  return (
    <div className="pt-28 pb-24 sm:pt-36 sm:pb-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Link
          href="/services"
          className="inline-flex items-center gap-2 text-sm text-[#A1A8B8] hover:text-white transition-colors mb-8"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Services</span>
        </Link>

        {/* Hero */}
        <div className="rounded-3xl border border-[#7500FF]/30 bg-[#101522] p-8 sm:p-12 mb-14 relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#7500FF]/20 blur-3xl"
          />
          <div className="relative z-10 max-w-3xl space-y-5">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#C084FC]">
              Service 02 · Cybersecurity Engineering
            </p>
            <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-tight leading-[1.06] text-white">
              Layer-2 Visibility &amp;{" "}
              <span className="text-idevx-gradient">Security Telemetry.</span>
            </h1>
            <p className="text-base sm:text-lg text-[#A1A8B8] leading-relaxed">
              We build network monitoring platforms, device discovery engines,
              and security event dashboards that give administrators clear
              control over every connected endpoint.
            </p>
          </div>
        </div>

        {/* 6 Security Capabilities */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CAPABILITIES.map((cap) => {
            const Icon = cap.icon;
            return (
              <div
                key={cap.title}
                className="rounded-2xl border border-white/10 bg-[#101522] p-6 space-y-3"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-[#080808] text-[#C084FC]">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="font-display text-lg font-bold text-white">
                  {cap.title}
                </h2>
                <p className="text-sm text-[#A1A8B8] leading-relaxed">
                  {cap.detail}
                </p>
              </div>
            );
          })}
        </div>

        {/* L2-Unmasker Case Study */}
        {l2u && (
          <div className="mt-16 rounded-3xl border border-white/10 bg-[#101522] p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="font-mono text-xs uppercase tracking-widest text-[#FF5A00]">
                Flagship Case Study · {l2u.status}
              </span>
              <h2 className="font-display text-3xl font-bold text-white">
                {l2u.title}
              </h2>
              <p className="text-sm sm:text-base text-[#A1A8B8] leading-relaxed">
                {l2u.overview}
              </p>
              <p className="text-sm text-[#6E7689] leading-relaxed">
                {l2u.architecture}
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                {l2u.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/10 bg-[#080808] px-3 py-1 font-mono text-xs text-white/85"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4 rounded-2xl border border-white/10 bg-[#080808] p-6">
              <p className="font-mono text-xs uppercase tracking-wider text-[#6E7689]">
                Implemented Capabilities
              </p>
              <ul className="space-y-2.5">
                {l2u.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2.5 text-sm text-[#A1A8B8]"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#7500FF]" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-3">
                <Link
                  href={`/projects/${l2u.id}`}
                  className="inline-flex items-center gap-2 rounded-full bg-idevx-gradient px-5 py-2.5 text-sm font-semibold text-white"
                >
                  <span>Inspect L2-Unmasker</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* CTA */}
        <div className="mt-14 text-center space-y-5">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
            Building a security or monitoring tool?
          </h2>
          <MagneticButton
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-idevx-gradient px-7 py-3.5 text-sm font-semibold text-white"
          >
            <span>Start a Security Project</span>
            <ArrowUpRight className="h-4 w-4" />
          </MagneticButton>
        </div>
      </div>
    </div>
  );
}
