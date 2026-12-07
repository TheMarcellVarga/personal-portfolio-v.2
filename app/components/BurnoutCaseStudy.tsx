"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";
import { caseStudies } from "../data/case-studies";
import { projects } from "../data/projects";
import { PortfolioShell } from "./PortfolioShell";
import { PageIntro } from "./PageIntro";
import { OtherWorks } from "./OtherWorks";
import styles from "./BurnoutCaseStudy.module.css";

const source = "https://github.com/TheMarcellVarga/burnout3-ios";
const baseline = "b4cd396f5536f5bcaf33d5e3a6e624c01709abf5";
const controllerCapture = "/images/burnout3/xbox-hybrid-controls-20261023.webp";
const proofUrl = `${source}/blob/${baseline}/ios/OPTIMIZATION.md`;
const screens = [
  {
    label: "Game menu", image: "/images/burnout3/xbox-pause-menu-20261023.webp",
    title: "Open iOS settings from the game",
    body: "I added IOS SETTINGS to the original menu so players can reach native preferences without losing the game’s Quit confirmation.",
    caption: "Original pause menu with IOS SETTINGS inserted before Quit",
  },
  {
    label: "iOS settings", image: "/images/burnout3/xbox-settings-20261023.webp",
    title: "Keep four touch preferences",
    body: "Build 9 showed display and touch settings together. The current source keeps four touch preferences and visibly disables enhanced display options, leaving output at 640 × 480 (4:3).",
    caption: "Native iOS settings with display and touch preferences and a Launcher action",
  },
  {
    label: "Resume game", image: "/images/burnout3/xbox-resume-launcher-20261023.webp",
    title: "Return to the same race",
    body: "The GPU and audio pause while the runtime stays in memory. Settings, Launcher and Background each own a separate hold so closing one screen can’t resume a game still paused by another.",
    caption: "Native launcher offering Resume game while the current session is paused",
  },
] as const;

