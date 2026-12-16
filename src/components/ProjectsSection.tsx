"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Layers } from "lucide-react";
import {
  PROJECTS,
  PROJECT_CATEGORIES,
  type ProjectCategory,
  type ProjectStatus,
} from "@/data/projects";

const STATUS_DOT: Record<ProjectStatus, string> = {
  Deployed: "text-emerald-700 border-emerald-200 bg-emerald-50",
  "In Development": "text-[#FF6200] border-orange-200 bg-orange-50",
  Concept: "text-[#6D00FF] border-purple-200 bg-purple-50",
};

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] =
    useState<ProjectCategory>("All Projects");

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All Projects") return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <section className="pt-28 pb-24 sm:pt-36 sm:pb-32 bg-[#F8FAFC]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Editorial Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#FF6200] font-semibold">
              Selected Projects
            </p>
            <h1 className="mt-3 font-display text-4xl sm:text-6xl font-bold tracking-tight text-[#0F172A]">
              Engineered Systems &amp;{" "}
              <span className="text-idevx-gradient">Digital Products.</span>
            </h1>
            <p className="mt-4 text-base text-slate-600">
              Filter by discipline and open any build to inspect its full
              architecture, problem statement, solution, and technology stack.
            </p>
          </div>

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
                      ? "bg-idevx-gradient text-white shadow-[0_6px_18px_rgba(255,98,0,0.25)]"
                      : "border border-slate-200 bg-white text-slate-600 hover:text-[#0F172A] hover:border-slate-300"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Numbered Bright Editorial Project Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                layout
                key={project.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35 }}
                className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs transition-all hover:shadow-md hover:border-orange-200"
              >
                <div>
                  {/* Visual Preview / Screenshot Frame */}
                  <div className="relative mb-6 h-44 overflow-hidden rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-5 flex flex-col justify-between editorial-grid">
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 opacity-20 transition-opacity duration-500 group-hover:opacity-30"
                      style={{
                        background: `radial-gradient(circle at 20% 20%, ${project.accentPrimary}, transparent 60%), radial-gradient(circle at 85% 80%, ${project.accentSecondary}, transparent 55%)`,
                      }}
                    />

                    <div className="relative z-10 flex items-center justify-between gap-2">
                      <span className="font-mono text-sm font-bold text-[#0F172A]">
                        {project.number}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${
                          STATUS_DOT[project.status]
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            project.status === "Deployed"
                              ? "bg-emerald-500"
                              : project.status === "In Development"
                                ? "bg-[#FF6200]"
                                : "bg-[#6D00FF]"
                          }`}
                        />
                        {project.status}
                      </span>
                    </div>

                    <div className="relative z-10 flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-slate-700 font-medium">
                        <Layers className="h-3.5 w-3.5 text-[#FF6200]" />
                        {project.category}
                      </span>
                      <span className="font-mono text-[11px] text-slate-500">
                        {project.statusDetail}
                      </span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="space-y-2.5">
                    <h2 className="font-display text-2xl font-bold text-[#0F172A] group-hover:text-[#FF6200] transition-colors">
                      {project.title}
                    </h2>
                    <p className="text-sm font-medium text-slate-700">
                      {project.tagline}
                    </p>
                    <p className="text-sm text-slate-600 leading-relaxed line-clamp-2">
                      {project.overview}
                    </p>
                  </div>

                  {/* Tech Stack Pills */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-[11px] text-slate-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card Footer Action -> Dynamic Route */}
                <div className="mt-7 pt-5 border-t border-slate-100 flex items-center justify-between gap-3">
                  <span className="font-mono text-xs text-slate-500">
                    {project.features.length} Core Capabilities
                  </span>
                  <Link
                    href={`/projects/${project.id}`}
                    className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-xs sm:text-sm font-semibold text-[#0F172A] group-hover:border-transparent group-hover:text-white group-hover:bg-idevx-gradient transition-all"
                  >
                    <span>Inspect Project</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
