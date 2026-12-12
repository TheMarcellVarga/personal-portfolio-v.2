"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, ArrowUp } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import bay from "./metropolis/bay.png";
import { paths } from "./ink";
import css from "./signed.module.css";

gsap.registerPlugin(ScrollTrigger);

function Mark() {
  return (
    <svg viewBox="-2 -2 89 41" fill="none" aria-hidden="true">
      {paths.map((path) => (
        <path
          key={path}
          d={path}
          stroke="currentColor"
          pathLength="1"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}
    </svg>
  );
}

const singapore = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Singapore",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
});

function SingaporeClock() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const update = () => setTime(singapore.format(new Date()));
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);
  return (
    <div data-folio className={css.location}>
      Singapore <span>{time}</span>
    </div>
  );
}

export function Signed() {
  const root = useRef<HTMLElement>(null);
  const [second, setSecond] = useState(false);

  useEffect(() => {
    const host = root.current;
    if (!host) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const context = gsap.context(() => {
      host.dataset.mounted = "true";
      const skyline = host.querySelector<HTMLImageElement>("[data-bay] img")!;
      const panX = gsap.quickTo(skyline, "x", { duration: 1, ease: "power2.out" });
      const panY = gsap.quickTo(skyline, "y", { duration: 1, ease: "power2.out" });
      const pointer = (event: PointerEvent) => {
        if (reduced.matches || event.pointerType !== "mouse" || host.dataset.chapter === "story") return;
        panX((1 - (2 * event.clientX) / innerWidth) * Math.min(10, innerWidth * 0.02));
        panY((1 - (2 * event.clientY) / innerHeight) * 6);
      };
      window.addEventListener("pointermove", pointer);

      const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
      if (!reduced.matches && window.scrollY < 20) {
        host.dataset.intro = "true";
        intro
          .from(skyline, { scale: 1.16, duration: 1.6 }, 0)
          .from("[data-word]", { yPercent: 120, stagger: 0.07, duration: 0.95 }, 0.04)
          .from("[data-portrait]", { yPercent: 10, scale: 1.08, opacity: 0, duration: 1 }, 0.05)
          .from("[data-folio]", { opacity: 0, y: 10, stagger: 0.05, duration: 0.7 }, 0.15)
          .fromTo(
            "[data-sign] path:first-child",
            { strokeDashoffset: 1 },
            { strokeDashoffset: 0, duration: 0.32, ease: "power2.inOut" },
            0.52,
          )
          // The second SVG path runs from the tip back to the initial.
          .fromTo(
            "[data-sign] path:last-child",
            { strokeDashoffset: -1 },
            { strokeDashoffset: 0, duration: 0.9, ease: "power2.inOut" },
            0.8,
          )
          .call(() => host.removeAttribute("data-intro"));
      }
      const finish = () => {
        if (intro.progress() < 1) intro.progress(1);
        host.removeAttribute("data-intro");
      };

      let flipped = false;
      const sync = (progress: number) => {
        const next = progress >= 0.6;
        const value = reduced.matches ? Number(next) : progress;
        host.style.setProperty("--travel", String(value));
        if (next !== flipped) {
          flipped = next;
          setSecond(next);
        }
      };
      const trigger = ScrollTrigger.create({
        trigger: host,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          if (self.progress > 0.005) finish();
          sync(self.progress);
        },
      });
      sync(trigger.progress);
      const preference = () => {
        finish();
        sync(trigger.progress);
        if (reduced.matches) {
          panX.tween.pause();
          panY.tween.pause();
          gsap.set(skyline, { x: 0, y: 0 });
        }
      };
      const skip = (e: KeyboardEvent) => {
        if (e.key === "Escape" || e.key === "Tab") finish();
      };
      reduced.addEventListener("change", preference);
      window.addEventListener("keydown", skip);
      host.addEventListener("pointerdown", finish);
      return () => {
        window.removeEventListener("pointermove", pointer);
        reduced.removeEventListener("change", preference);
        window.removeEventListener("keydown", skip);
        host.removeEventListener("pointerdown", finish);
      };
    }, host);
    return () => {
      context.revert();
      host.removeAttribute("data-intro");
      host.removeAttribute("data-mounted");
    };
  }, []);

  const jump = () => {
    const element = root.current;
    if (!element) return;
    window.scrollTo({
      top: second ? 0 : element.offsetHeight - innerHeight,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  };

  return (
    <main className={css.page} ref={root} data-chapter={second ? "story" : "opening"}>
      <div className={css.frame}>
        <header className={css.header} data-folio>
          <Link href="/" className={css.mark} aria-label="Marcell Varga portfolio">
            <Mark />
          </Link>
          <nav aria-label="Portfolio">
            <Link href="/#work">Work</Link>
            <Link href="/about">About</Link>
            <a href="mailto:themarcellvarga@gmail.com">
              Contact <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </nav>
        </header>
        <div className={css.hero}>
          <div className={css.bay} data-bay>
            <Image src={bay} alt="" fill preload sizes="(max-aspect-ratio: 21/20) 120svh, 105vw" />
          </div>
          <h1 aria-label="Marcell Varga" className={css.name}>
            <span>
              <span data-word>Marcell</span>
            </span>{" "}
            <span>
              <span data-word>Varga</span>
            </span>
          </h1>
          <div className={css.portrait}>
            <Image
              data-portrait
              src="/images/personalpageprofilealt.webp"
              alt="Portrait of Marcell Varga"
              width={1210}
              height={1777}
              sizes="(max-aspect-ratio: 21/20) 90vw, 45vw"
              preload
            />
          </div>
          <div className={css.baseline}>
            <p data-folio className={css.role}>
              UX &amp; Frontend
              <br />
              Engineer
            </p>
            <SingaporeClock />
          </div>
        </div>
        <div className={css.signature} data-sign aria-hidden="true">
          <Mark />
        </div>
        <div className={css.seam} aria-hidden="true" />
        <div className={css.story} inert={!second} aria-hidden={!second}>
          <div className={css.photos}>
            <Image
              className={css.waterfall}
              src="/images/cinematic-profile-pic-sg.webp"
              alt="Marcell looking up at a waterfall"
              width={1600}
              height={1200}
              sizes="(max-aspect-ratio: 21/20) 56vw, 33vw"
            />
            <Image
              className={css.wall}
              src="/images/marcell-great-wall.webp"
              alt="Marcell on the Great Wall of China"
              width={1800}
              height={2400}
              sizes="(max-aspect-ratio: 21/20) 38vw, 21vw"
            />
          </div>
          <div className={css.statement}>
            <h2>
              I started <br />
              with maps<span>.</span>
            </h2>
            <p>
              I’m from Hungary. I studied design in Denmark, where my first UX job was making indoor maps
              easier to edit.
            </p>
            <p>
              Now I live in Singapore and build tools for network engineers. I’m getting to know the city on
              foot.
            </p>
            <Link href="/about">
              More about me <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
        </div>
        <div className={css.grain} aria-hidden="true" />
        <button
          type="button"
          data-folio
          onClick={jump}
          className={css.scroll}
          aria-label={second ? "Back to introduction" : "Scroll to my story"}
        >
          {second ? <ArrowUp /> : <ArrowDown />}
        </button>
      </div>
    </main>
  );
}
