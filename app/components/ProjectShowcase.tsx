"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Plus } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects } from "../data/projects";
import type { DeviceScene } from "./project-scene";
import styles from "./ProjectShowcase.module.css";

gsap.registerPlugin(ScrollTrigger);

const current = projects.filter(
  (project) => project.isListed !== false && project.portfolioPlacement !== "archive",
);
const archive = projects.filter((project) => project.portfolioPlacement === "archive");

const showcases = {
  aperture: {
    device: "laptop",
    title: "Aperture",
    copy: "A research workspace I built to track my investments and plan savings goals.",
    screens: ["/images/ai-finance/aperture-home-2026.jpg"],
  },
  "wild-route": {
    device: "browser",
    title: "Wild Route",
    copy: "A trip planner that turns a short travel brief into routes you can compare, save and share.",
    screens: [
      "/images/wild-route/planner-globe-november-2026.jpg",
      "/images/wild-route/compose-november-2026.jpg",
      "/images/wild-route/planner-november-2026.jpg",
    ],
  },
  focusin: {
    device: "window",
    title: "Focusin",
    copy: "A Mac menu bar timer that suggests a short break activity when a focus session ends.",
    screens: [
      "/images/focusin/loop-focus.webp",
      "/images/focusin/loop-due.webp",
      "/images/focusin/loop-reset.webp",
    ],
  },
  "endless-activity": {
    device: "phone",
    title: "Endless Activity",
    copy: "An iPhone app for finding something to do with a little spare time and saving ideas for later.",
    screens: [
      "/images/endless-activity/discover-november-2026.png",
      "/images/endless-activity/detail-november-2026.png",
      "/images/endless-activity/saved-november-2026.png",
    ],
  },
  "burnout3-ios": {
    device: "landscape",
    title: "Burnout 3 for iOS",
    copy: "My work on native controls and settings for an experimental iOS port. This capture is from an earlier build.",
    screens: ["/images/burnout3/xbox-hybrid-controls-20261023.webp"],
  },
} as const;

type Showcase = (typeof showcases)[keyof typeof showcases];

function ProjectStage({ item, reduced }: { item: Showcase; reduced: boolean }) {
  const host = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const element = host.current;
    const surface = canvas.current;
    if (!element || !surface) return;
    let scene: DeviceScene | null = null;
    let disposed = false;
    let near = false;
    let loading = false;
    let visible = false;
    let progress = 0.5;
    let failed = false;

    const sync = () => scene?.setVisible(visible && !document.hidden);
    const release = () => {
      scene?.dispose();
      scene = null;
      if (!disposed) setReady(false);
    };
    const load = async () => {
      if (loading || failed || scene) return;
      loading = true;
      try {
        const { createDeviceScene } = await import("./project-scene");
        if (disposed || !near) return;
        scene = createDeviceScene(surface, item.device, [...item.screens], reduced, () => setReady(true));
        scene.scroll(progress);
        sync();
      } catch {
        failed = true;
        release();
      } finally {
        loading = false;
      }
    };
    const preload = new IntersectionObserver(
      ([entry]) => {
        near = entry.isIntersecting;
        if (near) void load();
        else release();
      },
      { rootMargin: "75% 0px" },
    );
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    const trigger = reduced
      ? null
      : ScrollTrigger.create({
          trigger: element,
          start: "top bottom",
          end: "bottom top",
          onUpdate: (self) => {
            progress = self.progress;
            scene?.scroll(progress);
          },
        });
    progress = trigger?.progress ?? 0.5;
    const panel = element.closest("[data-project]")?.parentElement;
    const refresh = (event: TransitionEvent) => {
      if (
        event.propertyName === "grid-template-rows" &&
        event.target instanceof Element &&
        event.target.contains(element)
      )
        trigger?.refresh();
    };
    panel?.addEventListener("transitionend", refresh);
    const lost = () => {
      failed = true;
      release();
    };
    surface.addEventListener("webglcontextlost", lost);
    preload.observe(element);
    observer.observe(element);
    document.addEventListener("visibilitychange", sync);
    return () => {
      disposed = true;
      panel?.removeEventListener("transitionend", refresh);
      trigger?.kill();
      preload.disconnect();
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      surface.removeEventListener("webglcontextlost", lost);
      release();
    };
  }, [item, reduced]);

  return (
    <div
      ref={host}
      className={styles.stage}
      aria-hidden="true"
      data-device={item.device}
      data-renderer={ready ? "three" : "image"}
    >
      <div className={styles.poster}>
        <Image unoptimized src={item.screens[0]} alt="" fill className="object-contain" />
      </div>
      <canvas ref={canvas} />
    </div>
  );
}

