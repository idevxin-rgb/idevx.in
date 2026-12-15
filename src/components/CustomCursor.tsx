"use client";

import { useEffect, useState } from "react";

export function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [pos, setPos] = useState({ x: -100, y: -100 });

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!finePointer || reducedMotion) return;

    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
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
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] hidden lg:block"
    >
      <div
        className="fixed top-0 left-0 rounded-full border transition-[width,height,border-color,background-color] duration-200 ease-out"
        style={{
          width: hovering ? 42 : 26,
          height: hovering ? 42 : 26,
          borderColor: hovering
            ? "rgba(255, 90, 0, 0.85)"
            : "rgba(255, 255, 255, 0.28)",
          backgroundColor: hovering
            ? "rgba(255, 90, 0, 0.08)"
            : "transparent",
          transform: `translate3d(${pos.x - (hovering ? 21 : 13)}px, ${
            pos.y - (hovering ? 21 : 13)
          }px, 0)`,
        }}
      />
      <div
        className="fixed top-0 left-0 h-1.5 w-1.5 rounded-full bg-[#FF5A00]"
        style={{
          transform: `translate3d(${pos.x - 3}px, ${pos.y - 3}px, 0)`,
        }}
      />
    </div>
  );
}
