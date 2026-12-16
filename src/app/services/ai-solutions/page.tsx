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
      "Connecting existing web architectures with Amazon Bedrock, Python ML services, and real-time Socket.io transport.",
  },
];

const AI_STACK = [
  "Amazon Bedrock",
  "Python",
  "Machine Learning",
  "Socket.io",
  "3D Visualization",
  "Multilingual Interaction",
  "Next.js & React",
];

export default function AiSolutionsServicePage() {
  const aiProjects = PROJECTS.filter((p) => p.category === "AI & Innovation");
  const aiHouse = PROJECTS.find((p) => p.id === "ai-house-design");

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
        <div className="max-w-3xl space-y-5 pb-14 border-b border-white/10">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#FF5A00]">
            Service 03 · AI &amp; Digital Solutions
          </p>
          <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-tight leading-[1.06] text-white">
            Applied Intelligence &amp;{" "}
            <span className="text-idevx-gradient">Custom Digital Products.</span>
          </h1>
          <p className="text-base sm:text-lg text-[#A1A8B8] leading-relaxed">
            We turn machine learning models and foundation APIs into usable,
            responsive web products—from real-time hackathon engines to 3D
            architectural planning tools.
          </p>
        </div>

        {/* 3 AI Pillars */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
          {AI_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="rounded-2xl border border-white/10 bg-[#101522] p-7 space-y-3"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-[#080808] text-[#FF5A00]">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="font-display text-xl font-bold text-white">
                  {pillar.title}
                </h2>
                <p className="text-sm text-[#A1A8B8] leading-relaxed">
                  {pillar.detail}
                </p>
              </div>
            );
          })}
        </div>

        {/* AI House Design Spotlight */}
        {aiHouse && (
          <div className="mt-14 rounded-3xl border border-[#FF5A00]/30 bg-[#101522] p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="font-mono text-xs uppercase tracking-widest text-[#FF5A00]">
                Featured AI Platform · {aiHouse.status}
              </span>
              <h2 className="font-display text-3xl font-bold text-white">
                {aiHouse.title}
              </h2>
              <p className="text-sm sm:text-base text-[#A1A8B8] leading-relaxed">
                {aiHouse.overview}
              </p>
              <Link
                href={`/projects/${aiHouse.id}`}
                className="inline-flex items-center gap-2 rounded-full bg-idevx-gradient px-6 py-3 text-sm font-semibold text-white"
              >
                <span>Inspect AI House Design</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="lg:col-span-5 rounded-2xl border border-white/10 bg-[#080808] p-6 space-y-3">
              <p className="font-mono text-xs uppercase tracking-wider text-[#6E7689]">
                Platform Capabilities
              </p>
              <ul className="space-y-2.5">
                {aiHouse.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2.5 text-sm text-[#A1A8B8]"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#FF5A00]" />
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
            <h2 className="font-display text-2xl font-bold text-white">
              Applied AI Projects
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {aiProjects.map((project) => (
                <Link
                  key={project.id}
                  href={`/projects/${project.id}`}
                  className="group rounded-2xl border border-white/10 bg-[#101522] p-6 hover:border-[#FF5A00]/50 transition-colors"
                >
                  <span className="font-mono text-xs text-[#FF5A00]">
                    /{project.number} · {project.status}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-bold text-white group-hover:text-[#FF5A00] transition-colors">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#A1A8B8]">
                    {project.tagline}
                  </p>
                </Link>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 rounded-2xl border border-white/10 bg-[#101522] p-6 space-y-4">
            <h2 className="font-display text-xl font-bold text-white">
              AI Technology Stack
            </h2>
            <div className="flex flex-wrap gap-2">
              {AI_STACK.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-white/10 bg-[#080808] px-3 py-1.5 font-mono text-xs text-white/90"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 text-center space-y-5">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
            Ready to integrate AI into your product?
          </h2>
          <MagneticButton
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-idevx-gradient px-7 py-3.5 text-sm font-semibold text-white"
          >
            <span>Start an AI Project</span>
            <ArrowUpRight className="h-4 w-4" />
          </MagneticButton>
        </div>
      </div>
    </div>
  );
}
