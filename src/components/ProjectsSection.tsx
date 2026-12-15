"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Layers } from "lucide-react";
import {
  PROJECTS,
  PROJECT_CATEGORIES,
  type ProjectCategory,
  type ProjectItem,
  type ProjectStatus,
} from "@/data/projects";
import { ProjectInspectorModal } from "./ProjectInspectorModal";

const STATUS_DOT: Record<ProjectStatus, string> = {
  Deployed: "bg-emerald-400 text-emerald-300 border-emerald-500/30 bg-emerald-500/10",
  "In Development":
    "bg-[#FF5A00] text-[#FF8C4D] border-[#FF5A00]/35 bg-[#FF5A00]/10",
  Concept: "bg-[#7500FF] text-[#C084FC] border-[#7500FF]/40 bg-[#7500FF]/15",
};

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] =
    useState<ProjectCategory>("All Projects");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All Projects") return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <section
      id="projects"
      className="relative py-24 sm:py-32 border-t border-white/8 bg-[#080808]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Editorial Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl"
          >
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#FF5A00]">
              Selected Projects
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
              Engineered Systems &amp;{" "}
              <span className="text-idevx-gradient">Digital Products.</span>
            </h2>
            <p className="mt-4 text-base text-[#A1A8B8]">
              Filter by discipline and inspect any build to explore its
              architecture, problem-solving approach, and technology stack.
            </p>
          </motion.div>

          {/* Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-all ${
                    active
                      ? "bg-idevx-gradient text-white shadow-[0_0_20px_rgba(255,90,0,0.28)]"
                      : "border border-white/10 bg-[#101522] text-[#A1A8B8] hover:text-white hover:border-white/25"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Numbered Dark Editorial Project Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                layout
                key={project.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35 }}
                className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-[#101522] p-6 sm:p-8 transition-colors hover:border-white/22"
              >
                {/* Visual Preview Strip / Editable Placeholder */}
                <div>
                  <div className="relative mb-6 h-44 overflow-hidden rounded-2xl border border-white/8 bg-[#080808] p-5 flex flex-col justify-between editorial-grid">
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 opacity-20 transition-opacity duration-500 group-hover:opacity-35"
                      style={{
                        background: `radial-gradient(circle at 20% 20%, ${project.accentPrimary}, transparent 60%), radial-gradient(circle at 85% 80%, ${project.accentSecondary}, transparent 55%)`,
                      }}
                    />

                    <div className="relative z-10 flex items-center justify-between gap-2">
                      <span className="font-mono text-sm font-semibold text-white/90">
                        {project.number}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] ${
                          STATUS_DOT[project.status]
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            project.status === "Deployed"
                              ? "bg-emerald-400"
                              : project.status === "In Development"
                                ? "bg-[#FF5A00]"
                                : "bg-[#7500FF]"
                          }`}
                        />
                        {project.status}
                      </span>
                    </div>

                    <div className="relative z-10 flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#A1A8B8]">
                        <Layers className="h-3.5 w-3.5 text-[#FF5A00]" />
                        {project.category}
                      </span>
                      <span className="font-mono text-[11px] text-[#6E7689]">
                        {project.statusDetail}
                      </span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="space-y-2.5">
                    <h3 className="font-display text-2xl font-bold text-white group-hover:text-[#FF5A00] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm font-medium text-white/80">
                      {project.tagline}
                    </p>
                    <p className="text-sm text-[#A1A8B8] leading-relaxed line-clamp-2">
                      {project.overview}
                    </p>
                  </div>

                  {/* Tech Stack Pills */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-white/8 bg-[#080808]/90 px-3 py-1 font-mono text-[11px] text-[#A1A8B8]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card Footer Action */}
                <div className="mt-7 pt-5 border-t border-white/8 flex items-center justify-between">
                  <span className="font-mono text-xs text-[#6E7689]">
                    {project.features.length} Core Capabilities
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#080808] px-4 py-2 text-xs sm:text-sm font-semibold text-white group-hover:border-[#FF5A00]/60 group-hover:bg-idevx-gradient transition-all"
                  >
                    <span>Inspect</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Full-Screen Project Inspector */}
      <ProjectInspectorModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
