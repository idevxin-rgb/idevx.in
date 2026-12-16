"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { SERVICE_CATEGORIES } from "@/data/services";
import { PROJECTS } from "@/data/projects";
import { MagneticButton } from "./MagneticButton";

const SERVICE_ROUTES: Record<string, string> = {
  "full-stack": "/services/full-stack-development",
  cybersecurity: "/services/cybersecurity",
  "ai-digital": "/services/ai-solutions",
};

const SERVICE_ICONS = {
  "full-stack": Code2,
  cybersecurity: ShieldCheck,
  "ai-digital": Sparkles,
} as const;

export function HomePreviews() {
  const featuredProjects = [
    PROJECTS[0], // ACET eVote
    PROJECTS[1], // PrintXpress
    PROJECTS[7], // L2-Unmasker
    PROJECTS[5], // AI House Design
  ].filter(Boolean);

  return (
    <>
      {/* Services Preview */}
      <section className="py-20 sm:py-28 border-t border-white/8 bg-[#080808]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#FF5A00]">
                Capabilities
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
                Engineering Across{" "}
                <span className="text-idevx-gradient">Three Pillars.</span>
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#FF5A00] transition-colors"
            >
              <span>Explore All Services</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {SERVICE_CATEGORIES.map((service, idx) => {
              const Icon =
                SERVICE_ICONS[service.id as keyof typeof SERVICE_ICONS] ??
                Code2;
              const href = SERVICE_ROUTES[service.id] ?? "/services";

              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-[#101522] p-7 hover:border-white/25 transition-all"
                >
                  <div
                    aria-hidden="true"
                    className="absolute top-0 inset-x-0 h-[3px]"
                    style={{
                      background: `linear-gradient(90deg, ${service.accentFrom}, ${service.accentTo})`,
                    }}
                  />
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span className="font-mono text-xs tracking-[0.2em] text-[#6E7689]">
                        /{service.index}
                      </span>
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#080808] text-white">
                        <Icon className="h-5 w-5" />
                      </div>
                    </div>
                    <h3 className="font-display text-xl font-bold text-white">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#A1A8B8] leading-relaxed">
                      {service.summary}
                    </p>
                  </div>

                  <div className="mt-7 pt-5 border-t border-white/8">
                    <Link
                      href={href}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-white group-hover:text-[#FF5A00] transition-colors"
                    >
                      <span>Learn More</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Selected Project Previews */}
      <section className="py-20 sm:py-28 border-t border-white/8 bg-[#080808]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#FF5A00]">
                Selected Work
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
                Featured{" "}
                <span className="text-idevx-gradient">Digital Products.</span>
              </h2>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#FF5A00] transition-colors"
            >
              <span>View All 10 Projects</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featuredProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="group relative flex flex-col justify-between rounded-3xl border border-white/10 bg-[#101522] p-7 hover:border-white/25 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <span className="font-mono text-xs uppercase tracking-widest text-[#FF5A00]">
                      /{project.number} · {project.category}
                    </span>
                    <span className="rounded-full border border-white/10 bg-[#080808] px-3 py-1 font-mono text-[11px] text-[#A1A8B8]">
                      {project.status}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-white group-hover:text-[#FF5A00] transition-colors">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-white/80">
                    {project.tagline}
                  </p>
                  <p className="mt-3 text-sm text-[#A1A8B8] leading-relaxed line-clamp-2">
                    {project.overview}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-white/8 flex items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-white/8 bg-[#080808] px-2.5 py-0.5 font-mono text-[11px] text-[#A1A8B8]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={`/projects/${project.id}`}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/15 bg-[#080808] px-4 py-2 text-xs font-semibold text-white group-hover:bg-idevx-gradient group-hover:border-transparent transition-all"
                  >
                    <span>Inspect</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-20 sm:py-28 border-t border-white/8 bg-[#080808]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center rounded-3xl border border-white/10 bg-[#101522] p-8 sm:p-12">
            <div className="lg:col-span-8 space-y-4">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#FF5A00]">
                About iDevX
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
                Technology Meets{" "}
                <span className="text-idevx-gradient">Imagination.</span>
              </h2>
              <p className="text-base text-[#A1A8B8] max-w-2xl leading-relaxed">
                iDevX is a digital agency focused on modern web experiences,
                intelligent AI products, and cybersecurity engineering—bridging
                clean architecture with refined design craft.
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <MagneticButton
                href="/about"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#080808] px-6 py-3.5 text-sm font-semibold text-white hover:border-[#FF5A00]/60 transition-colors"
              >
                <span>Our Story &amp; Vision</span>
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 sm:py-28 border-t border-white/8 bg-[#080808]">
        <div className="mx-auto max-w-5xl px-5 sm:px-8 text-center space-y-6">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#FF5A00]">
            Ready to Build?
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
            Have an Idea?{" "}
            <span className="text-idevx-gradient">Let&apos;s Build It.</span>
          </h2>
          <p className="mx-auto max-w-xl text-base text-[#A1A8B8]">
            Tell us about your product goals, security requirements, or AI
            workflow and we&apos;ll architect a clear path to launch.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-4">
            <MagneticButton
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-idevx-gradient px-8 py-4 text-sm sm:text-base font-semibold text-white shadow-[0_8px_30px_rgba(255,90,0,0.28)]"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>
            <MagneticButton
              href="/process"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#101522] px-8 py-4 text-sm sm:text-base font-semibold text-white hover:border-[#FF5A00]/60 transition-colors"
            >
              <span>See Our Process</span>
            </MagneticButton>
          </div>
        </div>
      </section>
    </>
  );
}
