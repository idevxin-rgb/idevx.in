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
      {/* Ambient gradient aura */}
      <div
        className="absolute inset-8 rounded-full opacity-35 blur-3xl"
        style={{
          background:
            "radial-gradient(circle at 30% 30%, #FF5A00 0%, #FF2E7E 48%, #7500FF 85%, transparent 100%)",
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
          className="absolute h-52 w-60 sm:h-64 sm:w-76 rounded-3xl border border-white/10 bg-[#0B0F19]/95 shadow-[0_30px_80px_rgba(0,0,0,0.85)]"
          style={{
            transform: "rotateX(52deg) rotateZ(-28deg) translateZ(-36px)",
          }}
        >
          <div className="h-full w-full rounded-3xl editorial-grid opacity-70" />
        </div>

        {/* Layer 2: Network & AI Telemetry Mesh Plane */}
        <motion.div
          animate={
            prefersReducedMotion ? undefined : { y: [-3, 3, -3] }
          }
          transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute h-52 w-60 sm:h-64 sm:w-76 rounded-3xl border border-[#7500FF]/35 bg-[#101522]/90 shadow-[0_24px_60px_rgba(117,0,255,0.18)]"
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
                <stop offset="0%" stopColor="#FF5A00" />
                <stop offset="50%" stopColor="#FF2E7E" />
                <stop offset="100%" stopColor="#7500FF" />
              </linearGradient>
            </defs>
            {/* Connected node topology representing Full-Stack & AI systems */}
            <path
              d="M42 160 L108 92 L176 128 L236 58"
              stroke="url(#meshGrad)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M42 68 L108 92 L144 176 L236 154"
              stroke="rgba(255,255,255,0.18)"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
            <circle cx="42" cy="160" r="5" fill="#FF5A00" />
            <circle cx="108" cy="92" r="6" fill="#FF2E7E" />
            <circle cx="176" cy="128" r="5" fill="#7500FF" />
            <circle cx="236" cy="58" r="6" fill="#FFFFFF" />
            <circle cx="42" cy="68" r="4" fill="#A1A8B8" />
            <circle cx="144" cy="176" r="4" fill="#FF5A00" />
            <circle cx="236" cy="154" r="4" fill="#7500FF" />
          </svg>
        </motion.div>

        {/* Layer 3: Top Elevated Brand Core */}
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : { y: [-6, 6, -6] }
          }
          transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
          className="relative flex flex-col items-center justify-center rounded-3xl border border-white/15 bg-[#101522]/95 p-5 sm:p-6 shadow-[0_30px_70px_rgba(0,0,0,0.8)]"
          style={{ transform: "translateZ(68px)" }}
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-3xl bg-gradient-to-br from-[#FF5A00]/12 via-transparent to-[#7500FF]/16 pointer-events-none"
          />
          <div className="relative z-10 rounded-2xl bg-white p-2.5 shadow-md">
            <Image
              src={BRAND_CONFIG.logoSrc}
              alt={BRAND_CONFIG.logoAlt}
              width={72}
              height={72}
              unoptimized
              className="h-14 w-14 sm:h-16 sm:w-16 object-contain"
            />
          </div>
          <div className="relative z-10 mt-3 flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#A1A8B8]">
              Build · Secure · Scale
            </span>
          </div>
        </motion.div>

        {/* Orbiting Project & Discipline Nodes */}
        <motion.div
          animate={prefersReducedMotion ? undefined : { y: [5, -7, 5] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-6 right-2 sm:top-10 sm:right-6 rounded-xl border border-[#FF5A00]/35 bg-[#101522]/95 px-3 py-1.5 shadow-lg"
          style={{ transform: "translateZ(95px)" }}
        >
          <p className="font-mono text-[10px] uppercase tracking-wider text-[#FF5A00]">
            Full-Stack
          </p>
          <p className="text-[11px] font-medium text-white">
            PrintXpress · eVote
          </p>
        </motion.div>

        <motion.div
          animate={prefersReducedMotion ? undefined : { y: [-6, 6, -6] }}
          transition={{ duration: 5.8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-8 left-1 sm:bottom-12 sm:left-4 rounded-xl border border-[#7500FF]/40 bg-[#101522]/95 px-3 py-1.5 shadow-lg"
          style={{ transform: "translateZ(90px)" }}
        >
          <p className="font-mono text-[10px] uppercase tracking-wider text-[#C084FC]">
            Web Platforms
          </p>
          <p className="text-[11px] font-medium text-white">LUMIÈRE · Bazaar</p>
        </motion.div>

        <motion.div
          animate={prefersReducedMotion ? undefined : { y: [4, -5, 4] }}
          transition={{ duration: 6.4, repeat: Infinity, ease: "easeInOut" }}
          className="hidden sm:block absolute bottom-10 right-2 sm:right-6 rounded-xl border border-[#FF2E7E]/35 bg-[#101522]/95 px-3 py-1.5 shadow-lg"
          style={{ transform: "translateZ(82px)" }}
        >
          <p className="font-mono text-[10px] uppercase tracking-wider text-[#FF2E7E]">
            Applied AI
          </p>
          <p className="text-[11px] font-medium text-white">
            AI House Design
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}
