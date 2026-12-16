import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Bot, Workflow, Cpu } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { MagneticButton } from "@/components/MagneticButton";

export const metadata: Metadata = {
  title: "AI & Digital Solutions",
  description:
    "AI-powered web applications, intelligent automation, AI integration, AI House Design, and applied AI systems by iDevX.",
};

const AI_PILLARS = [
  {
    icon: Bot,
    title: "AI-Powered Applications",
    detail:
      "Interactive web platforms augmented with foundation models, spatial planning, and multilingual user experiences.",
  },
  {
    icon: Workflow,
    title: "Intelligent Automation",
    detail:
      "Real-time inference pipelines and automated alerting streams that reduce manual operational overhead.",
  },
  {
    icon: Cpu,
    title: "AI Integration",
    detail:
      "Connecting existing web architectures with Python ML services, 3D visualization, and modern APIs.",
  },
];

const AI_STACK = [
  "Python",
  "Machine Learning",
  "3D Visualization",
  "Multilingual Interaction",
  "Next.js & React",
];

export default function AiSolutionsServicePage() {
  const aiProjects = PROJECTS.filter((p) => p.category === "AI & Innovation");
  const aiHouse = PROJECTS.find((p) => p.id === "ai-house-design");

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

        {/* Hero */}
        <div className="max-w-3xl space-y-5 pb-14 border-b border-slate-200">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#FF6200] font-semibold">
            Service 02 · AI &amp; Digital Solutions
          </p>
          <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-tight leading-[1.06] text-[#0F172A]">
            Applied Intelligence &amp;{" "}
            <span className="text-idevx-gradient">
              Custom Digital Products.
            </span>
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            We turn machine learning models and intelligent APIs into usable,
            responsive web products—from 3D architectural planning tools to
            guided digital assistants.
          </p>
        </div>

        {/* 3 AI Pillars */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
          {AI_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="rounded-2xl border border-slate-200 bg-white p-7 space-y-3 shadow-2xs"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-purple-200 bg-purple-50 text-[#6D00FF]">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="font-display text-xl font-bold text-[#0F172A]">
                  {pillar.title}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {pillar.detail}
                </p>
              </div>
            );
          })}
        </div>

        {/* AI House Design Spotlight */}
        {aiHouse && (
          <div className="mt-14 rounded-3xl border border-orange-200 bg-gradient-to-br from-orange-50/70 via-white to-purple-50/70 p-8 sm:p-10 shadow-xs grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="font-mono text-xs uppercase tracking-widest text-[#FF6200] font-semibold">
                Featured AI Platform · {aiHouse.status}
              </span>
              <h2 className="font-display text-3xl font-bold text-[#0F172A]">
                {aiHouse.title}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {aiHouse.overview}
              </p>
              <Link
                href={`/projects/${aiHouse.id}`}
                className="inline-flex items-center gap-2 rounded-full bg-idevx-gradient px-6 py-3 text-sm font-semibold text-white shadow-md"
              >
                <span>Inspect AI House Design</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-6 space-y-3">
              <p className="font-mono text-xs uppercase tracking-wider text-slate-400">
                Platform Capabilities
              </p>
              <ul className="space-y-2.5">
                {aiHouse.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2.5 text-sm text-slate-700"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#FF6200]" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Applied AI Projects + Stack */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 space-y-5">
            <h2 className="font-display text-2xl font-bold text-[#0F172A]">
              Applied AI Projects
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {aiProjects.map((project) => (
                <Link
                  key={project.id}
                  href={`/projects/${project.id}`}
                  className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs hover:border-[#FF6200]/50 transition-colors"
                >
                  <span className="font-mono text-xs font-semibold text-[#FF6200]">
                    /{project.number} · {project.status}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-bold text-[#0F172A] group-hover:text-[#FF6200] transition-colors">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">
                    {project.tagline}
                  </p>
                </Link>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 rounded-2xl border border-slate-200 bg-white p-6 space-y-4 shadow-2xs">
            <h2 className="font-display text-xl font-bold text-[#0F172A]">
              AI Technology Stack
            </h2>
            <div className="flex flex-wrap gap-2">
              {AI_STACK.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 font-mono text-xs text-slate-700"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 text-center space-y-5">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A]">
            Ready to integrate AI into your product?
          </h2>
          <MagneticButton
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-idevx-gradient px-7 py-3.5 text-sm font-semibold text-white shadow-md"
          >
            <span>Start an AI Project</span>
            <ArrowUpRight className="h-4 w-4" />
          </MagneticButton>
        </div>
      </div>
    </div>
  );
}
