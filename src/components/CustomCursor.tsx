"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 320, damping: 28, mass: 0.4 });
  const ringY = useSpring(mouseY, { stiffness: 320, damping: 28, mass: 0.4 });

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!finePointer || reducedMotion) return;

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest(
        "a, button, input, select, textarea, [role='button']"
      );
      setHovering(Boolean(interactive));
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [mouseX, mouseY]);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] hidden lg:block"
    >
      {/* Smooth spring-lagged outer ring */}
      <motion.div
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 rounded-full border transition-[width,height,border-color,background-color] duration-200"
        style={{
          x: ringX,
          y: ringY,
          width: hovering ? 48 : 32,
          height: hovering ? 48 : 32,
          borderColor: hovering
            ? "rgba(255, 90, 0, 0.85)"
            : "rgba(255, 255, 255, 0.3)",
          backgroundColor: hovering
            ? "rgba(255, 90, 0, 0.08)"
            : "transparent",
          boxShadow: hovering
            ? "0 0 24px rgba(117, 0, 255, 0.25)"
            : "none",
        }}
      />

      {/* Precision gradient center dot */}
      <motion.div
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 h-2 w-2 rounded-full bg-idevx-gradient"
        style={{
          x: mouseX,
          y: mouseY,
          scale: hovering ? 0.6 : 1,
        }}
      />
    </div>
  );
}
