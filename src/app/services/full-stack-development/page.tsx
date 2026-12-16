import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Globe,
  ShoppingBag,
  Layers,
  LayoutDashboard,
  Database,
} from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { MagneticButton } from "@/components/MagneticButton";

export const metadata: Metadata = {
  title: "Full-Stack Development",
  description:
    "Business websites, e-commerce platforms, custom web applications, admin dashboards, and database/API architecture by iDevX.",
};

const MODULES = [
  {
    icon: Globe,
    title: "Business Websites",
    description:
      "High-contrast, SEO-ready brand and institutional websites crafted to communicate credibility and convert visitors.",
  },
  {
    icon: ShoppingBag,
    title: "E-commerce Development",
    description:
      "Structured product catalogs, responsive cart flows, and payment gateway integrations such as UPI QR ordering.",
  },
  {
    icon: Layers,
    title: "Custom Web Applications",
    description:
      "Interactive, state-driven React and Next.js applications tailored to specific operational or campus workflows.",
  },
  {
    icon: LayoutDashboard,
    title: "Admin Dashboards",
    description:
      "Role-aware control panels for live order telemetry, ballot oversight, content publishing, and operational queues.",
  },
  {
    icon: Database,
    title: "API & Database Development",
    description:
      "Normalized relational schemas, row-level security policies, authentication flows (Email OTP), and reliable APIs.",
  },
];

const STACK = [
  "Next.js (App Router)",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Supabase & PostgreSQL",
  "Email OTP Auth",
  "UPI QR Gateway",
  "Vercel",
];

export default function FullStackServicePage() {
  const relatedProjects = PROJECTS.filter((p) => p.category === "Full-Stack");

  return (
    <div className="pt-28 pb-24 sm:pt-36 sm:pb-32 bg-[#F8FAFC]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Link
          href="/services"
          className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-[#0F172A] transition-colors mb-8"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Services</span>
        </Link>

        {/* Hero Introduction */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end pb-14 border-b border-slate-200">
          <div className="lg:col-span-8 space-y-5">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#FF6200] font-semibold">
              Service 01 · Full-Stack Development
            </p>
            <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-tight leading-[1.06] text-[#0F172A]">
              Production Web Platforms{" "}
              <span className="text-idevx-gradient">Built End-to-End.</span>
            </h1>
            <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
              We design and engineer complete web systems—from responsive
              frontends and admin dashboards to relational databases,
              authentication, and live payment telemetry.
            </p>
          </div>
          <div className="lg:col-span-4 flex lg:justify-end">
            <MagneticButton
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-idevx-gradient px-7 py-3.5 text-sm font-semibold text-white shadow-md"
            >
              <span>Discuss a Web Build</span>
              <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>
          </div>
        </div>

        {/* 5 Capability Modules */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {MODULES.map((mod) => {
            const Icon = mod.icon;
            return (
              <div
                key={mod.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 space-y-3 shadow-2xs"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-orange-200 bg-orange-50 text-[#FF6200]">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="font-display text-xl font-bold text-[#0F172A]">
                  {mod.title}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {mod.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Technologies & Architecture */}
        <div className="mt-14 rounded-3xl border border-slate-200 bg-white p-7 sm:p-10 shadow-2xs grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-3">
            <p className="font-mono text-xs uppercase tracking-widest text-[#FF6200] font-semibold">
              Technologies &amp; Architecture
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A]">
              Clean Separation From UI to Database
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Our full-stack architecture pairs TypeScript-strict Next.js and
              React clients with managed PostgreSQL (Supabase), row-level
              security, and edge-ready deployments on Vercel.
            </p>
          </div>
          <div className="lg:col-span-6 flex flex-wrap gap-2.5">
            {STACK.map((item) => (
              <span
                key={item}
                className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 font-mono text-xs text-slate-700"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Relevant Projects */}
        <div className="mt-16 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A]">
              Relevant Full-Stack Projects
            </h2>
            <Link
              href="/projects"
              className="text-sm font-medium text-[#FF6200] hover:underline"
            >
              View All Projects
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {relatedProjects.map((project) => (
              <Link
                key={project.id}
                href={`/projects/${project.id}`}
                className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs hover:border-[#FF6200]/50 transition-colors flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-xs font-semibold text-[#FF6200]">
                    /{project.number} · {project.status}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-bold text-[#0F172A] group-hover:text-[#FF6200] transition-colors">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">
                    {project.tagline}
                  </p>
                </div>
                <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F172A]">
                  <span>Inspect Project</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
