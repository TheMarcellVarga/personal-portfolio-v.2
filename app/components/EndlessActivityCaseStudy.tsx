"use client";

import styles from "./EndlessActivityCaseStudy.module.css";
import Image from "next/image";
import { useState } from "react";
import { ArrowRight, ChevronDown, Moon, Sun, Type } from "lucide-react";
import { motion } from "framer-motion";
import { caseStudies } from "../data/case-studies";
import { captures, heroScreens, media } from "../data/endless-activity";
import { projects } from "../data/projects";
import { useClientReducedMotion } from "../hooks/useClientReducedMotion";
import { PortfolioShell } from "./PortfolioShell";
import { PageIntro } from "./PageIntro";
import { OtherWorks } from "./OtherWorks";

const screens = [
  {
    label: "Discover", file: "01-discover.png", large: "05-discover-accessibility.png",
    alt: "Endless Activity Discover deck with a realistic activity and visible save and skip controls",
    title: "What fits in ten minutes?",
    body: "I put a time limit at the top of the deck so you can narrow the choices without leaving the card. Swipe right to save, left to skip, or use the buttons below.",
    accessible: "At the largest text size, a category name could take two lines before the idea even appeared. I moved the title to the top and hid the print. Save and Skip stay in reach as the card scrolls.",
  },
  {
    label: "Details", file: "02-activity-detail.png", large: "06-detail-accessibility.png",
    alt: "Activity details in a native sheet with a Save for later button",
    title: "From an idea to a first step",
    body: "The card helps you decide. Tap it when you want to know what to bring or where to start. The sheet keeps Save for later within reach as you scroll through the steps.",
    accessible: "The sheet starts with the title and summary at the requested text size. Instructions scroll underneath, with the save action anchored at the bottom.",
  },
  {
    label: "Saved", file: "03-saved.png", large: "07-saved-accessibility.png",
    alt: "Endless Activity saved activity collection",
    title: "A familiar way back",
    body: "The illustration travels with the idea into Saved. The app records the choice before the card leaves the screen, so even an immediate relaunch keeps it in Saved.",
    accessible: "Long uppercase categories broke across lines. I put the activity first, switched the category to mixed case and stacked time, cost and energy below it.",
  },
  {
    label: "Preferences", file: "04-preferences.png", large: "08-preferences-accessibility.png",
    alt: "Preferences with a maximum duration picker and activity filters",
    title: "One time limit in two places",
    body: "Discover and Preferences share the same duration. Clearing it leaves your cost, energy, setting, company and category choices in place.",
    accessible: "The selected value moves below its label when the pair needs more room. Each filter still opens from the full row.",
  },
] as const;

