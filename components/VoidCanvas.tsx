"use client";

import { useEffect, useRef } from "react";

interface Mote {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  isLime: boolean;
}

export function VoidCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let rafId = 0;
    let scrollY = window.scrollY;
    let mouseX = 0;
    let mouseY = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const moteCount = width < 768 ? 42 : 78;
    const motes: Mote[] = Array.from({ length: moteCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      z: 0.25 + Math.random() * 1.15,
      vx: (Math.random() - 0.5) * 0.14,
      vy: -0.08 - Math.random() * 0.22,
      size: 0.8 + Math.random() * 1.8,
      alpha: 0.12 + Math.random() * 0.36,
      isLime: i % 11 === 0,
    }));

    const onScroll = () => {
      scrollY = window.scrollY;
    };

    const onMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / width - 0.5) * 24;
      mouseY = (e.clientY / height - 0.5) * 16;
    };

    window.addEventListener("resize", resize);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("mousemove", onMouseMove, { passive: true });

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      // Deep atmospheric void gradient + faint fog beam
      const grad = ctx.createRadialGradient(
        width * 0.68 - mouseX * 1.2,
        height * 0.26 - mouseY * 0.8,
        40,
        width * 0.5,
        height * 0.45,
        Math.max(width, height) * 0.85
      );
      grad.addColorStop(0, "rgba(22, 35, 68, 0.34)");
      grad.addColorStop(0.45, "rgba(8, 13, 28, 0.16)");
      grad.addColorStop(1, "rgba(5, 7, 14, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Subtle distant monolithic columns drifting in parallax
      const scrollNorm = Math.min(scrollY / 2400, 1);
      const towers = [
        { x: 0.12, w: 68, h: 320, depth: 0.35 },
        { x: 0.26, w: 46, h: 240, depth: 0.2 },
        { x: 0.78, w: 84, h: 380, depth: 0.45 },
        { x: 0.9, w: 54, h: 260, depth: 0.28 },
      ];

      for (const t of towers) {
        const tx = width * t.x - mouseX * t.depth;
        const ty =
          height * 0.18 +
          (1 - t.depth) * 120 -
          scrollNorm * 220 * t.depth -
          mouseY * t.depth;
        const towerGrad = ctx.createLinearGradient(tx, ty, tx, ty + t.h);
        towerGrad.addColorStop(0, "rgba(180, 204, 255, 0.045)");
        towerGrad.addColorStop(0.65, "rgba(130, 160, 220, 0.015)");
        towerGrad.addColorStop(1, "rgba(5, 7, 14, 0)");
        ctx.fillStyle = towerGrad;
        ctx.fillRect(tx, ty, t.w, t.h);
        ctx.strokeStyle = "rgba(220, 234, 255, 0.045)";
        ctx.lineWidth = 1;
        ctx.strokeRect(tx + 0.5, ty + 0.5, t.w, t.h);
      }

      // Drifting particle motes
      for (const m of motes) {
        if (!reducedMotion) {
          m.x += m.vx * m.z;
          m.y += m.vy * m.z;
          if (m.y < -10) {
            m.y = height + 10;
            m.x = Math.random() * width;
          }
          if (m.x < -10) m.x = width + 10;
          if (m.x > width + 10) m.x = -10;
        }

        const parallaxY = ((m.y - scrollY * 0.08 * m.z) % (height + 20) + height + 20) % (height + 20) - 10;
        const px = m.x - mouseX * 0.45 * m.z;

        ctx.beginPath();
        ctx.arc(px, parallaxY, m.size, 0, Math.PI * 2);
        ctx.fillStyle = m.isLime
          ? `rgba(200, 255, 0, ${m.alpha * 0.72})`
          : `rgba(218, 232, 255, ${m.alpha})`;
        ctx.fill();
      }

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}
