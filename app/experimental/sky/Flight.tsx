"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import css from "./sky.module.css";
import type { createGlider } from "./glider";

gsap.registerPlugin(ScrollTrigger);
const clock = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  timeZone: "Asia/Singapore",
});
export function LocalTime() {
  const [now, setNow] = useState("");
  useEffect(() => {
    const update = () => setNow(clock.format(Date.now()));
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);
  return <time>{now}</time>;
}

export function Flight({ children }: { children: ReactNode }) {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const host = root.current;
    if (!host) return;
    const media = gsap.matchMedia();
    media.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        host.dataset.animated = "true";
        const trail = host.querySelector<SVGPathElement>("[data-trail]")!;
        const plane = host.querySelector<HTMLElement>("[data-plane]")!;
        const canvas = plane.querySelector("canvas")!;
        const length = trail.getTotalLength();
        const flight = { path: 0, scroll: 0, bank: 0, pointer: 0 };
        let glider: ReturnType<typeof createGlider>;
        let active = true;
        let lastBank = Infinity;
        let angle = 0;
        let lastPath = -1;
        let lastExit = -1;
        let position = trail.getPointAtLength(0);
        const render = () => {
          const distance = flight.path * length;
          const exit = flight.scroll;
          if (flight.path !== lastPath) {
            position = trail.getPointAtLength(distance);
            const ahead = trail.getPointAtLength(Math.min(length, distance + 2));
            const behind = trail.getPointAtLength(Math.max(distance - 2, 0));
            angle = (Math.atan2(ahead.y - behind.y, ahead.x - behind.x) * 180) / Math.PI;
          }
          if (flight.path !== lastPath || exit !== lastExit) {
            lastPath = flight.path;
            lastExit = exit;
            plane.style.left = position.x / 10 + exit * 36 + "%";
            plane.style.top = position.y / 8 - exit * 36 + "%";
          }
          plane.style.rotate = angle + flight.path * 12 + exit * 18 + flight.bank * 3 + "deg";
          const bank =
            -0.73 +
            Math.sin(distance * 0.009) * 0.25 +
            flight.bank * 0.1 +
            flight.pointer * 0.24 -
            exit * 0.65;
          if (glider && Math.abs(bank - lastBank) > 0.002) {
            glider.draw(bank);
            lastBank = bank;
            plane.dataset.ready = "true";
          }
        };
        const fallback = () => {
          delete plane.dataset.ready;
          glider?.dispose();
          glider = undefined;
        };
        canvas.addEventListener("webglcontextlost", fallback);
        import("./glider")
          .then(({ createGlider }) => {
            if (!active) return;
            glider = createGlider(canvas);
            render();
          })
          .catch(fallback);
        const strokes = host.querySelectorAll<SVGPathElement>(
          "[data-ink],[data-loop],[data-trail],[data-ray]",
        );
        for (const path of strokes) {
          const n = path.getTotalLength();
          gsap.set(path, { strokeDasharray: n, strokeDashoffset: path === strokes[1] ? -n : n });
        }
        const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
        render();
        intro
          .to(strokes[0], { strokeDashoffset: 0, duration: 0.25 })
          .to(strokes[1], { strokeDashoffset: 0, duration: 0.54 }, 0.17)
          .from("[data-word]", { opacity: 0, y: 36, stagger: 0.07, duration: 0.86 }, 0.12)
          .from("[data-sun]", { scale: 0.72, opacity: 0, duration: 1.12 }, 0.15)
          .from("[data-portrait]", { yPercent: 11, opacity: 0, duration: 0.94 }, 0.24)
          .to("[data-ray]", { strokeDashoffset: 0, duration: 0.39 }, 0.86)
          .to("[data-loop]", { strokeDashoffset: 0, duration: 0.46, ease: "power1.in" }, 0.48)
          .from(plane, { opacity: 0, duration: 0.22 }, 0.9)
          .to(trail, { strokeDashoffset: 0, duration: 1.46, ease: "power1.out" }, 0.94)
          .to(flight, { path: 1, duration: 1.46, ease: "power1.out", onUpdate: render }, 0.94);
        const bankMotion = gsap.to(flight, {
          bank: 1,
          repeat: -1,
          yoyo: true,
          duration: 2.6,
          ease: "sine.inOut",
          onUpdate: render,
        });
        const drift = gsap.to("[data-far]", {
          xPercent: 5,
          repeat: -1,
          yoyo: true,
          duration: 24,
          ease: "sine.inOut",
        });
        const move = gsap.quickTo(flight, "pointer", { duration: 0.7, onUpdate: render });
        const parallax = gsap.quickTo("[data-portrait]", "xPercent", { duration: 1.1 });
        const depth = gsap.quickTo("[data-near]", "xPercent", { duration: 1.35 });
        const track = (event: PointerEvent) => {
          if (event.pointerType !== "mouse") return;
          const x = (event.clientX / innerWidth) * 2 - 1;
          move(x);
          parallax(x * 1.7);
          depth(-x * 2.8);
        };
        host.addEventListener("pointermove", track);
        const travel = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: "[data-hero]",
            start: "top top",
            end: "bottom top",
            scrub: true,
            onUpdate: (self) => {
              if (self.progress > 0.015 && intro.progress() < 1) intro.progress(1);
              bankMotion.paused(self.progress > 0.48);
              drift.paused(self.progress === 1);
            },
          },
        });
        travel
          .to(flight, { scroll: 1, duration: 0.55, onUpdate: render }, 0)
          .to("[data-identity]", { yPercent: -23, opacity: 0, duration: 0.57 }, 0)
          .to("[data-near]", { yPercent: -36, duration: 1 }, 0)
          .to("[data-sun]", { yPercent: 21, duration: 1 }, 0)
          .from(
            "[data-product] img:first-child",
            { yPercent: 39, rotation: 0, duration: 0.74, ease: "power2.out" },
            0.19,
          )
          .from(
            "[data-product] img:last-child",
            { yPercent: 16, rotation: 4, duration: 0.78, ease: "power2.out" },
            0.22,
          )
          .from("[data-chart]", { clipPath: "inset(0 100% 0 0)", duration: 0.67 }, 0.33)
          .from("[data-copy]", { y: 42, opacity: 0, duration: 0.44 }, 0.22);
        return () => {
          active = false;
          delete host.dataset.animated;
          fallback();
          canvas.removeEventListener("webglcontextlost", fallback);
          host.removeEventListener("pointermove", track);
          plane.style.removeProperty("rotate");
          plane.style.removeProperty("left");
          plane.style.removeProperty("top");
        };
      },
      host,
    );
    return () => media.revert();
  }, []);
  return (
    <main ref={root} className={css.page}>
      {children}
    </main>
  );
}
