"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { BRAND_CONFIG } from "@/config/brand";

export function HeroOrb3D() {
  const prefersReducedMotion = useReducedMotion();
  const [tilt, setTilt] = useState({ x: 8, y: -10 });

  useEffect(() => {
    if (prefersReducedMotion) return;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (!finePointer) return;

    const handleMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 18;
      const ny = (e.clientY / window.innerHeight - 0.5) * -16;
      setTilt({ x: 6 + ny, y: -8 + nx });
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMove);
  }, [prefersReducedMotion]);

  return (
    <div
      aria-hidden="true"
      className="relative mx-auto flex h-[300px] w-[300px] max-w-full sm:h-[400px] sm:w-[400px] lg:h-[460px] lg:w-[460px] items-center justify-center [perspective:1400px]"
    >
      {/* Bright colorful gradient aura */}
      <div
        className="absolute inset-8 rounded-full opacity-35 blur-3xl"
        style={{
          background:
            "radial-gradient(circle at 30% 30%, #FF6200 0%, #FF1A75 48%, #6D00FF 85%, transparent 100%)",
        }}
      />

      {/* 3D Interactive Architecture Stack */}
      <motion.div
        animate={{
          rotateX: tilt.x,
          rotateY: tilt.y,
        }}
        transition={{ type: "spring", stiffness: 60, damping: 18 }}
        className="relative flex h-full w-full items-center justify-center [transform-style:preserve-3d]"
      >
        {/* Layer 1: Base Infrastructure Plane */}
        <div
          className="absolute h-52 w-60 sm:h-64 sm:w-76 rounded-3xl border border-slate-200/90 bg-white/85 shadow-[0_24px_60px_rgba(15,23,42,0.12)]"
          style={{
            transform: "rotateX(52deg) rotateZ(-28deg) translateZ(-36px)",
          }}
        >
          <div className="h-full w-full rounded-3xl editorial-grid opacity-80" />
        </div>

        {/* Layer 2: Network & AI Telemetry Mesh Plane */}
        <motion.div
          animate={prefersReducedMotion ? undefined : { y: [-3, 3, -3] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute h-52 w-60 sm:h-64 sm:w-76 rounded-3xl border border-purple-200 bg-gradient-to-br from-orange-50/90 via-white/95 to-purple-50/90 shadow-[0_20px_50px_rgba(109,0,255,0.14)]"
          style={{
            transform: "rotateX(52deg) rotateZ(-28deg) translateZ(14px)",
          }}
        >
          <svg
            viewBox="0 0 280 220"
            className="h-full w-full rounded-3xl p-4"
            fill="none"
          >
            <defs>
              <linearGradient
                id="meshGrad"
                x1="0"
                y1="0"
                x2="280"
                y2="220"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#FF6200" />
                <stop offset="50%" stopColor="#FF1A75" />
                <stop offset="100%" stopColor="#6D00FF" />
              </linearGradient>
            </defs>
            {/* Connected node topology representing Full-Stack & AI systems */}
            <path
              d="M42 160 L108 92 L176 128 L236 58"
              stroke="url(#meshGrad)"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              d="M42 68 L108 92 L144 176 L236 154"
              stroke="rgba(15,23,42,0.14)"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
            <circle cx="42" cy="160" r="5" fill="#FF6200" />
            <circle cx="108" cy="92" r="6" fill="#FF1A75" />
            <circle cx="176" cy="128" r="5" fill="#6D00FF" />
            <circle cx="236" cy="58" r="6" fill="#0F172A" />
            <circle cx="42" cy="68" r="4" fill="#64748B" />
            <circle cx="144" cy="176" r="4" fill="#FF6200" />
            <circle cx="236" cy="154" r="4" fill="#6D00FF" />
          </svg>
        </motion.div>

        {/* Layer 3: Top Elevated Brand Core */}
        <motion.div
          animate={prefersReducedMotion ? undefined : { y: [-6, 6, -6] }}
          transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
          className="relative flex flex-col items-center justify-center rounded-3xl border border-slate-200 bg-white p-5 sm:p-6 shadow-[0_24px_60px_rgba(15,23,42,0.14)]"
          style={{ transform: "translateZ(68px)" }}
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-3xl bg-gradient-to-br from-[#FF6200]/8 via-transparent to-[#6D00FF]/10 pointer-events-none"
          />
          <div className="relative z-10 p-1">
            <Image
              src={BRAND_CONFIG.logoSrc}
              alt={BRAND_CONFIG.logoAlt}
              width={120}
              height={120}
              unoptimized
              className="h-24 w-24 sm:h-28 sm:w-28 object-contain mix-blend-multiply"
            />
          </div>
          <div className="relative z-10 mt-3 flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-slate-600 font-semibold">
              Build · Innovate · Scale
            </span>
          </div>
        </motion.div>

        {/* Orbiting Project & Discipline Nodes */}
        <motion.div
          animate={prefersReducedMotion ? undefined : { y: [5, -7, 5] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-6 right-2 sm:top-10 sm:right-6 rounded-xl border border-orange-200 bg-white/95 px-3 py-1.5 shadow-md"
          style={{ transform: "translateZ(95px)" }}
        >
          <p className="font-mono text-[10px] uppercase tracking-wider text-[#FF6200] font-semibold">
            Full-Stack
          </p>
          <p className="text-[11px] font-semibold text-[#0F172A]">
            PrintXpress · eVote
          </p>
        </motion.div>

        <motion.div
          animate={prefersReducedMotion ? undefined : { y: [-6, 6, -6] }}
          transition={{ duration: 5.8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-8 left-1 sm:bottom-12 sm:left-4 rounded-xl border border-purple-200 bg-white/95 px-3 py-1.5 shadow-md"
          style={{ transform: "translateZ(90px)" }}
        >
          <p className="font-mono text-[10px] uppercase tracking-wider text-[#6D00FF] font-semibold">
            Web Platforms
          </p>
          <p className="text-[11px] font-semibold text-[#0F172A]">
            LUMIÈRE · Bazaar
          </p>
        </motion.div>

        <motion.div
          animate={prefersReducedMotion ? undefined : { y: [4, -5, 4] }}
          transition={{ duration: 6.4, repeat: Infinity, ease: "easeInOut" }}
          className="hidden sm:block absolute bottom-10 right-2 sm:right-6 rounded-xl border border-pink-200 bg-white/95 px-3 py-1.5 shadow-md"
          style={{ transform: "translateZ(82px)" }}
        >
          <p className="font-mono text-[10px] uppercase tracking-wider text-[#FF1A75] font-semibold">
            Applied AI
          </p>
          <p className="text-[11px] font-semibold text-[#0F172A]">
            AI House Design
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}
