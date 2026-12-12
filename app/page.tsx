"use client";

import {
  startTransition,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
  type MotionValue,
} from "framer-motion";
import { useClientReducedMotion } from "./hooks/useClientReducedMotion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Accessibility,
  ArrowRight,
  Blocks,
  ArrowUpRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MousePointer2,
  PanelsTopLeft,
  FileSearch,
  FlaskConical,
  GitPullRequest,
  ScanSearch,
} from "lucide-react";
import { SiD3Dotjs, SiFigma, SiReact, SiTypescript } from "react-icons/si";
import Header from "./header";
import Footer from "./footer";
import { history, type HistoryItem } from "./data/history";
import { resume } from "./data/resume";
import { ProjectShowcase } from "./components/ProjectShowcase";
import { SectionLabel } from "./components/SectionLabel";
import { HomeIntro } from "./components/HomeIntro";
import { PageBackground } from "./components/PageBackground";
import { HeroCanvasBackdrop } from "./components/HeroCanvasBackdrop";
import { ExpertiseJourney } from "./components/ExpertiseJourney";
import { ExpertiseVisual } from "./components/ExpertiseVisual";
import { SplitTextReveal } from "./components/SplitTextReveal";

gsap.registerPlugin(ScrollTrigger);

const introduction =
  "I’m based in Singapore, where I design and build apps for the web, Mac and iPhone. Two of my biggest interests, investing and travel, inspired my latest projects.";

const principlesStatement =
  "I start with the decision someone needs to make. Then I design the interaction and build the software behind it.";

const PRINCIPLES_REVEAL_END = 0.74;

const darkSectionPanelClassName =
  "dark-panel";

const contactLinkClassName =
  "group flex min-h-12 w-full items-center justify-between gap-3 rounded-[1.35rem] bg-white/7 px-4 py-3 text-white/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.18)] transition duration-300 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white md:gap-4 md:px-5 md:py-3.5";
const contactLinkLabelClassName =
  "min-w-0 break-words font-label text-[0.72rem] font-medium uppercase leading-6 tracking-[0.08em] text-white/80 [overflow-wrap:anywhere] sm:tracking-[0.16em]";


// Flip to true when the case studies need to be temporarily covered again.
const SHOW_CASE_STUDY_RESTRUCTURING_NOTICE = false;

const expertiseAreas = [
  {
    title: "Designing interactions",
    kind: "ux",
    description:
      "How much attention should a break reminder ask for? I designed Focusin to suggest one short activity right from the Mac menu bar.",
    tools: [
      { label: "Figma", icon: SiFigma },
      { label: "Interaction design", icon: MousePointer2 },
      { label: "Prototyping", icon: PanelsTopLeft },
      { label: "WCAG", icon: Accessibility },
    ],
  },
  {
    title: "Building interfaces",
    kind: "frontend",
    description:
      "In Aperture, I want to know how recent a price is before I use it. I built the interface to show when the data was last updated and when a source is unavailable.",
    tools: [
      { label: resume.skillGroups[0].items[0], icon: SiReact },
      { label: resume.skillGroups[0].items[1], icon: SiTypescript },
      { label: resume.skillGroups[0].items[3], icon: SiD3Dotjs },
      { label: resume.skillGroups[1].items[0], icon: Blocks },
    ],
  },
  {
    title: "Working with AI",
    kind: "ai",
    description:
      "I use AI to explore ideas and look for edge cases. In Wild Route, I kept route generation rule-based so I could reproduce a trip and test changes against it.",
    tools: [
      { label: "Research", icon: FileSearch },
      { label: "Prototyping", icon: FlaskConical },
      { label: "Code review", icon: GitPullRequest },
      { label: "Testing", icon: ScanSearch },
    ],
  },
] as const;

