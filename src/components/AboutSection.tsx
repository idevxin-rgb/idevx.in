"use client";

import { motion } from "framer-motion";
import { Layers, Cpu, Shield } from "lucide-react";

const PILLARS = [
  {
    icon: Layers,
    label: "Modern Web Architecture",
    detail: "Fast, accessible interfaces engineered on Next.js, React, and scalable APIs.",
  },
  {
    icon: Cpu,
    label: "Intelligent Digital Products",
    detail: "Applied AI workflows, automation, and interactive 3D/multilingual experiences.",
  },
  {
    icon: Shield,
    label: "Cybersecurity Engineering",
    detail: "Network visibility, device discovery, and security event monitoring built for clarity.",
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative py-24 sm:py-32 border-t border-white/8 bg-[#080808]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6 space-y-6"
          >
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#FF5A00]">
              About iDevX
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight leading-[1.08] text-white">
              Technology Meets{" "}
              <span className="text-idevx-gradient">Imagination.</span>
            </h2>
            <p className="text-base sm:text-lg text-[#A1A8B8] leading-relaxed">
              iDevX is a multidisciplinary digital agency focused on building
              modern web experiences, intelligent digital products, and
              cybersecurity solutions.
            </p>
            <p className="text-base text-[#6E7689] leading-relaxed">
              We bridge rigorous software engineering with editorial design
              craft—turning complex operational requirements, AI capabilities,
              and security telemetry into cohesive products people love to use.
            </p>

            {/* Abstract Brand Graphic */}
            <div className="pt-4">
              <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#101522] p-6">
                <div
                  aria-hidden="true"
                  className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#7500FF]/20 blur-2xl"
                />
                <div
                  aria-hidden="true"
                  className="absolute -left-10 -bottom-10 h-32 w-32 rounded-full bg-[#FF5A00]/20 blur-2xl"
                />
                <div className="relative flex items-center justify-between gap-4">
                  <div>
                    <span className="font-mono text-xs uppercase tracking-widest text-[#A1A8B8]">
                      Brand Ethos
                    </span>
                    <p className="mt-1 font-display text-xl font-bold text-white">
                      Build. Innovate. Transform.
                    </p>
                  </div>
                  <svg
                    viewBox="0 0 64 64"
                    className="h-12 w-12 shrink-0"
                    fill="none"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient
                        id="aboutMark"
                        x1="8"
                        y1="8"
                        x2="56"
                        y2="56"
                        gradientUnits="userSpaceOnUse"
                      >
                        <stop offset="0%" stopColor="#FF5A00" />
                        <stop offset="52%" stopColor="#FF2E7E" />
                        <stop offset="100%" stopColor="#7500FF" />
                      </linearGradient>
                    </defs>
                    <rect
                      x="4"
                      y="4"
                      width="56"
                      height="56"
                      rx="14"
                      stroke="url(#aboutMark)"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M20 20L44 44M44 20L20 44"
                      stroke="url(#aboutMark)"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Pillars Column */}
          <div className="lg:col-span-6 space-y-5">
            {PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.label}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="group rounded-2xl border border-white/8 bg-[#101522]/75 p-6 sm:p-7 hover:border-[#FF5A00]/40 transition-colors"
                >
                  <div className="flex items-start gap-5">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#080808] text-[#FF5A00] group-hover:text-white group-hover:bg-idevx-gradient transition-all">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold text-white">
                        {pillar.label}
                      </h3>
                      <p className="mt-1.5 text-sm sm:text-base text-[#A1A8B8] leading-relaxed">
                        {pillar.detail}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
