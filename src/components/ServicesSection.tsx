"use client";

import { motion } from "framer-motion";
import { Code2, ShieldCheck, Sparkles, Check } from "lucide-react";
import { SERVICE_CATEGORIES } from "@/data/services";

const ICONS = {
  "full-stack": Code2,
  cybersecurity: ShieldCheck,
  "ai-digital": Sparkles,
} as const;

export function ServicesSection() {
  return (
    <section
      id="services"
      className="relative py-24 sm:py-32 border-t border-white/8 bg-[#080808]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
        >
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#FF5A00]">
              Capabilities
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
              Specialized Engineering Across{" "}
              <span className="text-idevx-gradient">Three Pillars.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base text-[#A1A8B8]">
            Every engagement combines disciplined architecture, security-first
            thinking, and expressive interface design.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {SERVICE_CATEGORIES.map((service, idx) => {
            const Icon =
              ICONS[service.id as keyof typeof ICONS] ?? Code2;

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-[#101522] p-7 sm:p-8 transition-all duration-300 hover:-translate-y-1.5 hover:border-white/20"
              >
                {/* Top accent bar */}
                <div
                  aria-hidden="true"
                  className="absolute top-0 inset-x-0 h-[3px] opacity-75 group-hover:opacity-100 transition-opacity"
                  style={{
                    background: `linear-gradient(90deg, ${service.accentFrom}, ${service.accentTo})`,
                  }}
                />

                {/* Subtle corner glow on hover */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-25"
                  style={{ background: service.accentFrom }}
                />

                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-mono text-xs tracking-[0.2em] text-[#6E7689]">
                      /{service.index}
                    </span>
                    <div
                      className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-[#080808] text-white transition-transform duration-300 group-hover:scale-110"
                      style={{
                        boxShadow: `0 0 20px ${service.accentFrom}25`,
                      }}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>

                  <h3 className="font-display text-xl font-bold tracking-wide text-white">
                    {service.title}
                  </h3>
                  <p className="mt-1 text-xs font-mono uppercase tracking-wider text-[#A1A8B8]">
                    {service.subtitle}
                  </p>
                  <p className="mt-4 text-sm text-[#A1A8B8] leading-relaxed">
                    {service.summary}
                  </p>

                  <ul className="mt-7 space-y-3 border-t border-white/8 pt-6">
                    {service.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-3 text-sm text-white/90"
                      >
                        <span
                          className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
                          style={{
                            backgroundColor: `${service.accentFrom}1F`,
                            color: service.accentFrom,
                          }}
                        >
                          <Check className="h-3 w-3" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
