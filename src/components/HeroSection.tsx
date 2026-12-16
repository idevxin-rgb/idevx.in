"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";
import { MagneticButton } from "./MagneticButton";
import { HeroOrb3D } from "./HeroOrb3D";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-28 pb-20 lg:pt-32 lg:pb-24 overflow-hidden editorial-grid"
    >
      {/* Subtle top-left & bottom-right atmospheric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 -left-40 h-[480px] w-[480px] rounded-full bg-[#FF5A00]/10 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -right-40 h-[480px] w-[480px] rounded-full bg-[#7500FF]/12 blur-[140px]"
      />

      <div className="relative mx-auto max-w-7xl w-full px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Editorial Copy Column */}
          <div className="lg:col-span-7 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-[#101522] px-4 py-1.5"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#FF5A00]" />
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#A1A8B8]">
                {BRAND_CONFIG.tagline}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-[4.1rem] font-bold tracking-tight leading-[1.06] text-white"
            >
              We Build{" "}
              <span className="text-idevx-gradient">Digital Experiences</span>{" "}
              That Move{" "}
              <span className="text-idevx-gradient">Businesses Forward.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="max-w-2xl text-base sm:text-lg text-[#A1A8B8] leading-relaxed"
            >
              From intelligent web applications to custom AI-powered digital
              solutions, iDevX transforms ambitious ideas into powerful digital
              products.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <MagneticButton
                href="/projects"
                className="inline-flex items-center gap-2.5 rounded-full bg-idevx-gradient px-7 py-3.5 text-sm sm:text-base font-semibold text-white shadow-[0_8px_30px_rgba(255,90,0,0.28)] hover:shadow-[0_12px_36px_rgba(117,0,255,0.4)] transition-shadow"
              >
                <span>Explore Our Work</span>
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>

              <MagneticButton
                href="/contact"
                className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-[#101522] px-7 py-3.5 text-sm sm:text-base font-semibold text-white hover:border-[#FF5A00]/60 transition-colors"
              >
                <span>Start a Project</span>
              </MagneticButton>
            </motion.div>

            {/* Grounded Capability Strip (no invented client/revenue counts) */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.34 }}
              className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-white/8 max-w-xl"
            >
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-[#6E7689]">
                  Discipline 01
                </p>
                <p className="mt-1 text-sm font-semibold text-white">
                  Full-Stack Systems
                </p>
              </div>
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-[#6E7689]">
                  Discipline 02
                </p>
                <p className="mt-1 text-sm font-semibold text-white">
                  AI &amp; Automation
                </p>
              </div>
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-[#6E7689]">
                  Discipline 03
                </p>
                <p className="mt-1 text-sm font-semibold text-white">
                  Digital Product Design
                </p>
              </div>
            </motion.div>
          </div>

          {/* 3D Abstract Visual Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.15 }}
            className="lg:col-span-5"
          >
            <HeroOrb3D />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
