"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Clock3 } from "lucide-react";
import s from "./metropolis.module.css";
import { flight } from "./flight";
import { createRoute } from "./routeRibbon";

gsap.registerPlugin(ScrollTrigger);

const time = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Singapore",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
});

export function Singapore() {
  const [stamp, setStamp] = useState("");
  useEffect(() => {
    const update = () => setStamp(time.format(new Date()));
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);
  return (
    <>
      <Clock3 size={17} strokeWidth={2} /> Singapore <span>{stamp}</span>
    </>
  );
}

export function BayMotion() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const opening = canvas?.parentElement;
    const work = document.getElementById("work");
    if (!opening || !canvas || !work) return;
    const draw = flight(canvas);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const frame = opening.querySelector("." + s.frame);
      const state = { progress: 0, x: 0, y: 0, enter: 0 };
      const setX = gsap.quickTo(state, "x", { duration: 1, ease: "power2.out" });
      const setY = gsap.quickTo(state, "y", { duration: 1, ease: "power2.out" });
      const pointer = (e: PointerEvent) => {
        if (e.pointerType !== "mouse") return;
        setX(e.clientX / innerWidth - 0.5);
        setY(e.clientY / innerHeight - 0.5);
      };
      const surface = opening.querySelector<HTMLCanvasElement>("."+s.route);
      const portrait = opening.querySelector<HTMLImageElement>("."+s.portrait+" img");
      const route = surface && portrait ? createRoute(surface,portrait) : null;
      const tick = (time: number) => {
        draw(time, state.progress, state.x, state.y, state.enter);
        route?.draw(time,state.progress,state.x,state.y,state.enter);
      };
      const toggle = (show: boolean) => (show ? gsap.ticker.add(tick) : gsap.ticker.remove(tick));
      const observer = new IntersectionObserver(([entry]) => toggle(entry.isIntersecting));
      observer.observe(opening);
      window.addEventListener("pointermove", pointer);
      gsap.to(state, { enter: 1, duration: 2.1, ease: "power3.out" });
      gsap.fromTo(opening.querySelectorAll("."+s.mark+" path"), {
        strokeDasharray: 1, strokeDashoffset:(i)=>i===0?1:-1,
      }, {strokeDashoffset:0, stagger:.22, duration:.88, ease:"power2.inOut"
      });
      gsap.from(opening.querySelectorAll("." + s.intro + " > *"), {
        y: 22,
        opacity: 0,
        stagger: 0.075,
        duration: 0.8,
        ease: "power3.out",
      });
      gsap
        .timeline({
          scrollTrigger: {
            trigger: opening,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        })
        .to(state, { progress: 1, duration: 1, ease: "none" }, 0)
        .to(
          opening.querySelector("." + s.intro),
          { y: "-=65", opacity: 0, duration: 0.32, ease: "power1.in" },
          0.16,
        )
        .to(
          frame,
          { scale: 0.945, transformOrigin: "center bottom", duration: 0.37, ease: "power1.inOut" },
          0.1,
        );
      const stage = work.querySelector("." + s.stage);
      gsap.fromTo(
        stage,
        { rotationX: 32, rotationY: -15, y: 55, scale: 0.78, transformPerspective: 1400 },
        {
          rotationX: 0,
          rotationY: 0,
          y: 0,
          scale: 1,
          transformPerspective: 1400,
          scrollTrigger: { trigger: stage, start: "top 105%", end: "top 40%", scrub: true },
        },
      );
      return () => {
        observer.disconnect();
        toggle(false);
        route?.dispose();
        window.removeEventListener("pointermove", pointer);
      };
    });
    return () => media.revert();
  }, []);
  return <canvas className={s.flight} ref={ref} aria-hidden="true" />;
}
