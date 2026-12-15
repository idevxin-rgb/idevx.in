"use client";

import { useState, useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";

export function HeroOrb3D() {
  const prefersReducedMotion = useReducedMotion();
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (prefersReducedMotion) return;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (!finePointer) return;

    const handleMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 14;
      const ny = (e.clientY / window.innerHeight - 0.5) * -14;
      setTilt({ x: ny, y: nx });
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMove);
  }, [prefersReducedMotion]);

  return (
    <div
      aria-hidden="true"
      className="relative mx-auto flex h-[260px] w-[260px] max-w-full sm:h-[380px] sm:w-[380px] lg:h-[460px] lg:w-[460px] items-center justify-center [perspective:1200px]"
    >
      {/* Ambient gradient halo */}
      <div
        className="absolute inset-6 rounded-full opacity-35 blur-3xl"
        style={{
          background:
            "radial-gradient(circle at 35% 35%, #FF5A00 0%, #FF2E7E 45%, #7500FF 85%, transparent 100%)",
        }}
      />

      {/* 3D Interactive Container */}
      <motion.div
        animate={{
          rotateX: tilt.x,
          rotateY: tilt.y,
        }}
        transition={{ type: "spring", stiffness: 65, damping: 18 }}
        className="relative flex h-full w-full items-center justify-center [transform-style:preserve-3d]"
      >
        {/* Outer Orbital Ring */}
        <motion.div
          animate={prefersReducedMotion ? undefined : { rotateZ: 360 }}
          transition={{ duration: 34, repeat: Infinity, ease: "linear" }}
          className="absolute h-[86%] w-[86%] rounded-full border border-white/10"
          style={{ transform: "rotateX(64deg) rotateY(16deg)" }}
        >
          <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-[#FF5A00] shadow-[0_0_16px_#FF5A00]" />
        </motion.div>

        {/* Secondary Orbital Ring */}
        <motion.div
          animate={prefersReducedMotion ? undefined : { rotateZ: -360 }}
          transition={{ duration: 26, repeat: Infinity, ease: "linear" }}
          className="absolute h-[72%] w-[72%] rounded-full border border-[#7500FF]/35"
          style={{ transform: "rotateX(-58deg) rotateY(24deg)" }}
        >
          <span className="absolute -bottom-1.5 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-[#7500FF] shadow-[0_0_16px_#7500FF]" />
        </motion.div>

        {/* Floating Geometric Core Inspired by iDevX X-Axis */}
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : { y: [-8, 8, -8], rotateZ: [0, 2, 0, -2, 0] }
          }
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="relative flex h-44 w-44 sm:h-52 sm:w-52 items-center justify-center rounded-3xl border border-white/12 bg-[#101522]/90 shadow-[0_24px_80px_rgba(0,0,0,0.75)] [transform:translateZ(40px)]"
        >
          {/* Inner corner accents */}
          <div className="absolute inset-[1px] rounded-[23px] bg-gradient-to-br from-[#FF5A00]/12 via-transparent to-[#7500FF]/18" />

          {/* Precision X Geometry */}
          <svg
            viewBox="0 0 120 120"
            className="relative z-10 h-28 w-28 sm:h-32 sm:w-32"
            fill="none"
          >
            <defs>
              <linearGradient
                id="heroPrismGrad"
                x1="16"
                y1="16"
                x2="104"
                y2="104"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#FF5A00" />
                <stop offset="50%" stopColor="#FF2E7E" />
                <stop offset="100%" stopColor="#7500FF" />
              </linearGradient>
            </defs>
            <rect
              x="14"
              y="14"
              width="92"
              height="92"
              rx="20"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="1.5"
            />
            <path
              d="M34 34L86 86M86 34L34 86"
              stroke="url(#heroPrismGrad)"
              strokeWidth="8"
              strokeLinecap="round"
            />
            <circle cx="60" cy="60" r="7" fill="#FFFFFF" />
          </svg>
        </motion.div>

        {/* Floating Accent Nodes */}
        <motion.div
          animate={
            prefersReducedMotion ? undefined : { y: [6, -10, 6] }
          }
          transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-10 right-8 sm:right-12 rounded-xl border border-white/10 bg-[#101522] px-3 py-1.5 font-mono text-[11px] text-[#A1A8B8] shadow-lg [transform:translateZ(75px)]"
        >
          <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-[#FF5A00]" />
          SYS.ARCH
        </motion.div>

        <motion.div
          animate={
            prefersReducedMotion ? undefined : { y: [-8, 8, -8] }
          }
          transition={{ duration: 6.2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-12 left-6 sm:left-10 rounded-xl border border-white/10 bg-[#101522] px-3 py-1.5 font-mono text-[11px] text-[#A1A8B8] shadow-lg [transform:translateZ(65px)]"
        >
          <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-[#7500FF]" />
          SEC.CORE
        </motion.div>
      </motion.div>
    </div>
  );
}
