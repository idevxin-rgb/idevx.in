"use client";

import { motion } from "framer-motion";
import { PROCESS_STEPS } from "@/data/process";

export function ProcessSection() {
  return (
    <section
      id="process"
      className="relative py-24 sm:py-32 border-t border-white/8 bg-[#080808]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mb-14"
        >
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#FF5A00]">
            Our Process
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
            From Idea to{" "}
            <span className="text-idevx-gradient">Production Delivery.</span>
          </h2>
          <p className="mt-4 text-base text-[#A1A8B8]">
            A structured five-stage workflow built for clarity, velocity, and
            dependable engineering outcomes.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {PROCESS_STEPS.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="group relative flex flex-col justify-between rounded-2xl border border-white/8 bg-[#101522]/80 p-6 hover:border-[#FF5A00]/45 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono text-2xl font-bold text-idevx-gradient">
                    {item.step}
                  </span>
                  <span className="h-2 w-2 rounded-full bg-white/20 group-hover:bg-[#FF5A00] transition-colors" />
                </div>
                <h3 className="font-display text-xl font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm text-[#A1A8B8] leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/8">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#6E7689]">
                  {item.deliverable}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
