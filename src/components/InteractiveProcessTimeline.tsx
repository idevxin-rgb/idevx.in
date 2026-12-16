"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Compass,
  PenTool,
  Code2,
  Rocket,
} from "lucide-react";

const STAGES = [
  {
    step: "01",
    title: "Discover",
    icon: Search,
    summary: "Understand the client's business and requirements.",
    explanation:
      "We map your operational goals, user roles, technical constraints, and product scope before writing a single line of code.",
    deliverables: [
      "Stakeholder & user workflow audit",
      "Technical requirements & risk brief",
      "Success criteria & scope alignment",
    ],
    accent: "#FF6200",
  },
  {
    step: "02",
    title: "Strategize",
    icon: Compass,
    summary: "Plan architecture, technology and experience.",
    explanation:
      "We select the right stack—Next.js, Supabase, FastAPI, or AI integrations—and define data models, authentication, and milestones.",
    deliverables: [
      "System & database architecture",
      "Technology stack & API blueprint",
      "Delivery roadmap & sprint plan",
    ],
    accent: "#FF1A75",
  },
  {
    step: "03",
    title: "Design",
    icon: PenTool,
    summary: "Create a polished, intuitive interface.",
    explanation:
      "We craft high-contrast editorial layouts, responsive grids, component systems, and purposeful motion that elevate usability.",
    deliverables: [
      "Visual design system & tokens",
      "Responsive desktop & mobile layouts",
      "Interactive navigation & UI states",
    ],
    accent: "#6D00FF",
  },
  {
    step: "04",
    title: "Develop",
    icon: Code2,
    summary: "Build secure, responsive and scalable applications.",
    explanation:
      "We engineer clean, modular TypeScript frontends, hardened APIs, database policies, and real-time telemetry with strict code quality.",
    deliverables: [
      "Full-stack frontend & backend code",
      "Authentication, validation & quality checks",
      "Performance & accessibility optimization",
    ],
    accent: "#FF6200",
  },
  {
    step: "05",
    title: "Deploy",
    icon: Rocket,
    summary: "Test, launch and deliver the final product.",
    explanation:
      "We verify production builds, test responsive breakpoints, configure hosting, and hand over clean documentation and source control.",
    deliverables: [
      "Production build & QA verification",
      "Cloud deployment & domain setup",
      "Repository handover & launch support",
    ],
    accent: "#6D00FF",
  },
];

export function InteractiveProcessTimeline() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = STAGES[activeIndex];
  const ActiveIcon = current.icon;

  return (
    <div className="space-y-12">
      {/* Interactive Stage Selector */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        {STAGES.map((stage, idx) => {
          const active = idx === activeIndex;
          return (
            <button
              key={stage.step}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`group rounded-2xl border p-4 text-left transition-all ${
                active
                  ? "border-[#FF6200]/60 bg-white shadow-[0_8px_24px_rgba(255,98,0,0.12)]"
                  : "border-slate-200 bg-white/70 hover:border-slate-300"
              }`}
            >
              <span
                className={`font-mono text-lg font-bold ${
                  active ? "text-idevx-gradient" : "text-slate-400"
                }`}
              >
                {stage.step}
              </span>
              <p className="mt-1 font-display text-base font-bold text-[#0F172A]">
                {stage.title}
              </p>
            </button>
          );
        })}
      </div>

      {/* Active Stage Showcase */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current.step}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.25 }}
          className="rounded-3xl border border-slate-200 bg-white p-8 sm:p-12 shadow-xs grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
        >
          <div className="lg:col-span-7 space-y-5">
            <div className="flex items-center gap-3">
              <span className="font-mono text-sm font-bold text-[#FF6200]">
                STAGE {current.step}
              </span>
              <span className="text-slate-300">•</span>
              <span className="font-mono text-xs uppercase tracking-widest text-slate-500">
                {current.summary}
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#0F172A]">
              {current.title}
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              {current.explanation}
            </p>
            <ul className="space-y-2.5 pt-2">
              {current.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 text-sm text-slate-800"
                >
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ background: current.accent }}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Workflow Visual Illustration */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-[#F8FAFC] p-8 flex flex-col items-center justify-center min-h-[240px] editorial-grid">
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-20"
                style={{
                  background: `radial-gradient(circle at 50% 50%, ${current.accent}, transparent 65%)`,
                }}
              />
              <div className="relative z-10 flex h-20 w-20 items-center justify-center rounded-2xl border border-slate-200 bg-white text-[#FF6200] shadow-md">
                <ActiveIcon className="h-9 w-9" />
              </div>
              <p className="relative z-10 mt-5 font-mono text-xs uppercase tracking-[0.2em] text-slate-600 font-semibold">
                {current.step} — {current.title}
              </p>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
