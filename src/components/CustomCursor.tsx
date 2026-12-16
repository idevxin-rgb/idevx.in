"use client";

import { useEffect, useRef } from "react";

interface Segment {
  x: number;
  y: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
  size: number;
}

interface BiteState {
  active: boolean;
  startTime: number;
  duration: number;
  targetX: number;
  targetY: number;
  flashAlpha: number;
}

const SEGMENT_COUNT = 16;
const SEGMENT_SPACING = 7.5;
const COLORS = {
  orange: "#FF5A00",
  pink: "#FF287D",
  purple: "#7500FF",
};

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function interpolateSnakeColor(t: number): string {
  // t in [0, 1]: Orange (#FF5A00) -> Pink (#FF287D) -> Purple (#7500FF)
  if (t < 0.5) {
    const k = t * 2;
    const r = Math.round(lerp(255, 255, k));
    const g = Math.round(lerp(90, 40, k));
    const b = Math.round(lerp(0, 125, k));
    return `rgb(${r}, ${g}, ${b})`;
  }
  const k = (t - 0.5) * 2;
  const r = Math.round(lerp(255, 117, k));
  const g = Math.round(lerp(40, 0, k));
  const b = Math.round(lerp(125, 255, k));
  return `rgb(${r}, ${g}, ${b})`;
}

