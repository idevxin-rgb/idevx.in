import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  ExternalLink,
  Code2,
  Layers,
  AlertCircle,
  CheckCircle2,
  Cpu,
  ImageIcon,
} from "lucide-react";
import { PROJECTS, type ProjectStatus } from "@/data/projects";
import { MagneticButton } from "@/components/MagneticButton";

const SLUG_ALIASES: Record<string, string> = {
  printexpress: "printxpress",
};

function findProject(slug: string) {
  const normalized = SLUG_ALIASES[slug] ?? slug;
  return PROJECTS.find((p) => p.id === normalized);
}

const STATUS_BADGE_STYLES: Record<ProjectStatus, string> = {
  Deployed: "border-emerald-200 bg-emerald-50 text-emerald-700",
  "In Development": "border-orange-200 bg-orange-50 text-[#FF6200]",
  Concept: "border-purple-200 bg-purple-50 text-[#6D00FF]",
};

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = findProject(slug);
  if (!project) {
    return { title: "Project Not Found" };
  }
  return {
    title: project.title,
    description: `${project.title} — ${project.tagline}. ${project.overview}`,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = findProject(slug);

  if (!project) {
    notFound();
  }

  const related = PROJECTS.filter(
    (p) => p.id !== project.id && p.category === project.category
  ).slice(0, 2);

  return (
    <div className="pt-28 pb-24 sm:pt-36 sm:pb-32 bg-[#F8FAFC]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Top Navigation Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-200">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-[#0F172A] shadow-2xs hover:border-[#FF6200]/60 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to All Projects</span>
          </Link>

          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 font-mono text-xs font-medium ${
              STATUS_BADGE_STYLES[project.status]
            }`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-current" />
            {project.status} · {project.statusDetail}
          </span>
        </div>

        {/* Project Hero */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 space-y-3">
            <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-slate-500">
              <span className="text-[#FF6200] font-bold">/{project.number}</span>
              <span>•</span>
              <span>{project.category}</span>
            </div>
            <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-tight text-[#0F172A]">
              {project.title}
            </h1>
            <p className="text-lg sm:text-xl text-slate-600">
              {project.tagline}
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-idevx-gradient px-5 py-2.5 text-sm font-semibold text-white"
              >
                <span>Live Demo</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-[#0F172A] hover:border-slate-300"
              >
                <Code2 className="h-4 w-4" />
                <span>GitHub</span>
              </a>
            )}
            {!project.liveUrl && !project.githubUrl && (
              <div className="rounded-xl border border-dashed border-slate-300 bg-white px-4 py-2.5 text-xs text-slate-600">
                Public demo / repo links not supplied in{" "}
                <code className="text-[#0F172A] font-semibold">
                  src/data/projects.ts
                </code>
              </div>
            )}
          </div>
        </div>

        {/* Large Screenshot / Placeholder Frame */}
        <div className="mt-10 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xs">
          {project.screenshotSrc ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={project.screenshotSrc}
              alt={`${project.title} screenshot`}
              className="w-full h-auto max-h-[540px] object-cover"
            />
          ) : (
            <div className="relative flex min-h-[260px] sm:min-h-[380px] flex-col items-center justify-center p-8 text-center editorial-grid">
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-20"
                style={{
                  background: `radial-gradient(circle at 25% 25%, ${project.accentPrimary}, transparent 55%), radial-gradient(circle at 75% 75%, ${project.accentSecondary}, transparent 55%)`,
                }}
              />
              <div className="relative z-10 max-w-lg space-y-4">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-slate-200 bg-white shadow-sm">
                  <ImageIcon className="h-6 w-6 text-[#FF6200]" />
                </div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-slate-700 font-semibold">
                  {project.screenshotPlaceholderLabel}
                </p>
                <p className="text-sm text-slate-500">
                  Add a verified screenshot path to{" "}
                  <code className="text-[#0F172A] font-semibold">
                    screenshotSrc
                  </code>{" "}
                  in{" "}
                  <code className="text-[#0F172A] font-semibold">
                    src/data/projects.ts
                  </code>
                  .
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Overview, Problem, Solution */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs">
            <div className="flex items-center gap-2.5 text-sm font-semibold text-[#0F172A] mb-3">
              <Layers className="h-4 w-4 text-[#FF6200]" />
              <span>Overview</span>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              {project.overview}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs">
            <div className="flex items-center gap-2.5 text-sm font-semibold text-[#0F172A] mb-3">
              <AlertCircle className="h-4 w-4 text-[#FF1A75]" />
              <span>Problem Statement</span>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              {project.problem}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs">
            <div className="flex items-center gap-2.5 text-sm font-semibold text-[#0F172A] mb-3">
              <CheckCircle2 className="h-4 w-4 text-[#6D00FF]" />
              <span>Solution</span>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              {project.solution}
            </p>
          </div>
        </div>

        {/* Architecture & Features */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-4 shadow-2xs">
            <div className="flex items-center gap-2.5 text-sm font-semibold text-[#0F172A]">
              <Cpu className="h-4 w-4 text-[#FF6200]" />
              <span>Architecture &amp; Workflow</span>
            </div>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {project.architecture}
            </p>

            <div className="pt-4 border-t border-slate-100">
              <p className="font-mono text-xs uppercase tracking-wider text-slate-400 mb-3">
                Technology Stack
              </p>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 font-mono text-xs text-slate-700"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-2xs">
            <p className="font-mono text-xs uppercase tracking-wider text-slate-400 mb-4">
              Main Features
            </p>
            <ul className="space-y-3">
              {project.features.map((feat) => (
                <li
                  key={feat}
                  className="flex items-start gap-3 text-sm text-slate-700"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-idevx-gradient" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Related Projects */}
        {related.length > 0 && (
          <div className="mt-16 pt-12 border-t border-slate-200 space-y-6">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A]">
              Related {project.category} Projects
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {related.map((item) => (
                <Link
                  key={item.id}
                  href={`/projects/${item.id}`}
                  className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs hover:border-[#FF6200]/50 transition-colors flex items-center justify-between gap-4"
                >
                  <div>
                    <span className="font-mono text-xs font-semibold text-[#FF6200]">
                      /{item.number} · {item.status}
                    </span>
                    <h3 className="mt-1 font-display text-xl font-bold text-[#0F172A] group-hover:text-[#FF6200] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-600">{item.tagline}</p>
                  </div>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-slate-400 group-hover:text-[#FF6200]" />
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Start a Similar Project CTA */}
        <div className="mt-14 rounded-3xl border border-slate-200 bg-white p-8 sm:p-10 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A]">
              Start a Similar Project
            </h2>
            <p className="mt-1 text-sm sm:text-base text-slate-600">
              Interested in building a comparable architecture with iDevX?
            </p>
          </div>
          <MagneticButton
            href="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-idevx-gradient px-7 py-3.5 text-sm font-semibold text-white shadow-md"
          >
            <span>Start a Project</span>
            <ArrowUpRight className="h-4 w-4" />
          </MagneticButton>
        </div>
      </div>
    </div>
  );
}