export default function BurnoutCaseStudy() {
  const [activeScreen, setActiveScreen] = useState(0);
  const screen = screens[activeScreen];
  const project = projects.find(item => item.caseStudyId === "burnout3-ios")!;
  const record = caseStudies["burnout3-ios"];

  return (
    <PortfolioShell className={`case-study-page aperture-case ${styles.case}`} activeSection="Work" backLink={{ href: "/#work", label: "Back to work" }}>
      <main id="main-content" className="portfolio-main page-gutter">
        <div className="portfolio-container">
          <section aria-label="Project introduction">
            <PageIntro eyebrow="Side project / iOS port" title={<>Burnout 3: <span className="title-accent">Takedown</span> for iOS</>} description="A console racer, adapted for the way a phone is held." />
            <figure className={styles.heroCapture} data-recorded-game-frame data-native-controller-capture>
              <a href={controllerCapture} target="_blank" rel="noreferrer" aria-label="Open full-size iPhone gameplay capture (opens in a new tab)" className="case-image-link block rounded-[var(--panel-radius)]">
                <Image src={controllerCapture} alt="Xbox-based Burnout 3 running on iPhone with the actual faint steering stick and GAS, BRAKE, BOOST, CRASH, LOOK and VIEW controls" width={2796} height={1290} sizes="(max-width: 1280px) 90vw, 1280px" preload />
              </a>
              <figcaption>Historical full-screen iPhone 15 Pro Max capture · Xbox-based build 10 · 23 October 2026 · actual native touch controls visible.</figcaption>
            </figure>
            <p className={styles.currentStatus} data-current-build-scope><strong>Local source · 5 November 2026.</strong> Gameplay is disabled by default while a HUD defect and device checks remain open. This source was built locally and was not installed on the phone.</p>
            <dl className="aperture-meta">
              <div><dt>My contribution</dt><dd>iOS port + interaction engineering</dd></div>
              <div><dt>Test device</dt><dd>iPhone 15 Pro Max · 2026</dd></div>
              <div><dt>Experience</dt><dd data-case-study-status="burnout3-ios">{project.status} · experimental</dd></div>
            </dl>
            <a href={`${source}/tree/main`} target="_blank" rel="noreferrer" className="portfolio-button">Explore the source <ArrowUpRight size={16} aria-hidden="true" /></a>
          </section>

          <nav aria-label="Case study sections" className="aperture-section-nav">
            <a href="#burnout-interaction">Touch controls</a><a href="#burnout-session">Settings and resume</a><a href="#burnout-performance">Frame pacing</a><a href="#burnout-engineering">Port and verification</a>
          </nav>

          <section id="burnout-interaction" className={`portfolio-section ${styles.interaction}`} data-case-study-evidence="burnout3-ios">
            <h2 className="section-heading">Touch controls</h2>
            <ol className={styles.decisions}>
              <li><h3>Neutral steering on touch-down</h3><p>Touching off-center leaves steering neutral until you drag. Lifting clears the input immediately. Only the visible knob springs back.</p></li>
              <li><h3>Gas and boost under one thumb</h3><p>Sliding from GAS to BOOST keeps acceleration held while another finger steers. Controls brighten under touch so they stay faint over the road at rest.</p></li>
            </ol>
          </section>

          <section id="burnout-session" className="pb-[var(--section-space)]">
            <h2 className="section-heading mb-7">Settings and resume</h2>
            <div role="group" aria-label="Recorded iOS session screens" className="aperture-selector">
              {screens.map((item, index) => <button key={item.label} type="button" aria-pressed={activeScreen === index} aria-controls="burnout-session-screen" onClick={() => setActiveScreen(index)}>{item.label}</button>)}
            </div>
            <div id="burnout-session-screen" className={styles.preset}>
              <figure>
                <a href={screen.image} target="_blank" rel="noreferrer" aria-label={`Open full-size ${screen.label} capture (opens in a new tab)`} className={`case-image-link block ${styles.raceFrame}`}>
                  <Image src={screen.image} alt={screen.caption} width={2796} height={1290} sizes="(max-width: 767px) 90vw, 760px" />
                </a>
                <figcaption>{screen.caption} · iPhone build 9, 23 October 2026.</figcaption>
              </figure>
              <div className={styles.presetCopy} aria-live="polite" aria-atomic="true">
                <h3>{screen.title}</h3><p>{screen.body}</p>
              </div>
            </div>
            <p className={styles.currentStatus}><strong>Import validation.</strong> The launcher stages and verifies all 716 files before installation. A failed import preserves existing game files and saves.</p>
          </section>

          <section id="burnout-performance" className={`pb-[var(--section-space)] ${styles.interaction}`}>
            <div>
              <h2 className="section-heading">Frame pacing on iPhone</h2>
              <p className="aperture-section-lead">I reduced the default pacing spin lead from 8 ms to 4 ms after measuring CPU time and guest-frame timing.</p>
            </div>
            <div className={styles.presetCopy}>
              <table className={styles.measurement}>
                <caption>23 October · short main-menu experiment · iPhone 15 Pro Max</caption>
                <thead><tr><th scope="col">Pacing spin lead</th><th scope="col">Mean CPU*</th><th scope="col">Flip p95</th></tr></thead>
                <tbody><tr><th scope="row">8 ms</th><td>76.92%</td><td>16.760 ms</td></tr><tr><th scope="row">4 ms</th><td>52.98%</td><td>16.744 ms</td></tr></tbody>
              </table>
              <p className={styles.measurementNote}>*Whole-process CPU as a percentage of one core. Five five-second windows per setting, sequential runs on a warm phone in Fair/Serious thermal states. The recent guest-flip p95 is not an optical display measurement.</p>
              <p>A 1 ms lead produced less consistent timing. A separate 155-second race sample recorded 59.9–60.1 Metal presentations per second. Complete races and sustained thermals remain open.</p>
              <a className={styles.textLink} href={proofUrl} target="_blank" rel="noreferrer">Read the measurement scope <ArrowUpRight size={15} aria-hidden="true" /></a>
            </div>
          </section>

          <section id="burnout-engineering" className="pb-[var(--section-space)]">
            <div className="dark-panel aperture-engineering">
              <h2 className="section-heading text-white">The Xbox port on iOS</h2>
              <p className="aperture-engineering-lead">I moved the project from the original PS2 experiment to Takedawn and xboxrecomp, adapting the Metal renderer, memory layout and window lifecycle for iOS.</p>
              <a className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm text-white underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white" href={`${source}/tree/ps2-legacy`} target="_blank" rel="noreferrer">Explore the PS2 origin <ArrowUpRight size={15} aria-hidden="true" /></a>
              <ol className="aperture-architecture" aria-label="Native port architecture">
                <li><h3>Xbox game + upstream</h3><p>The player supplies the supported USA release. Pinned Takedawn, xboxrecomp and SDL revisions make the build inputs inspectable.</p><ArrowRight aria-hidden="true" /></li>
                <li><h3>iOS runtime + Metal</h3><p>ARM64 code, sandbox-backed memory aliases, case-folded Xbox paths and scene-backed windows feed the direct Metal presenter.</p><ArrowRight aria-hidden="true" /></li>
                <li><h3>The phone experience</h3><p>UIKit controls, validated imports, persistent preferences and independently owned session holds connect the game to the launcher.</p></li>
              </ol>
              <p className="aperture-engineering-lead">The 5 November Release build passed seven host suites and UIKit checks for import validation and disabled controls.</p>
              <details className="aperture-evidence-details">
                <summary>Verification, limitations and credits<ChevronDown size={18} aria-hidden="true" /></summary>
                <div className="aperture-evidence-expanded">
                  <div><h4>Recorded verification</h4><ul>{record.verification.map(item => <li key={item}>{item}</li>)}</ul></div>
                  <div><h4>Still experimental</h4><ul>{record.limitations.map(item => <li key={item}>{item}</li>)}</ul></div>
                </div>
                <p className={styles.credits}>Current implementation built on <a href="https://github.com/xenophobentx/takedawn" target="_blank" rel="noreferrer">Takedawn</a> and <a href="https://github.com/xenophobentx/xboxrecomp" target="_blank" rel="noreferrer">xboxrecomp</a>. The earlier PS2 work built on <a href="https://github.com/danielgomesvieira2000/burnout3-pc" target="_blank" rel="noreferrer">burnout3-pc</a>. Burnout 3: Takedown is the Criterion Games / Electronic Arts title. Historical source baseline <a href={`${source}/tree/${baseline}`} target="_blank" rel="noreferrer">b4cd396 · 27 October 2026</a>. The 5 November checks cover local, uncommitted source. The phone captures and benchmarks are from October.</p>
              </details>
            </div>
          </section>
          <OtherWorks currentProjectTitle={project.title} />
        </div>
      </main>
    </PortfolioShell>
  );
}