export function CustomCursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (!finePointer) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    let visible = false;
    const mouse = { x: -200, y: -200 };
    let headAngle = 0;
    let lastBiteTrigger = 0;

    const segments: Segment[] = Array.from({ length: SEGMENT_COUNT }, () => ({
      x: -200,
      y: -200,
    }));

    const particles: Particle[] = [];
    const bite: BiteState = {
      active: false,
      startTime: 0,
      duration: 270,
      targetX: 0,
      targetY: 0,
      flashAlpha: 0,
    };

    const spawnBiteParticles = (x: number, y: number) => {
      const palette = [COLORS.orange, COLORS.pink, COLORS.purple];
      const count = 7;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
        const speed = 2.2 + Math.random() * 2.6;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 0,
          maxLife: 18 + Math.random() * 8,
          color: palette[i % palette.length],
          size: 2.2 + Math.random() * 1.8,
        });
      }
      // Cap total particles to keep rendering lightweight
      if (particles.length > 24) {
        particles.splice(0, particles.length - 24);
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      const firstShow = !visible;
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      visible = true;

      if (firstShow) {
        for (let i = 0; i < segments.length; i++) {
          segments[i].x = mouse.x - i * SEGMENT_SPACING;
          segments[i].y = mouse.y;
        }
      }
    };

    const onMouseLeave = () => {
      visible = false;
    };

    const onClick = (e: MouseEvent) => {
      if (!visible) return;

      // Do not trigger on text selection
      const selection = window.getSelection()?.toString();
      if (selection && selection.trim().length > 0) return;

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const interactive = target.closest(
        "a, button, input[type='submit'], input[type='button'], select, [role='button'], [data-interactive]"
      );
      if (!interactive) return;

      // Prevent duplicate bite triggers from nested handlers
      const now = performance.now();
      if (now - lastBiteTrigger < 45) return;
      lastBiteTrigger = now;

      bite.active = true;
      bite.startTime = now;
      bite.targetX = e.clientX || mouse.x;
      bite.targetY = e.clientY || mouse.y;
      bite.flashAlpha = 1;

      if (!reducedMotion) {
        spawnBiteParticles(bite.targetX, bite.targetY);
      }
    };

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);
    window.addEventListener("click", onClick, { capture: true, passive: true });

    let rafId = 0;

    const render = (now: number) => {
      ctx.clearRect(0, 0, width, height);

      if (!visible) {
        rafId = requestAnimationFrame(render);
        return;
      }

      if (reducedMotion) {
        // Simplified static cursor & minimal click feedback
        ctx.save();
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 11, 0, Math.PI * 2);
        ctx.strokeStyle = COLORS.orange;
        ctx.lineWidth = 1.8;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 3, 0, Math.PI * 2);
        ctx.fillStyle = COLORS.purple;
        ctx.fill();

        if (bite.active) {
          const p = (now - bite.startTime) / 200;
          if (p >= 1) {
            bite.active = false;
          } else {
            ctx.beginPath();
            ctx.arc(bite.targetX, bite.targetY, 10 + p * 14, 0, Math.PI * 2);
            ctx.strokeStyle = `rgba(255, 90, 0, ${1 - p})`;
            ctx.lineWidth = 2;
            ctx.stroke();
          }
        }
        ctx.restore();
        rafId = requestAnimationFrame(render);
        return;
      }

      // Compute bite animation phase
      let jawOpen = 0;
      let targetX = mouse.x;
      let targetY = mouse.y;

      if (bite.active) {
        const elapsed = now - bite.startTime;
        const p = Math.min(elapsed / bite.duration, 1);

        if (p < 0.32) {
          // Phase 1: Lunge forward & open mouth
          const k = p / 0.32;
          jawOpen = Math.sin(k * Math.PI * 0.5) * 0.62;
          targetX = lerp(mouse.x, bite.targetX + Math.cos(headAngle) * 10, k);
          targetY = lerp(mouse.y, bite.targetY + Math.sin(headAngle) * 10, k);
        } else if (p < 0.58) {
          // Phase 2: Quick snap shut onto target
          const k = (p - 0.32) / 0.26;
          jawOpen = lerp(0.62, 0.04, k);
          targetX = bite.targetX;
          targetY = bite.targetY;
        } else if (p < 1) {
          // Phase 3: Subtle recoil & smooth return
          const k = (p - 0.58) / 0.42;
          jawOpen = 0;
          const recoil = Math.sin(k * Math.PI) * -9;
          targetX = lerp(bite.targetX, mouse.x, k) + Math.cos(headAngle) * recoil;
          targetY = lerp(bite.targetY, mouse.y, k) + Math.sin(headAngle) * recoil;
        } else {
          bite.active = false;
        }
      }

      // Update head position with responsive follow
      const head = segments[0];
      const dx = targetX - head.x;
      const dy = targetY - head.y;
      const dist = Math.hypot(dx, dy);

      head.x += dx * (bite.active ? 0.52 : 0.34);
      head.y += dy * (bite.active ? 0.52 : 0.34);

      if (dist > 0.6) {
        const desiredAngle = Math.atan2(dy, dx);
        let diff = desiredAngle - headAngle;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        headAngle += diff * 0.28;
      }

      // Update body segments with curved spring-like chain follow
      for (let i = 1; i < segments.length; i++) {
        const prev = segments[i - 1];
        const curr = segments[i];
        const segDx = prev.x - curr.x;
        const segDy = prev.y - curr.y;
        const segDist = Math.hypot(segDx, segDy);

        if (segDist > SEGMENT_SPACING) {
          const angle = Math.atan2(segDy, segDx);
          const pull = segDist - SEGMENT_SPACING;
          curr.x += Math.cos(angle) * pull * 0.68;
          curr.y += Math.sin(angle) * pull * 0.68;
        } else if (segDist > 0.01) {
          curr.x = lerp(curr.x, prev.x - Math.cos(headAngle) * SEGMENT_SPACING * 0.6, 0.08);
          curr.y = lerp(curr.y, prev.y - Math.sin(headAngle) * SEGMENT_SPACING * 0.6, 0.08);
        }
      }

      // Draw impact flash ring on bite
      if (bite.flashAlpha > 0.02) {
        const ringRadius = 10 + (1 - bite.flashAlpha) * 26;
        const ringGrad = ctx.createLinearGradient(
          bite.targetX - ringRadius,
          bite.targetY - ringRadius,
          bite.targetX + ringRadius,
          bite.targetY + ringRadius
        );
        ringGrad.addColorStop(0, `rgba(255, 90, 0, ${bite.flashAlpha * 0.85})`);
        ringGrad.addColorStop(0.5, `rgba(255, 40, 125, ${bite.flashAlpha * 0.8})`);
        ringGrad.addColorStop(1, `rgba(117, 0, 255, ${bite.flashAlpha * 0.85})`);

        ctx.save();
        ctx.beginPath();
        ctx.arc(bite.targetX, bite.targetY, ringRadius, 0, Math.PI * 2);
        ctx.strokeStyle = ringGrad;
        ctx.lineWidth = 2.4;
        ctx.stroke();
        ctx.restore();

        bite.flashAlpha *= 0.86;
      }

      // Draw lightweight impact particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const pt = particles[i];
        pt.x += pt.vx;
        pt.y += pt.vy;
        pt.vx *= 0.92;
        pt.vy *= 0.92;
        pt.life += 1;

        if (pt.life >= pt.maxLife) {
          particles.splice(i, 1);
          continue;
        }

        const alpha = 1 - pt.life / pt.maxLife;
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = pt.color;
        ctx.shadowColor = pt.color;
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.size * alpha, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Draw snake body from tail to head
      ctx.save();
      for (let i = segments.length - 1; i >= 1; i--) {
        const seg = segments[i];
        const t = i / (segments.length - 1);
        const radius = lerp(6.8, 1.8, t);
        const color = interpolateSnakeColor(t);

        ctx.beginPath();
        ctx.arc(seg.x, seg.y, radius, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.shadowColor = color;
        ctx.shadowBlur = 10;
        ctx.globalAlpha = lerp(0.95, 0.45, t);
        ctx.fill();
      }
      ctx.restore();

      // Draw distinct articulated cyber-snake head
      ctx.save();
      ctx.translate(head.x, head.y);
      ctx.rotate(headAngle);

      const headGrad = ctx.createLinearGradient(-8, -8, 14, 8);
      headGrad.addColorStop(0, COLORS.purple);
      headGrad.addColorStop(0.5, COLORS.pink);
      headGrad.addColorStop(1, COLORS.orange);

      ctx.shadowColor = COLORS.orange;
      ctx.shadowBlur = 14;
      ctx.fillStyle = headGrad;

      // Upper jaw
      ctx.save();
      ctx.rotate(-jawOpen);
      ctx.beginPath();
      ctx.moveTo(-6, 0);
      ctx.lineTo(2, -7.2);
      ctx.lineTo(13, -1.6);
      ctx.lineTo(9, 0.8);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Lower jaw
      ctx.save();
      ctx.rotate(jawOpen);
      ctx.beginPath();
      ctx.moveTo(-6, 0);
      ctx.lineTo(2, 7.2);
      ctx.lineTo(13, 1.6);
      ctx.lineTo(9, -0.8);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Futuristic glowing eyes
      ctx.shadowBlur = 6;
      ctx.shadowColor = "#FFFFFF";
      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath();
      ctx.arc(2.5, -3.4, 1.5, 0, Math.PI * 2);
      ctx.arc(2.5, 3.4, 1.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
      window.removeEventListener("click", onClick, { capture: true });
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] hidden lg:block"
    />
  );
}