function ExpertiseArea({ area, progress }: { area: (typeof expertiseAreas)[number]; progress: MotionValue<number> }) {
  const frontend = area.kind === "frontend";
  const supporting = area.kind === "ai";
  const layout = frontend
    ? "border-custom-blue/14 py-8 lg:grid-cols-[1.15fr_0.85fr] lg:py-12"
    : supporting
      ? "border-custom-blue/20 py-8 lg:grid-cols-2"
      : "border-[var(--title-accent)] py-8 lg:grid-cols-[0.85fr_1.15fr] lg:py-10";

  return (
    <li id={`capability-${area.kind}`} data-expertise-area={area.kind} className="relative min-w-0 scroll-mt-32">
      <div className={`expertise-row relative flex flex-col gap-6 border-t lg:grid lg:items-center lg:gap-20 ${layout}`}>
        <div data-expertise-copy className={`order-1 min-w-0 ${frontend ? "lg:order-2" : ""}`}>
          <h3 className={`max-w-[19ch] font-display font-medium leading-[1.04] tracking-[-0.025em] text-custom-blue ${supporting ? "text-[1.75rem] sm:text-[2rem] lg:text-[2.25rem]" : "text-[clamp(2.25rem,3.5vw,3rem)]"}`}>
            {area.title}
          </h3>
          <p className="mt-4 text-base leading-7 text-custom-blue/68 sm:text-lg">{area.description}</p>
          <ul
            aria-label={`Tools and methods for ${area.title}`}
            className="mt-6 flex flex-wrap gap-x-5 gap-y-3 font-label text-[0.75rem] font-medium leading-5 text-custom-blue lg:mt-8"
          >
            {area.tools.map(({ label, icon: Icon }) => (
              <li key={label} className="inline-flex items-center gap-2.5 whitespace-nowrap">
                <Icon aria-hidden="true" focusable="false" className="h-[1.125rem] w-[1.125rem] shrink-0 text-custom-blue/75" />
                <span>{label}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className={`order-2 min-w-0 ${frontend ? "lg:order-1" : ""}`}>
          <ExpertiseVisual kind={area.kind} progress={progress} />
        </div>
      </div>
    </li>
  );
}

function CapabilitiesSection() {
  const shouldReduceMotion = useClientReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const uxProgress = useMotionValue(0);
  const frontendProgress = useMotionValue(0);
  const aiProgress = useMotionValue(0);
  const sceneProgress = { ux: uxProgress, frontend: frontendProgress, ai: aiProgress };

  return (
    <section
      id="process"
      ref={sectionRef}
      data-scroll-anchor="process"
      className="portfolio-container portfolio-section relative"
    >
      <div className="mb-10 max-w-5xl sm:mb-16">
        <SplitTextReveal
          as="h2"
          text="How I think and build."
          accentText="build."
          animate={!shouldReduceMotion}
          triggerOnView
          className="section-heading"
        />
      </div>
      <ul aria-label="Specialties and technologies" className="relative min-w-0">
        <ExpertiseJourney sectionRef={sectionRef} uxProgress={uxProgress} frontendProgress={frontendProgress} aiProgress={aiProgress} />
        {expertiseAreas.map(area => <ExpertiseArea key={area.title} area={area} progress={sceneProgress[area.kind]} />)}
      </ul>
    </section>
  );
}

function HeroDynamicBackdrop({
}) {
  return (
    <div
      aria-hidden="true"
      className="hero-dynamic-field pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[#06111c]" />
      <div className="absolute inset-0 bg-[linear-gradient(118deg,rgba(5,10,18,0.98)_0%,rgba(8,18,29,0.94)_28%,rgba(16,39,56,0.84)_56%,rgba(72,104,122,0.82)_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_22%,rgba(255,255,255,0.08),transparent_18%),radial-gradient(circle_at_72%_24%,rgba(76,207,255,0.14),transparent_18%),radial-gradient(circle_at_84%_66%,rgba(255,224,182,0.08),transparent_24%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,8,14,0.16)_0%,rgba(4,8,14,0.04)_40%,rgba(4,8,14,0.28)_100%)]" />
      <HeroCanvasBackdrop />
    </div>
  );
}

function fadeInUp(delay = 0) {
  return {
    initial: { opacity: 0, y: 28 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: {
      duration: 0.8,
      delay,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  };
}

function readIntroAlreadySeen() {
  if (typeof window === "undefined") return false;

  try {
    if (window.sessionStorage?.getItem("mv-home-intro") === "1") {
      return true;
    }
  } catch {
    // Some embedded/private browser contexts can block sessionStorage.
  }

  if (document.documentElement.dataset.homeIntro === "0") {
    return true;
  }

  return document.cookie.includes("mv-home-intro-seen=1");
}

function HistoryItemComponent({ item, index }: { item: HistoryItem; index: number }) {
  return (
    <article
      id={`history-item-${index}`}
      className="relative border-t border-custom-blue/20 py-9 sm:py-12"
    >
      <p className="font-label text-[0.68rem] font-medium uppercase tracking-[0.16em] text-[var(--title-accent)]">
        {item.time.start} – {item.time.end || "Present"}
      </p>
      <h3 className="mt-5 text-balance font-display text-[clamp(1.8rem,3vw,2.85rem)] font-medium leading-[1.05] tracking-[-0.04em]">
        {item.jobTitle}
      </h3>
      <p className="mt-2 text-lg text-custom-blue/80">{item.company}</p>
      <div className="mt-5 max-w-[58ch] space-y-3 text-base leading-7 text-custom-blue/75">
        {item.description.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </div>
      <p className="mt-6 text-sm leading-6 text-custom-blue/70">{item.skills.join("  /  ")}</p>
    </article>
  );
}

function scrollToId(id: string, reducedMotion: boolean) {
  const section = document.getElementById(id);

  if (id === "about" && section) {
    const rect = section.getBoundingClientRect();
    const scrollableDistance = Math.max(
      section.offsetHeight - window.innerHeight,
      0,
    );

    window.scrollTo({
      top: Math.max(0, window.scrollY + rect.top + scrollableDistance * PRINCIPLES_REVEAL_END),
      behavior: reducedMotion ? "auto" : "smooth",
    });
    return;
  }

  const element =
    document.querySelector<HTMLElement>(`[data-scroll-anchor="${id}"]`) ??
    section;
  if (!element) return;

  const rect = element.getBoundingClientRect();
  const targetTop =
    window.scrollY +
    rect.top -
    (id === "work" ? 96 : Math.max((window.innerHeight - rect.height) / 2, 96));

  window.scrollTo({
    top: Math.max(0, targetTop),
    behavior: reducedMotion ? "auto" : "smooth",
  });
}

function CaseStudyRestructuringNotice() {
  const noticeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const content = noticeRef.current?.parentElement?.querySelector<HTMLElement>(
      "[data-case-study-content]",
    );
    if (!content) return;

    content.setAttribute("inert", "");
    return () => content.removeAttribute("inert");
  }, []);

  return (
    <div
      ref={noticeRef}
      aria-label="Case studies under restructuring"
      data-testid="case-study-restructuring-notice"
      role="note"
      className="pointer-events-auto absolute inset-0 z-20 flex items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0 bg-[#f3ede5]/58 backdrop-blur-[2px]" />
      <div className="relative flex w-[calc(100%+6rem)] -rotate-[6deg] items-center justify-center border-y border-custom-blue/20 bg-custom-blue px-8 py-5 text-center shadow-[0_20px_60px_rgba(17,27,40,0.18)] sm:py-7">
        <div className="flex flex-col items-center gap-2">
          <span className="font-case-study whitespace-nowrap text-[clamp(1.75rem,7vw,6.2rem)] font-medium leading-none tracking-[-0.055em] text-[#f3ede5]">
            Case studies under restructuring
          </span>
          <span className="font-label text-[0.62rem] font-medium uppercase tracking-[0.18em] text-[#f3ede5]/72 sm:text-[0.7rem]">
            Back shortly. In the meantime, {" "}
            <Link
              href="/#contact"
              className="pointer-events-auto underline decoration-[#f3ede5]/45 underline-offset-4 transition-colors hover:text-white hover:decoration-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-custom-blue"
            >
              contact me
            </Link>
            .
          </span>
        </div>
      </div>
    </div>
  );
}

export default function Page() {
  const [isOpen, setIsOpen] = useState(false);
  const [footerHover, setFooterHover] = useState(false);
  const [typedText, setTypedText] = useState("");
  const [introStage, setIntroStage] = useState<
    "checking" | "playing" | "exiting" | "done"
  >("checking");
  const [introPlayedThisVisit, setIntroPlayedThisVisit] = useState(true);
  const [shouldAnimateHeaderBrand, setShouldAnimateHeaderBrand] =
    useState(false);
  const [hasMounted, setHasMounted] = useState(false);
  const shouldReduceMotion = useClientReducedMotion();
  const enableScrollMotion = hasMounted && !shouldReduceMotion;
  const headerLogoRef = useRef<HTMLSpanElement>(null);
  const mainStageRef = useRef<HTMLDivElement>(null);
  const heroIntroAnimationStartedRef = useRef(false);

  const heroRef = useRef<HTMLElement>(null);
  const principlesRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setHasMounted(true);
    });

    return () => window.cancelAnimationFrame(frame);
  }, []);

  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const smoothHeroProgress = useSpring(heroProgress, {
    damping: 34,
    stiffness: 220,
    mass: 0.24,
    restDelta: 0.001,
  });
  const heroCopyY = useTransform(smoothHeroProgress, [0, 1], [0, -36]);
  const heroPillsY = useTransform(smoothHeroProgress, [0, 1], [0, -18]);
  const heroCardsY = useTransform(smoothHeroProgress, [0, 1], [0, -28]);
  const heroCopyOpacity = useTransform(smoothHeroProgress, [0, 0.85], [1, 0.58]);
  const portraitY = useTransform(smoothHeroProgress, [0, 1], [0, -80]);
  const portraitScale = useTransform(smoothHeroProgress, [0, 1], [1, 0.965]);
  const liquidProgress = useTransform(smoothHeroProgress, [0.08, 0.55], [0, 1]);
  const liquidRise = useTransform(liquidProgress, [0, 1], [240, -148]);
  const { scrollYProgress: principlesProgress } = useScroll({
    target: principlesRef,
    offset: ["start start", "end end"],
  });
  const principlesRevealEnd = PRINCIPLES_REVEAL_END;
  const principlesOpacity = useTransform(
    principlesProgress,
    [0, 0.12, 0.74, 0.86, 0.95, 1],
    [0, 1, 1, 0.88, 0.32, 0],
  );
  const principlesScale = useTransform(
    principlesProgress,
    [0, 0.18, 0.74, 0.86, 1],
    [0.92, 1, 1, 0.99, 0.92],
  );
  const principlesY = useTransform(
    principlesProgress,
    [0, 0.2, 0.74, 0.86, 1],
    [36, 0, 0, -8, -72],
  );
  const principlesGlow = useTransform(principlesProgress, [0, 1], [0, 0.5]);

  const [isCompactViewport, setIsCompactViewport] = useState(false);
  useEffect(() => {
    const check = () => setIsCompactViewport(window.innerWidth < 1024);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    if (!shouldReduceMotion) return;

    const frame = window.requestAnimationFrame(() => {
      setTypedText(principlesStatement);
    });

    return () => window.cancelAnimationFrame(frame);
  }, [shouldReduceMotion]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const frame = window.requestAnimationFrame(() => {
      if (shouldReduceMotion) {
        setIntroStage("done");
        setIntroPlayedThisVisit(false);
        setShouldAnimateHeaderBrand(true);
        return;
      }

      const alreadySeen = Boolean(window.location.hash) || readIntroAlreadySeen();
      setIntroPlayedThisVisit(!alreadySeen);
      setIntroStage(alreadySeen ? "done" : "playing");
      if (alreadySeen) {
        setShouldAnimateHeaderBrand(true);
      }
    });

    return () => window.cancelAnimationFrame(frame);
  }, [shouldReduceMotion]);

  const finishIntro = useCallback(() => {
    try {
      window.sessionStorage?.setItem("mv-home-intro", "1");
    } catch {
      // The cookie set by HomeIntro still preserves the short-lived intro state.
    }
    setShouldAnimateHeaderBrand(true);
    setIntroStage("done");
  }, []);

  const startIntroExit = useCallback(() => {
    setIntroStage("exiting");
  }, []);

  useEffect(() => {
    if (introStage === "checking" || introStage === "done") return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [introStage]);

  useMotionValueEvent(principlesProgress, "change", (value) => {
    if (shouldReduceMotion) return;

    const revealProgress = Math.min(value / principlesRevealEnd, 1);
    const nextLength = Math.round(revealProgress * principlesStatement.length);
    const nextText = principlesStatement.slice(0, nextLength);

    startTransition(() => {
      setTypedText((current) => (current === nextText ? current : nextText));
    });
  });

  const scrollHome = useCallback(() => {
    window.scrollTo({
      top: 0,
      behavior: shouldReduceMotion ? "auto" : "smooth",
    });
  }, [shouldReduceMotion]);

  const scrollProcess = useCallback(() => {
    scrollToId("process", shouldReduceMotion);
  }, [shouldReduceMotion]);

  const scrollWork = useCallback(() => {
    scrollToId("work", shouldReduceMotion);
  }, [shouldReduceMotion]);

  const scrollContact = useCallback(() => {
    scrollToId("contact", shouldReduceMotion);
  }, [shouldReduceMotion]);

  const [activeSection, setActiveSection] = useState("Intro");

  useEffect(() => {
    const sectionIds = ["hero", "process", "work", "contact"];
    const sectionMap: Record<string, string> = {
      hero: "Intro",
      process: "Approach",
      work: "Work",
      contact: "Contact",
    };

    const updateActiveSection = () => {
      const readingLine = window.innerHeight * 0.45;
      const activeId = [...sectionIds]
        .reverse()
        .find((id) => {
          const element = document.getElementById(id);
          if (!element) return false;

          const { top, bottom } = element.getBoundingClientRect();
          return top <= readingLine && bottom > readingLine;
        });

      if (activeId) {
        setActiveSection(sectionMap[activeId]);
      }
    };

    // A single observer avoids callback-order races when adjacent sections overlap.
    const observer = new IntersectionObserver(updateActiveSection, {
      threshold: 0,
      rootMargin: "-45% 0px -54% 0px",
    });

    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    updateActiveSection();
    window.addEventListener("resize", updateActiveSection);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const edgeThreshold = 72;
    let animationFrameId = 0;

    const updateBottomState = () => {
      const doc = document.documentElement;
      const nearTop = window.scrollY <= edgeThreshold;
      const nearBottom =
        window.innerHeight + window.scrollY >= doc.scrollHeight - edgeThreshold;

      if (nearTop) {
        setActiveSection("Intro");
      } else if (nearBottom) {
        setActiveSection("Contact");
      }

      animationFrameId = 0;
    };

    const onScroll = () => {
      if (animationFrameId) return;
      animationFrameId = window.requestAnimationFrame(updateBottomState);
    };

    updateBottomState();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", updateBottomState);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", updateBottomState);
      if (animationFrameId) {
        window.cancelAnimationFrame(animationFrameId);
      }
    };
  }, []);

  useEffect(() => {
    if (introStage !== "done") return;
    if (typeof window === "undefined") return;

    const hash = window.location.hash;
    if (hash) {
      const id = hash.replace("#", "");
      const timer = setTimeout(() => {
        if (id === "hero") {
          scrollHome();
        } else {
          scrollToId(id, shouldReduceMotion);
        }
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [introStage, shouldReduceMotion, scrollHome]);

  useLayoutEffect(() => {
    const stage = mainStageRef.current;
    if (!stage || shouldReduceMotion) return;
    const badgeTargets = Array.from(
      stage.querySelectorAll<HTMLElement>("[data-hero-badge]"),
    );
    const badgeLabelTargets = Array.from(
      stage.querySelectorAll<HTMLElement>("[data-hero-badge-label]"),
    );
    const copyTargets = Array.from(
      stage.querySelectorAll<HTMLElement>("[data-hero-copy]"),
    );
    const ctaGroups = Array.from(
      stage.querySelectorAll<HTMLElement>("[data-hero-cta-group]"),
    );
    const allTargets = [
      ...copyTargets,
      ...ctaGroups,
    ];

    gsap.set(stage, { opacity: 1, y: 0 });

    if (introStage !== "exiting" && introStage !== "done") {
      gsap.set(badgeTargets, {
        autoAlpha: 0,
        clipPath: "inset(0 100% 0 0 round 999px)",
        y: 6,
      });
      gsap.set(badgeLabelTargets, {
        autoAlpha: 0,
        x: -10,
      });
      gsap.set(allTargets, {
        autoAlpha: 0,
        y: 18,
      });
      return;
    }

    if (heroIntroAnimationStartedRef.current) return;
    heroIntroAnimationStartedRef.current = true;

    // Keep the page ready underneath the intro and animate only its hero
    // contents as the intro starts to exit.
    gsap.set(badgeTargets, {
      autoAlpha: 0,
      clipPath: "inset(0 100% 0 0 round 999px)",
      y: 6,
    });
    gsap.set(badgeLabelTargets, {
      autoAlpha: 0,
      x: -10,
    });
    gsap.set(allTargets, {
      autoAlpha: 0,
      y: 18,
    });

    let timeline: gsap.core.Timeline | null = null;
    const startDelay = window.setTimeout(() => {
      timeline = gsap.timeline({
        defaults: {
          ease: "power4.out",
        },
      });

      if (badgeTargets.length) {
        timeline.fromTo(
          badgeTargets,
          {
            autoAlpha: 1,
            clipPath: "inset(0 100% 0 0 round 999px)",
            y: 6,
          },
          {
            autoAlpha: 1,
            clipPath: "inset(0 0% 0 0 round 999px)",
            y: 0,
            duration: 0.7,
            stagger: 0.08,
            clearProps: "opacity,visibility,clipPath,transform",
          },
          0.12,
        );
      }
      if (badgeLabelTargets.length) {
        timeline.fromTo(
          badgeLabelTargets,
          {
            autoAlpha: 0,
            x: -10,
          },
          {
            autoAlpha: 1,
            x: 0,
            duration: 0.42,
            stagger: 0.08,
            clearProps: "opacity,visibility,transform",
          },
          0.28,
        );
      }
      if (copyTargets.length) {
        timeline.fromTo(
          copyTargets,
          {
            autoAlpha: 0,
            y: 16,
          },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.58,
            stagger: 0.08,
            clearProps: "opacity,visibility,transform",
          },
          0.18,
        );
      }
      if (ctaGroups.length) {
        timeline.fromTo(
          ctaGroups,
          {
            autoAlpha: 0,
            y: 16,
          },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.56,
            clearProps: "opacity,visibility,transform",
          },
          0.24,
        );
      }
    }, 80);

    return () => {
      window.clearTimeout(startDelay);
      timeline?.kill();

      // The intro can finish before the staggered badge reveal completes.
      // Clear the interrupted animation state so the pill keeps its full width.
      if (introStage === "exiting") {
        gsap.set(badgeTargets, {
          clearProps: "opacity,visibility,clipPath,transform",
        });
        gsap.set(badgeLabelTargets, {
          clearProps: "opacity,visibility,transform",
        });
        gsap.set(allTargets, {
          clearProps: "opacity,visibility,transform",
        });
      }
    };
  }, [introStage, shouldReduceMotion]);


  const introIsVisible = introStage !== "done";
  const introHasCompleted = introStage === "done";
  const introHeaderMuted = introStage !== "done";
  const revealHeroTitle = introStage === "exiting" || introStage === "done";
  const principlesDisplayText =
    isCompactViewport || shouldReduceMotion ? principlesStatement : typedText;

  const [historyActiveIndex, setHistoryActiveIndex] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const centeredEntry = entries.find((entry) => entry.isIntersecting);
        if (!centeredEntry) return;

        const nextIndex = Number(
          (centeredEntry.target as HTMLElement).dataset.historyIndex,
        );
        if (Number.isInteger(nextIndex)) setHistoryActiveIndex(nextIndex);
      },
      { rootMargin: "-42% 0px -42% 0px", threshold: 0 },
    );

    history.forEach((_, index) => {
      const element = document.getElementById(`history-item-${index}`);
      if (element) {
        element.dataset.historyIndex = String(index);
        observer.observe(element);
      }
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div className="relative">
      <PageBackground />

      <div
        className={`${introHeaderMuted ? "pointer-events-none opacity-25" : "opacity-100"} home-intro-header`}
        aria-hidden={introHeaderMuted}
        inert={introHeaderMuted ? true : undefined}
      >
        <Header
          isOpen={isOpen}
          setIsOpen={setIsOpen}
          scrollToHome={scrollHome}
          scrollToProcess={scrollProcess}
          scrollToWork={scrollWork}
          scrollToContact={scrollContact}
          activeSection={activeSection}
          logoRef={headerLogoRef}
          revealBrand={introHasCompleted}
          animateBrand={introHasCompleted && shouldAnimateHeaderBrand}
        />
      </div>

      <div
        ref={mainStageRef}
        className={`home-intro-stage ${
          introIsVisible ? "pointer-events-none" : ""
        } ${enableScrollMotion ? "hero-motion-ready" : ""}`}
        aria-hidden={introIsVisible}
        inert={introIsVisible ? true : undefined}
      >
        <main className="page-gutter relative z-10 pb-8 pt-0 sm:px-6 sm:pb-12 lg:px-10">
          <section
            id="hero"
            ref={heroRef}
            className="isolate relative left-1/2 z-20 min-h-0 w-screen sm:min-h-[100dvh] -translate-x-1/2 overflow-x-clip overflow-y-visible"
          >
            <div className="absolute inset-0 bg-[#06111c]" />
            <HeroDynamicBackdrop />
            <div className="absolute inset-0 z-10 bg-[linear-gradient(180deg,rgba(4,9,15,0.92)_0%,rgba(4,9,15,0.82)_36%,rgba(4,9,15,0.04)_78%)] lg:bg-[linear-gradient(90deg,rgba(4,9,15,0.98)_0%,rgba(4,9,15,0.9)_30%,rgba(4,9,15,0.26)_52%,rgba(4,9,15,0.18)_72%,rgba(4,9,15,0.08)_100%)]" />

            <div className="relative z-30 mx-auto w-full max-w-7xl pt-28 sm:pt-32 lg:hidden">
              <div className="page-gutter sm:px-10">
                <div data-hero-badge className="home-intro-fold mb-7 inline-flex rounded-full bg-white/10 px-4 py-2 [transform-origin:left_center]">
                  <span data-hero-badge-label className="font-label text-[0.625rem] font-medium uppercase tracking-[0.2em] text-white/90">
                    UX & Frontend Engineer
                  </span>
                </div>
                <div className="home-intro-fold [transform-origin:bottom]">
                  <SplitTextReveal
                    as="h1"
                    text="Marcell Varga"
                    animate={revealHeroTitle && !shouldReduceMotion}
                    visible={revealHeroTitle}
                    delay={0.08}
                    className="max-w-[6.6ch] font-display text-[clamp(3.6rem,16vw,6rem)] font-semibold leading-[0.95] tracking-[-0.03em] text-white"
                  />
                  <div data-hero-copy className="mt-6 max-w-[30rem]">
                    <p className="text-base leading-7 text-white/90 sm:text-lg sm:leading-8">
                      {introduction}
                    </p>
                  </div>
                </div>
                <div data-hero-cta-group className="home-intro-fold mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 [transform-origin:bottom] max-[360px]:gap-x-3">
                  <button
                    onClick={scrollWork}
                    data-cursor-label="View work"
                    className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-white px-5 py-3 text-sm font-medium text-custom-blue transition hover:bg-white/92 active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white max-[360px]:gap-1 max-[360px]:px-2.5"
                  >
                    Selected work
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <a
                    href="/MarcellVargaResume2026.pdf"
                    download="Marcell Varga CV.pdf"
                    data-cursor-label="Download CV"
                    className="inline-flex min-h-12 items-center gap-2 text-sm font-medium text-white/90 transition hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                  >
                    Download CV
                    <Download className="h-4 w-4 shrink-0" />
                  </a>
                </div>
              </div>
              <div className="home-intro-fold relative mt-8 flex h-[23rem] w-full items-end justify-center overflow-hidden sm:h-[30rem] [transform-origin:bottom]">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_60%_70%,rgba(76,207,255,0.12),transparent_70%)]" />
                <Image
                  src="/images/personalpageprofilealt.webp"
                  alt="Portrait of Marcell Varga"
                  width={1210}
                  height={1777}
                  sizes="(max-width: 639px) 80vw, (max-width: 1023px) 60vw, 0px"
                  priority
                  className="pointer-events-none relative h-full w-auto max-w-none object-contain object-bottom drop-shadow-[0_24px_60px_rgba(0,0,0,0.3)]"
                />
              </div>
            </div>

            <div className="relative z-30 mx-auto hidden min-h-[100dvh] w-full max-w-7xl items-center px-6 pb-10 pt-24 sm:px-10 sm:pb-14 lg:flex lg:px-14 lg:pb-16 lg:pt-32">
              <div className="max-w-[36rem]">
                <motion.div
                  style={enableScrollMotion ? { y: heroPillsY } : undefined}
                  className="hero-scroll-layer mb-7 flex flex-wrap gap-3"
                >
                  <div data-hero-badge className="home-intro-fold inline-flex overflow-hidden rounded-full bg-white/10 px-4 py-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_16px_40px_rgba(0,0,0,0.18)_opacity-60] backdrop-blur-xl [transform-origin:left_center]">
                    <span data-hero-badge-label className="font-label block text-[0.66rem] font-medium uppercase tracking-[0.28em] text-white/90">
                      UX & Frontend Engineer
                    </span>
                  </div>
                </motion.div>

                <motion.div
                  style={
                    enableScrollMotion
                      ? { y: heroCopyY, opacity: heroCopyOpacity }
                      : undefined
                  }
                  className="hero-scroll-layer space-y-6"
                >
                  <div className="home-intro-fold space-y-6 [transform-origin:bottom]">
                    <SplitTextReveal
                      as="h1"
                      text="Marcell Varga"
                      animate={revealHeroTitle && !shouldReduceMotion}
                      visible={revealHeroTitle}
                      delay={0.08}
                      className="max-w-[6.6ch] font-display text-[3.35rem] font-semibold leading-[0.95] tracking-[-0.02em] text-white sm:text-[4.5rem] md:text-[5.3rem] lg:text-[clamp(5.4rem,min(8.2vw,13dvh),7.5rem)]"
                    />
                    <div data-hero-copy>
                      <p className="max-w-[min(41vw,32rem)] text-[1.02rem] leading-7 text-white/90 sm:text-[1.08rem] sm:leading-8">
                        {introduction}
                      </p>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  style={enableScrollMotion ? { y: heroCardsY } : undefined}
                  className="hero-scroll-layer mt-10"
                >
                  <div className="home-intro-fold flex flex-col gap-4 [transform-origin:bottom] sm:flex-row sm:items-center sm:gap-6">
                  <div data-hero-cta-group className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
                    <button
                      onClick={scrollWork}
                      data-cursor-label="View work"
                      className="relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full bg-white px-6 py-3 text-sm font-medium text-custom-blue shadow-[0_20px_60px_rgba(0,0,0,0.28),inset_0_1px_0_rgba(255,255,255,0.9)] outline-none transition duration-300 hover:bg-white/92 active:scale-[0.985] focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#06111c]"
                    >
                      <span>Selected work</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                    <a
                      href="/MarcellVargaResume2026.pdf"
                      download="Marcell Varga CV.pdf"
                      data-cursor-label="Download CV"
                      className="inline-flex items-center gap-3 rounded-full bg-white/10 px-6 py-3 text-sm font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.16)_opacity-60] outline-none transition duration-300 hover:bg-white/14 focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#06111c]"
                    >
                      <span className="relative z-10">Download CV</span>
                      <Download className="relative z-10 h-4 w-4" />
                    </a>
                    </div>
                  </div>
                </motion.div>
              </div>

              <motion.div
                style={enableScrollMotion ? { y: portraitY, scale: portraitScale } : undefined}
                className="hero-scroll-layer pointer-events-none absolute inset-y-0 right-[-24vw] z-20 flex items-end sm:right-[-12vw] lg:right-[1vw] xl:right-[2vw]"
              >
                <motion.div className="hero-scroll-layer relative flex h-[72svh] min-h-[32rem] w-[min(104vw,46rem)] items-end justify-end sm:h-[78svh] sm:w-[min(88vw,42rem)] lg:h-[min(84svh,58vw)] lg:w-[44rem] xl:h-[min(86svh,56vw)] xl:w-[50rem]">
                  <div className="relative flex h-full w-full items-end justify-end">
                    <div className="absolute inset-x-[12%] bottom-[4%] h-[16%] rounded-full bg-[radial-gradient(circle,_rgba(0,0,0,0.42)_0%,_transparent_72%)] blur-2xl" />
                    <div className="absolute inset-y-[8%] left-[10%] w-px bg-[linear-gradient(180deg,transparent,rgba(255,255,255,0.16),transparent)]" />
                    <Image
                      src="/images/personalpageprofilealt.webp"
                      alt="Portrait of Marcell Varga"
                      width={1210}
                      height={1777}
                      priority
                      className="relative z-10 h-full w-auto max-w-none object-contain object-bottom drop-shadow-[0_40px_120px_rgba(0,0,0,0.34)]"
                    />
                  </div>
                </motion.div>
              </motion.div>
            </div>

            <motion.div
              aria-hidden="true"
              style={
                enableScrollMotion
                  ? {
                      y: liquidRise,
                      opacity: introStage === "done" ? 1 : 0,
                    }
                  : { opacity: introStage === "done" ? 1 : 0 }
              }
              className="hero-scroll-layer pointer-events-none absolute inset-x-0 bottom-[-17rem] z-40 hidden h-[34rem] overflow-hidden sm:bottom-[-21rem] sm:h-[38rem] md:block"
            >
              <div className="absolute inset-x-0 bottom-0 h-[22rem] overflow-hidden rounded-t-[44%] [mask-image:linear-gradient(to_bottom,black_0%,black_65%,transparent_100%)] sm:h-[26rem] lg:inset-x-[-10%]">
                {/* Keep the rising mask aligned with the fixed page surface underneath. */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(76,207,255,0.16),_transparent_28%),radial-gradient(circle_at_20%_70%,_rgba(255,153,102,0.16),_transparent_34%),radial-gradient(circle_at_85%_18%,_rgba(17,27,40,0.12),_transparent_24%),linear-gradient(180deg,_#f8f1e8_0%,_#f6efe5_46%,_#fff8f1_100%)] [background-attachment:fixed]" />
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(76,207,255,0.10),_transparent_28%),radial-gradient(circle_at_20%_70%,_rgba(255,153,102,0.08),_transparent_34%)] [background-attachment:fixed]" />
              </div>
            </motion.div>
          </section>

          <section
            id="about"
            ref={principlesRef}
            className="isolate relative z-30 mx-auto mt-8 w-full max-w-7xl sm:mt-12 lg:-mt-12 lg:h-[260vh]"
          >
            <div className="lg:sticky lg:top-16 lg:flex lg:h-[calc(100dvh-8rem)] lg:items-center xl:top-24 xl:h-[calc(100dvh-12rem)]">
                <motion.div
                  data-scroll-anchor="about"
                  style={
                    enableScrollMotion && !isCompactViewport
                      ? { opacity: principlesOpacity, scale: principlesScale, y: principlesY }
                      : undefined
                  }
                  className={`${darkSectionPanelClassName} mx-auto flex h-auto w-full max-w-5xl flex-col px-6 py-8 sm:min-h-[28rem] sm:p-8 lg:h-[min(40rem,calc(100dvh-8rem))] lg:min-h-0 lg:bg-[#071726]/92 lg:p-12 xl:h-[min(40rem,calc(100dvh-12rem))]`}
              >
                <div className="flex h-full flex-col justify-between gap-8">
                  <div>
                    <SectionLabel index="01" label="Principles" tone="light" />
                    <motion.div
                      style={
                        enableScrollMotion && !isCompactViewport
                          ? { opacity: principlesGlow }
                          : undefined
                      }
                      className="mb-8 h-px w-full bg-[linear-gradient(90deg,rgba(76,216,255,0.85),rgba(76,216,255,0.02))]"
                    />
                    <p
                      className="max-w-4xl font-display text-[clamp(1.5rem,6.5vw,4.6rem)] leading-[1.18] tracking-[-0.02em] !text-[#f8fbff] sm:leading-[1.08] lg:text-[min(4.6rem,8dvh)]"
                      style={{
                        color: "#f8fbff",
                        WebkitTextFillColor: "#f8fbff",
                        textShadow: "0 1px 0 rgba(255,255,255,0.06)",
                      }}
                    >
                      {principlesDisplayText}
                      {!isCompactViewport && !shouldReduceMotion &&
                        typedText.length > 0 &&
                        typedText.length < principlesStatement.length && (
                        <span className="ml-1 inline-block animate-pulse text-[#67d9ff]">
                          |
                        </span>
                      )}
                    </p>
                  </div>
                  <div className="mt-10 hidden items-center justify-between gap-4 lg:flex">
                    <div
                      className={`${isCompactViewport ? "hidden lg:flex" : "flex"} items-center gap-2 text-sm text-white/58`}
                      aria-hidden="true"
                    >
                      <div className="flex items-center gap-1">
                        {Array.from({ length: 6 }).map((_, i) => {
                          const progress = shouldReduceMotion
                            ? 1
                            : Math.max(
                                0,
                                Math.min(1, typedText.length / principlesStatement.length)
                              );
                          const activeDots = Math.round(progress * 6);
                          return (
                            <span
                              key={i}
                              className={`inline-block h-2 w-2 rounded-full transition-all duration-300 ${
                                i < activeDots
                                  ? "bg-[#67d9ff] scale-70 opacity-60"
                                  : "bg-[#67d9ff]/20 scale-40 opacity-60"
                              }`}
                            />
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </section>

          <CapabilitiesSection />

          <section
            id="work"
            className="portfolio-container portfolio-section relative"
          >
            <div data-scroll-anchor="work" className="mb-8">
              <div className="max-w-2xl">
                <SectionLabel index="03" label="Selected Work" />
                <SplitTextReveal
                  as="h2"
                  text="Products I’ve built."
                  accentText="built."
                  animate={!shouldReduceMotion}
                  triggerOnView
                  className="mt-6 font-display text-[clamp(2.3rem,10vw,5.4rem)] leading-[1.02] tracking-[-0.04em] text-custom-blue sm:mt-8 sm:leading-[0.9]"
                />
              </div>
            </div>

            <div className="relative">
              {SHOW_CASE_STUDY_RESTRUCTURING_NOTICE && <CaseStudyRestructuringNotice />}

              <ProjectShowcase reduced={shouldReduceMotion} />
            </div>
          </section>

          <section
            id="trajectory"
            className="relative mx-auto mt-10 w-full max-w-7xl sm:mt-16"
          >
            <div className="pointer-events-none absolute left-1/2 top-8 h-[40rem] w-[min(48rem,90vw)] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,_rgba(103,217,255,0.14)_0%,_rgba(103,217,255,0.04)_40%,_transparent_75%)] blur-3xl" />
            
            <div className="relative grid gap-6 sm:gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
              {/* Sticky Left Content */}
              <div className="lg:sticky lg:top-32 lg:h-fit lg:pt-4">
                <SectionLabel index="04" label="Background" />
                <div className="mt-8 space-y-6">
                  <div className="space-y-5">
                    <h2 className="font-display text-[clamp(2.5rem,6.1vw,5rem)] leading-[0.96] sm:leading-[0.9] tracking-[-0.045em] text-custom-blue">
                      How I got <span className="title-accent">here.</span>
                    </h2>
                    <p className="max-w-md text-base leading-7 text-custom-blue/75">
                      My first UX job was designing tools for indoor maps. Back then,
                      I handed prototypes to developers. Today I build the interfaces
                      myself and work on the APIs behind them.
                    </p>
                  </div>
                  <Link
                    href="/about"
                    className="group inline-flex items-center gap-2 font-label text-[0.72rem] font-medium uppercase tracking-[0.16em] text-custom-blue/72 outline-none transition-colors duration-300 hover:text-custom-blue focus-visible:text-custom-blue focus-visible:underline focus-visible:underline-offset-4"
                  >
                    About me
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>

                  <div className="mt-10 hidden flex-col gap-6 lg:flex">
                    <div className="relative flex flex-col gap-3">
                      {history.map((item, idx) => (
                        <div 
                          key={`nav-${idx}`}
                          className="group relative flex items-center gap-6 py-2 transition-colors duration-300"
                        >
                          <div
                            className={`relative z-10 inline-block h-2.5 w-2.5 rounded-full transition-all duration-300 ${
                              historyActiveIndex === idx
                                ? "bg-[var(--title-accent)]"
                                : "bg-custom-blue/20"
                            }`}
                          />
                          <button
                            onClick={() => {
                              const el = document.getElementById(`history-item-${idx}`);
                              el?.scrollIntoView({ behavior: shouldReduceMotion ? 'instant' : 'smooth', block: 'center' });
                            }}
                            className="font-label text-left text-[0.7rem] font-medium uppercase tracking-[0.16em] transition-all duration-300"
                            style={{
                              opacity: historyActiveIndex === idx ? 1 : 0.72,
                              color: historyActiveIndex === idx ? "var(--title-accent)" : "var(--color-custom-blue)",
                            }}
                          >
                            {item.company}
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Scrolling History List */}
              <div className="relative lg:pt-4">
                {history.map((item, index) => (
                  <HistoryItemComponent
                    key={`${item.company}-${item.time.start}`}
                    item={item}
                    index={index}
                  />
                ))}
              </div>
            </div>
          </section>

          <section
            id="contact"
            className="mx-auto mt-20 flex w-full max-w-7xl items-start md:mt-28 md:min-h-[calc(100dvh-12rem)] md:items-center md:py-10 lg:mt-36 lg:min-h-[calc(100dvh-10rem)]"
            onMouseEnter={() => setFooterHover(true)}
            onMouseLeave={() => setFooterHover(false)}
          >
            <motion.div
              data-scroll-anchor="contact"
              {...fadeInUp(0.06)}
              className={`${darkSectionPanelClassName} relative mx-auto flex w-full max-w-5xl items-start px-6 py-8 md:min-h-[28rem] md:items-center md:p-8`}
            >
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(72,205,255,0.26),_transparent_26%),linear-gradient(135deg,rgba(255,255,255,0.06),transparent_55%)]" />
              <div className="relative grid w-full min-w-0 grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-8">
                <div>
                  <SectionLabel index="05" label="Contact" tone="light" />
                  <h2 className="font-display text-[clamp(3rem,14vw,5rem)] font-medium leading-[1.05] tracking-[-0.03em] text-white">
                    Say hi!
                  </h2>
                  <p className="mt-5 max-w-2xl text-base leading-7 text-white/80 sm:text-[1.05rem] sm:leading-8">
                    I’d like to hear about roles where I can work with customers,
                    shape product decisions and stay close to the engineering.
                    I’m especially interested in enterprise software and financial technology.
                  </p>
                </div>
                <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-3 self-end">
                  <a
                    href="mailto:themarcellvarga@gmail.com"
                    data-cursor-label="Send email"
                    className={contactLinkClassName}
                  >
                    <span className="flex min-w-0 flex-1 items-center gap-3">
                      <Mail aria-hidden="true" className="h-5 w-5 shrink-0 text-[#67d9ff]" />
                      <span className={contactLinkLabelClassName}>
                        themarcellvarga<wbr />@gmail.com
                      </span>
                    </span>
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/marcellvarga/"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor-label="Open LinkedIn"
                    className={contactLinkClassName}
                  >
                    <span className="flex min-w-0 items-center gap-3">
                      <Linkedin aria-hidden="true" className="h-5 w-5 shrink-0 text-[#67d9ff]" />
                      <span className={contactLinkLabelClassName}>LinkedIn</span>
                    </span>
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                  <a
                    href="https://github.com/TheMarcellVarga"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor-label="Open GitHub"
                    className={contactLinkClassName}
                  >
                    <span className="flex min-w-0 items-center gap-3">
                      <Github aria-hidden="true" className="h-5 w-5 shrink-0 text-[#67d9ff]" />
                      <span className={contactLinkLabelClassName}>GitHub</span>
                    </span>
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </div>
            </motion.div>
          </section>
        </main>

        <Footer isHover={footerHover} />
      </div>

      {introIsVisible && (
        <HomeIntro onExitStart={startIntroExit} onComplete={finishIntro} />
      )}

    </div>
  );
}
