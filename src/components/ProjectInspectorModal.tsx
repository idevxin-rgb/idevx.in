"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  X,
  ExternalLink,
  Code2,
  Layers,
  AlertCircle,
  CheckCircle2,
  Cpu,
  ImageIcon,
} from "lucide-react";
import type { ProjectItem, ProjectStatus } from "@/data/projects";

interface ProjectInspectorModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

const STATUS_BADGE_STYLES: Record<ProjectStatus, string> = {
  Deployed: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
  "In Development": "border-[#FF5A00]/35 bg-[#FF5A00]/10 text-[#FF8C4D]",
  Concept: "border-[#7500FF]/40 bg-[#7500FF]/15 text-[#C084FC]",
};

export function ProjectInspectorModal({
  project,
  onClose,
}: ProjectInspectorModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="inspector-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[100] bg-[#080808]/95 backdrop-blur-md overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto max-w-6xl px-5 sm:px-8 py-8 sm:py-12"
          >
            {/* Sticky Top Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#101522] px-4 py-2 text-sm font-medium text-white hover:border-[#FF5A00]/60 transition-colors"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back to Projects</span>
              </button>

              <div className="flex items-center gap-3">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-xs ${
                    STATUS_BADGE_STYLES[project.status]
                  }`}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-current" />
                  {project.status}
                </span>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close project inspector"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#101522] text-white hover:border-[#FF5A00]/60 transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Project Header */}
            <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-8 space-y-3">
                <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-[#A1A8B8]">
                  <span className="text-[#FF5A00]">/{project.number}</span>
                  <span>•</span>
                  <span>{project.category}</span>
                  <span>•</span>
                  <span>{project.statusDetail}</span>
                </div>
                <h2
                  id="inspector-title"
                  className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white"
                >
                  {project.title}
                </h2>
                <p className="text-lg text-[#A1A8B8]">{project.tagline}</p>
              </div>

              {/* Conditional Links (only rendered when supplied) */}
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
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#101522] px-5 py-2.5 text-sm font-semibold text-white hover:border-white/30"
                  >
                    <Code2 className="h-4 w-4" />
                    <span>GitHub</span>
                  </a>
                )}
                {!project.liveUrl && !project.githubUrl && (
                  <div className="rounded-xl border border-dashed border-white/15 bg-[#101522]/60 px-4 py-2.5 text-xs text-[#A1A8B8]">
                    Repository &amp; live demo URLs not yet attached — editable
                    in <code className="text-white">src/data/projects.ts</code>
                  </div>
                )}
              </div>
            </div>

            {/* Large Screenshot / Editable Visual Frame */}
            <div className="mt-10 overflow-hidden rounded-3xl border border-white/10 bg-[#101522]">
              {project.screenshotSrc ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={project.screenshotSrc}
                  alt={`${project.title} screenshot`}
                  className="w-full h-auto max-h-[520px] object-cover"
                />
              ) : (
                <div className="relative flex min-h-[280px] sm:min-h-[380px] flex-col items-center justify-center p-8 text-center editorial-grid">
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 opacity-25"
                    style={{
                      background: `radial-gradient(circle at 25% 25%, ${project.accentPrimary}, transparent 55%), radial-gradient(circle at 75% 75%, ${project.accentSecondary}, transparent 55%)`,
                    }}
                  />
                  <div className="relative z-10 max-w-lg space-y-4">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-[#080808]/90 text-white">
                      <ImageIcon className="h-6 w-6 text-[#FF5A00]" />
                    </div>
                    <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#A1A8B8]">
                      {project.screenshotPlaceholderLabel}
                    </p>
                    <p className="text-sm text-[#6E7689]">
                      Add a verified screenshot path to{" "}
                      <code className="text-white/80">screenshotSrc</code> in{" "}
                      <code className="text-white/80">src/data/projects.ts</code>{" "}
                      to display live product captures here.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Overview, Problem, Solution Grid */}
            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="rounded-2xl border border-white/8 bg-[#101522] p-6">
                <div className="flex items-center gap-2.5 text-sm font-semibold text-white mb-3">
                  <Layers className="h-4 w-4 text-[#FF5A00]" />
                  <span>Overview</span>
                </div>
                <p className="text-sm text-[#A1A8B8] leading-relaxed">
                  {project.overview}
                </p>
              </div>

              <div className="rounded-2xl border border-white/8 bg-[#101522] p-6">
                <div className="flex items-center gap-2.5 text-sm font-semibold text-white mb-3">
                  <AlertCircle className="h-4 w-4 text-[#FF2E7E]" />
                  <span>Problem</span>
                </div>
                <p className="text-sm text-[#A1A8B8] leading-relaxed">
                  {project.problem}
                </p>
              </div>

              <div className="rounded-2xl border border-white/8 bg-[#101522] p-6">
                <div className="flex items-center gap-2.5 text-sm font-semibold text-white mb-3">
                  <CheckCircle2 className="h-4 w-4 text-[#7500FF]" />
                  <span>Solution</span>
                </div>
                <p className="text-sm text-[#A1A8B8] leading-relaxed">
                  {project.solution}
                </p>
              </div>
            </div>

            {/* Architecture & Features */}
            <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-7 rounded-2xl border border-white/8 bg-[#101522] p-6 sm:p-7 space-y-4">
                <div className="flex items-center gap-2.5 text-sm font-semibold text-white">
                  <Cpu className="h-4 w-4 text-[#FF5A00]" />
                  <span>Architecture &amp; Workflow</span>
                </div>
                <p className="text-sm sm:text-base text-[#A1A8B8] leading-relaxed">
                  {project.architecture}
                </p>

                <div className="pt-4 border-t border-white/8">
                  <p className="font-mono text-xs uppercase tracking-wider text-[#6E7689] mb-3">
                    Technology Stack
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-white/10 bg-[#080808] px-3.5 py-1.5 font-mono text-xs text-white/90"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 rounded-2xl border border-white/8 bg-[#101522] p-6 sm:p-7">
                <p className="font-mono text-xs uppercase tracking-wider text-[#6E7689] mb-4">
                  Key Features
                </p>
                <ul className="space-y-3">
                  {project.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-3 text-sm text-[#A1A8B8]"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-idevx-gradient" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
