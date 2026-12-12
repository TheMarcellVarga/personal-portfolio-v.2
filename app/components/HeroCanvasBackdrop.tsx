"use client";

import { useEffect, useRef } from "react";
import { useClientReducedMotion } from "../hooks/useClientReducedMotion";

// Project a folded sheet of signal paths behind the portrait. The same
// pointer that lights the dot grid gently deflects the paths in depth.
function drawSignal(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  time: number,
  pointerX: number,
  pointerY: number,
) {
  const compact = width < 1024;
  const amplitude = Math.min(height, width) * (compact ? 0.27 : 0.2);
  const center = height * (compact ? 0.78 : 0.55);
  const strands = compact ? 18 : 32;
  const step = Math.max(4, width / 300);
  ctx.save();

  for (let row = 0; row < strands; row++) {
    const t = row / (strands - 1);
    const depth = (t - 0.5) * 2;
    const pulse = (time * 0.105 + row * 0.38197) % 1;
    const bend = Math.sin(time * 0.5 + t * 3);
    const crest = Math.cos(time * 0.4 + depth);
    const stroke = row % 8 === 0;
    ctx.fillStyle = `rgba(85,201,255,${0.22 + t * 0.24})`;
    ctx.beginPath();
    for (let x = 0; x <= width + step; x += step) {
      const u = x / width;
      const wave = Math.sin(8.5 * u + t * 2.4 - time * 0.52);
      const fold = Math.sin(5.7 * u + time * 0.45 - t * 1.4);
      let y =
        center + amplitude * (wave * 0.64 + fold * 0.68 + depth * 0.47 + bend * 0.3 + crest * (0.5 - u));
      const distance = Math.max(0, 1 - Math.abs(x - pointerX) / 250);
      y += (pointerY - y) * distance * distance * 0.36;
      if (stroke) ctx.lineTo(x, y);
      else {
        const brightness = Math.max(0, 1 - Math.abs(pulse - u) * 16);
        const radius = 0.55 + t * 0.55 + brightness * 1.25;
        ctx.rect(x - radius, y - radius, radius * 2, radius * 2);
      }
    }
    if (stroke) {
      ctx.strokeStyle = "rgba(105,210,255,.28)";
      ctx.lineWidth = 0.8;
      ctx.stroke();
    } else ctx.fill();
  }
  ctx.restore();
}

export function HeroCanvasBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const shouldReduceMotion = useClientReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    const context = canvas?.getContext("2d");
    if (!canvas || !context || !host) return;

    let width = 0;
    let height = 0;
    let grid = new Path2D();
    let visible = false;
    let frame = 0;
    let previous = 0;
    let time = 0;
    const pointer = { x: -1000, y: 0, active: false };
    let x = -1000;
    let y = 0;

    function draw(ctx: CanvasRenderingContext2D) {
      ctx.clearRect(0, 0, width, height);
      const drift = Math.sin((time * Math.PI) / 12);
      ctx.save();
      ctx.translate(drift * 17, drift * -11);
      ctx.fillStyle = "rgba(150,204,226,.34)";
      ctx.fill(grid);
      ctx.restore();
      if (pointer.active) {
        x += (pointer.x - x) * 0.18;
        y += (pointer.y - y) * 0.18;
        const glow = ctx.createRadialGradient(x, y, 0, x, y, 150);
        glow.addColorStop(0, "rgba(88,201,255,.22)");
        glow.addColorStop(1, "rgba(88,201,255,0)");
        ctx.fillStyle = glow;
        ctx.fillRect(x - 150, y - 150, 300, 300);
      } else x = -1000;
      drawSignal(ctx, width, height, time, x, y);
    }

    const tick = (now: number) => {
      if (now - previous >= 32) {
        time += Math.min((now - previous) / 1000, 0.05);
        previous = now;
        draw(context);
      }
      frame = requestAnimationFrame(tick);
    };
    const sync = () => {
      cancelAnimationFrame(frame);
      if (!visible || document.hidden) return;
      if (shouldReduceMotion) draw(context);
      else frame = requestAnimationFrame(tick);
    };
    const resize = new ResizeObserver(() => {
      width = host.clientWidth;
      height = host.clientHeight;
      const dpr = Math.min(devicePixelRatio, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      grid = new Path2D();
      for (let i = -24; i < width + 24; i += 24) {
        for (let j = -24; j < height + 24; j += 24) {
          grid.moveTo(i + 1.15, j);
          grid.arc(i, j, 1.15, 0, Math.PI * 2);
        }
      }
      sync();
    });
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    const move = (event: PointerEvent) => {
      if (!visible || shouldReduceMotion) return;
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      if (!pointer.active) {
        x = pointer.x;
        y = pointer.y;
      }
      pointer.active = true;
    };
    const leave = () => {
      pointer.active = false;
    };
    resize.observe(host);
    observer.observe(host);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("touchend", leave);
    document.addEventListener("pointerleave", leave);
    document.addEventListener("visibilitychange", sync);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      resize.disconnect();
      window.removeEventListener("pointermove", move);
      window.removeEventListener("touchend", leave);
      document.removeEventListener("pointerleave", leave);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [shouldReduceMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 z-0 h-full w-full pointer-events-none"
      style={{ mixBlendMode: "screen", willChange: "transform" }}
    />
  );
}