export function ProjectShowcase({ reduced }: { reduced: boolean }) {
  const [open, setOpen] = useState<number | null>(0);
  const [legacyOpen, setLegacyOpen] = useState(false);
  const selection = useRef<HTMLButtonElement | null>(null);

  // On small screens the previous preview may close above the new selection.
  useEffect(() => {
    const button = selection.current;
    if (!button || open === null) return;
    const row = button.closest("article");
    if (!row) return;
    const reveal = () => {
      const { top, bottom } = row.getBoundingClientRect();
      if (top < 96 || bottom > window.innerHeight) {
        row.scrollIntoView({ block: top < 96 ? "start" : "nearest", behavior: reduced ? "instant" : "smooth" });
      }
    };
    if (reduced) {
      reveal();
      return;
    }
    const onTransitionEnd = (event: TransitionEvent) => {
      if (event.propertyName === "grid-template-rows") reveal();
    };
    row.addEventListener("transitionend", onTransitionEnd);
    return () => row.removeEventListener("transitionend", onTransitionEnd);
  }, [open, reduced]);

  return (
    <div data-case-study-content>
      <div className={styles.list} data-collapsed={open === null}>
        {current.map((project, index) => {
          const item = showcases[project.caseStudyId as keyof typeof showcases];
          const expanded = index === open;
          const panelId = "project-details-" + index;
          return (
            <article className={styles.row} key={project.link} data-project={project.caseStudyId}>
              <h3>
                <button
                  type="button"
                  className={styles.toggle}
                  aria-expanded={expanded}
                  aria-controls={panelId}
                  onClick={(event) => {
                    selection.current = event.currentTarget;
                    setOpen(expanded ? null : index);
                  }}
                >
                  <span aria-hidden="true" className={styles.index}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{item?.title ?? project.title}</span>
                  <Plus aria-hidden="true" strokeWidth={1.5} />
                </button>
              </h3>
              <div id={panelId} className={styles.details} aria-hidden={!expanded} inert={!expanded}>
                <div>
                  {item && (
                    <div className={styles.preview}>
                      {expanded && <ProjectStage item={item} reduced={reduced} />}
                    </div>
                  )}
                  <div className={styles.copy}>
                    <p>
                      {item?.copy ?? project.subTitle}{" "}
                      {project.caseStudyId === "wild-route" && <em>In progress.</em>}
                    </p>
                    <Link href={project.link} aria-label={"View " + project.title + " case study"}>
                      View case study <ArrowUpRight size={16} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
      <div className={styles.footer}>
        <button
          type="button"
          aria-expanded={legacyOpen}
          aria-controls="legacy-project-list"
          data-testid="legacy-projects-toggle"
          onClick={() => setLegacyOpen(!legacyOpen)}
        >
          Legacy projects <Plus aria-hidden="true" size={16} />
        </button>
        <a href="https://github.com/TheMarcellVarga?tab=repositories" target="_blank" rel="noreferrer">
          GitHub <ArrowUpRight aria-hidden="true" size={16} />
        </a>
      </div>
      <div id="legacy-project-list" className={styles.archive} hidden={!legacyOpen}>
        {legacyOpen &&
          archive.map((project) => (
            <Link key={project.link} href={project.link}>
              {project.title} <ArrowUpRight aria-hidden="true" size={16} />
            </Link>
          ))}
      </div>
    </div>
  );
}
