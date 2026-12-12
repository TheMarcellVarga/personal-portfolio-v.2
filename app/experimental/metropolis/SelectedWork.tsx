"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "gsap";
import { ArrowUpRight, Minus, Plus } from "lucide-react";
import { projects, type CaseStudyId } from "../../data/projects";
import s from "./metropolis.module.css";

const copy = {
  aperture: {
    name: "Aperture",
    note: "I built Aperture to research my investments. It brings my holdings, market data and savings goals together and shows how fresh each price is.",
    second: "/images/ai-finance/aperture-markets-current.jpg",
  },
  "wild-route": {
    name: "Wild Route",
    note: "I built a trip planner that turns a rough idea into several routes, with travel times and costs to help you decide where to stop.",
    second: "/images/wild-route/planner-globe-november-2026.jpg",
  },
  focusin: {
    name: "Focusin",
    note: "A Mac menu bar app for short breaks. I kept the interaction simple with a timer and one suggested activity when it runs out.",
    second: "/images/focusin/settings-and-resilience.webp",
  },
  "endless-activity": {
    name: "Endless Activity",
    note: "An iPhone app for the gap between plans. Filter ideas by the time you have, swipe through them and save the ones you like for later.",
    second: "/images/endless-activity/saved-november-2026.png",
  },
} satisfies Partial<Record<CaseStudyId, { name: string; note: string; second: string }>>;

const work = projects.flatMap((project) => {
  const id = project.caseStudyId;
  if (!id || !(id in copy) || project.isListed === false) return [];
  return [{ ...project, ...copy[id as keyof typeof copy], id }];
});

function Preview({ index }: { index: number }) {
  const scene = useRef<HTMLAnchorElement>(null);
  const { name, link, image, second, id } = work[index];
  useEffect(() => {
    const node = scene.current;
    if (!node) return;
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(node.children, {
        opacity: 0,
        y: 60,
        rotationX: -38,
        rotationY: 24,
        z: -180,
        stagger: 0.1,
        ease: "power3.out",
        duration: 0.85,
      });
    });
    return () => media.revert();
  }, []);
  return (
    <Link href={link} ref={scene} className={s.preview} data-id={id} aria-label={`Open ${name} case study`}>
      {[second, image].map((src, i) => (
        <div key={src} className={s.screen}>
          <Image
            alt=""
            src={src}
            width={1440}
            height={850}
            sizes="(max-width:740px) 78vw, 43vw"
            loading={i ? "eager" : "lazy"}
          />
        </div>
      ))}
    </Link>
  );
}

export function SelectedWork() {
  const [current, select] = useState(0);
  const [open, expand] = useState(true);
  return (
    <section id="work" className={s.work}>
      <h2>
        Selected work<span>.</span>
      </h2>
      <div className={s.showcase}>
        <div className={s.rows}>
          {work.map(({ name, note, id, link }, i) => (
            <div className={s.row} key={id}>
              <h3>
                <button
                  aria-expanded={open && current === i}
                  aria-controls={id}
                  onClick={() => {
                    expand(i !== current || !open);
                    select(i);
                  }}
                >
                  {name}
                  {open && current === i ? (
                    <Minus size={24} strokeWidth={1.6} aria-hidden="true" />
                  ) : (
                    <Plus size={24} strokeWidth={1.6} aria-hidden="true" />
                  )}
                </button>
              </h3>
              <div id={id} inert={!open || current !== i} className={s.panel}>
                <div>
                  <p>{note}</p>
                  <Link className={s.textLink} href={link}>
                    View project <ArrowUpRight size={18} />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className={s.stage}>
          <Preview key={current} index={current} />
        </div>
      </div>
    </section>
  );
}