export default function EndlessActivityCaseStudy() {
  const [activeScreen, setActiveScreen] = useState(0);
  const [mode, setMode] = useState<keyof typeof captures>("light");
  const [largeText, setLargeText] = useState(false);
  const { device, width, height } = captures[mode];
  const reducedMotion = useClientReducedMotion();
  const screen = screens[activeScreen];
  const source = `${media}/${mode}/${largeText ? screen.large : screen.file}`;
  const project = projects.find(item => item.caseStudyId === "endless-activity")!;
  const record = caseStudies["endless-activity"];

  return (
    <PortfolioShell className="case-study-page aperture-case endless-case" activeSection="Work" backLink={{ href: "/#work", label: "Back to work" }}>
      <main id="main-content" className="portfolio-main page-gutter">
        <div className={`portfolio-container ${styles.story}`}>
          <section aria-label="Project introduction" className="endless-introduction">
            <PageIntro eyebrow="Project / Case study" title={<>Endless <span className="title-accent">Activity</span></>} description="I built an offline iPhone deck for the moment you have time to spare and no idea what to do. Each swipe starts with one illustrated suggestion." />
            <figure className="endless-hero">
              <div className="dark-panel endless-hero-stage">
                {heroScreens.map((item, index) => (
                  <div className={`endless-device endless-hero-device endless-device-${index}`} key={item.mode + item.file}>
                    <Image src={`${media}/${item.mode}/${item.file}`} alt={index === 1 ? screens[0].alt : ""} width={captures[item.mode].width} height={captures[item.mode].height} sizes="(max-width: 767px) 240px, 280px" loading={index === 1 ? "eager" : "lazy"} fetchPriority={index === 1 ? "high" : "auto"} />
                  </div>
                ))}
              </div>
              <figcaption>Discover and Saved on iOS 27.3. Simulator captures from 19 December 2026.</figcaption>
            </figure>
            <dl className="aperture-meta">
              <div><dt>My role</dt><dd>Product design + native iOS engineering</dd></div>
              <div><dt>Built with</dt><dd>SwiftUI · Swift · bundled JSON</dd></div>
              <div><dt>Experience</dt><dd data-case-study-status="endless-activity">{project.status}</dd></div>
            </dl>
          </section>

          <nav aria-label="Case study sections" className="aperture-section-nav">
            <a href="#endless-product">Explore the app</a><a href="#endless-tour">Watch the tour</a><a href="#endless-engineering">Ranking and testing</a>
          </nav>

          <section id="endless-product" className="portfolio-section" data-case-study-evidence="endless-activity">
            <h2 className="section-heading mb-7">Discover, save and filter</h2>
            <div className={styles.toolbar}>
              <div role="group" aria-label="Endless Activity walkthrough stages" className={styles.stages}>
                {screens.map((item, index) => (
                  <button key={item.label} type="button" aria-pressed={activeScreen === index}
                    aria-controls="endless-screen" onClick={() => setActiveScreen(index)}>
                    {item.label}
                  </button>
                ))}
              </div>
              <div className={styles.settings}>
                <div role="group" aria-label="Simulator appearance" className={styles.appearance}>
                  {(["light", "dark"] as const).map(value => (
                    <button type="button" key={value} aria-pressed={mode === value}
                      aria-controls="endless-screen" onClick={() => setMode(value)}>
                      {value === "light" ? <Sun aria-hidden size={16} /> : <Moon aria-hidden size={16} />}
                      {value === "light" ? "Light" : "Dark"}
                    </button>
                  ))}
                </div>
                <button type="button" aria-pressed={largeText} aria-controls="endless-screen"
                  onClick={() => setLargeText(current => !current)}>
                  <Type aria-hidden size={16} />
                  Largest text
                </button>
              </div>
            </div>
            <div id="endless-screen" className="endless-walkthrough">
              <figure>
                <div className={styles.capture} data-appearance={mode}>
                  <motion.div className="endless-device" key={source} initial={reducedMotion ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .25 }}>
                    <Image src={source} loading="eager" alt={screen.alt} width={width} height={height} sizes="(max-width: 767px) 240px, 290px" />
                  </motion.div>
                </div>
              </figure>
              <div className="endless-screen-copy" aria-live="polite" aria-atomic="true">
                <h3>{screen.title}</h3>
                <p>{largeText ? screen.accessible : screen.body}</p>
                <p className={styles.caption}>{device} · {mode === "light" ? "Light" : "Dark"} · {largeText ? "Accessibility XXXL" : "Standard text"}</p>
              </div>
            </div>
          </section>

          <section className={styles.prints} aria-labelledby="print-title">
            <div>
              <h2 id="print-title" className="section-heading">Find the coffee cups again</h2>
              <p>The original Saved list relied on titles and small category icons. I wanted someone who remembered the red tablecloth and two cups to find the coffee invitation without remembering its title.</p>
              <p>I paired each of the 50 activities with a print using its catalog ID. I used ImageGen for the illustrations and kept the suggestions hand-curated. The prints add about 6 MB to the source assets and work offline.</p>
            </div>
            <Image src={`${media}/coffee.jpg`} width={551} height={338}
              sizes="(max-width: 767px) 100vw, 58vw"
              alt="Two coffee cups on a red checked tablecloth, the print for a short coffee invitation" />
          </section>

          <section id="endless-tour" className="endless-demo pb-[var(--section-space)]" aria-labelledby="endless-demo-title">
            <div>
              <h2 id="endless-demo-title" className="section-heading">24-second screen tour</h2>
              <p className="mt-4 leading-7 text-custom-blue/75">Follow a coffee invitation from the first card to the saved list. This silent tour combines six simulator screenshots and ends with a second idea in dark mode.</p>
            </div>
            <figure>
              <div className="dark-panel endless-video-stage">
                <video controls playsInline preload="none" poster={`${media}/light/01-discover.png`} aria-label="Endless Activity 24-second screen walkthrough">
                  <source src={`${media}/tour.mp4`} type="video/mp4" />
                  <track kind="captions" src={`${media}/tour.vtt`} srcLang="en" label="English" default />
                  <a href={`${media}/tour.mp4`}>Download the walkthrough</a>
                </video>
              </div>
            </figure>
          </section>

          <section id="endless-engineering" className="pb-[var(--section-space)]">
            <div className="dark-panel aperture-engineering">
              <h2 className="section-heading text-white">Ranking and testing</h2>
              <ol className="aperture-architecture" aria-label="Activity data flow">
                <li><h3>Curated catalog</h3><p>50 bundled activities, decoded and validated before use.</p><ArrowRight aria-hidden="true" /></li>
                <li><h3>Pure ranking</h3><p>Filters remove ineligible activities. Saved categories and tags influence the remaining order.</p><ArrowRight aria-hidden="true" /></li>
                <li><h3>Local state</h3><p>UserDefaults stores saves, skips and filter preferences on the device.</p></li>
              </ol>
              <div className="aperture-release">
                <div><h3>Verification</h3><p><strong>19 unit tests. 13 UI tests.</strong></p><p className="aperture-dark-note">All 32 passed on both simulators on 19 December 2026. Reviewing the screenshots still caught a problem with large text. The updated layouts passed the follow-up checks.</p></div>
                <div><h3>Release status</h3><p>Local MVP. Haptic feel and spoken VoiceOver still need physical-device checks before distribution.</p></div>
              </div>
              <details className="aperture-evidence-details">
                <summary>Engineering evidence and tradeoffs<ChevronDown size={18} aria-hidden="true" /></summary>
                <div className="aperture-evidence-expanded">
                  <div><h4>Recorded checks</h4><ul>{record.verification.map(item => <li key={item}>{item}</li>)}</ul></div>
                  <div><h4>Deliberate tradeoffs</h4><ul><li>Bundling the catalog means new activities require an app update.</li><li>Saves stay on one device without cloud sync.</li><li>Explicit ranking rules make each result reproducible with the same seed and history.</li><li>Simulator tests tell me whether the controls work. They cannot tell me which activities people choose in daily life.</li></ul></div>
                </div>
              </details>
            </div>
          </section>
          <OtherWorks currentProjectTitle={project.title} />
        </div>
      </main>
    </PortfolioShell>
  );
}
