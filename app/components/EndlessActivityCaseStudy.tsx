"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { motion } from "framer-motion";
import { caseStudies } from "../data/case-studies";
import { projects } from "../data/projects";
import { useClientReducedMotion } from "../hooks/useClientReducedMotion";
import { PortfolioShell } from "./PortfolioShell";
import { PageIntro } from "./PageIntro";
import { OtherWorks } from "./OtherWorks";

const screens = [
  {
    label: "Discover", file: "discover-november-2026.png",
    alt: "Endless Activity Discover deck with a realistic activity and visible save and skip controls",
    title: "Save or skip from the first screen",
    body: "Time, cost and energy help you decide. Swipe right to save or left to skip. Visible buttons and VoiceOver actions offer the same controls.",
  },
  {
    label: "Details", file: "detail-november-2026.png",
    alt: "Endless Activity activity detail sheet with materials, steps, and safety guidance",
    title: "Open the materials and steps",
    body: "A native sheet adds instructions and safety guidance. You can save the idea from the sheet.",
  },
  {
    label: "Saved", file: "saved-november-2026.png",
    alt: "Endless Activity saved activity collection",
    title: "Keep the activity after closing the app",
    body: "Saves are written before the swipe animation finishes, so an immediate relaunch restores the collection.",
  },
  {
    label: "Preferences", file: "preferences-november-2026.png",
    alt: "Endless Activity native preference controls for time, cost, energy, setting, company, and category",
    title: "Filter for the time and energy you have",
    body: "Choose Any to clear one filter group. If the deck runs out, you can relax filters or reset skipped ideas.",
  },
] as const;

export default function EndlessActivityCaseStudy() {
  const [activeScreen, setActiveScreen] = useState(0);
  const reducedMotion = useClientReducedMotion();
  const screen = screens[activeScreen];
  const project = projects.find(item => item.caseStudyId === "endless-activity")!;
  const record = caseStudies["endless-activity"];

  return (
    <PortfolioShell className="case-study-page aperture-case endless-case" activeSection="Work" backLink={{ href: "/#work", label: "Back to work" }}>
      <main id="main-content" className="portfolio-main page-gutter">
        <div className="portfolio-container">
          <section aria-label="Project introduction" className="endless-introduction">
            <PageIntro eyebrow="Project / Case study" title={<>Endless <span className="title-accent">Activity</span></>} description="An offline iPhone app for finding something to do when you have free time and no plan." />
            <figure className="endless-hero">
              <div className="dark-panel endless-hero-stage">
                {[screens[1], screens[0], screens[2]].map((item, index) => (
                  <div className={`endless-device endless-hero-device endless-device-${index}`} key={item.file}>
                    <Image src={`/images/endless-activity/${item.file}`} alt={index === 1 ? item.alt : ""} width={1170} height={2532} sizes="(max-width: 767px) 240px, 280px" preload={index === 1} />
                  </div>
                ))}
              </div>
              <figcaption>Discover, Details and Saved. SwiftUI simulator captures from 5 November 2026.</figcaption>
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
            <div role="group" aria-label="Endless Activity walkthrough stages" className="aperture-selector">
              {screens.map((item, index) => <button key={item.label} type="button" aria-pressed={activeScreen === index} aria-controls="endless-screen" onClick={() => setActiveScreen(index)}>{item.label}</button>)}
            </div>
            <div id="endless-screen" className="endless-walkthrough">
              <figure>
                <div className="endless-capture-stage">
                  <motion.div className="endless-device" key={screen.file} initial={reducedMotion ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .25 }}>
                    <Image src={`/images/endless-activity/${screen.file}`} alt={screen.alt} width={1170} height={2532} sizes="(max-width: 767px) 240px, 290px" />
                  </motion.div>
                </div>
              </figure>
              <div className="endless-screen-copy" aria-live="polite" aria-atomic="true">
                <h3>{screen.title}</h3><p>{screen.body}</p>
              </div>
            </div>
          </section>

          <section id="endless-tour" className="endless-demo pb-[var(--section-space)]" aria-labelledby="endless-demo-title">
            <div>
              <h2 id="endless-demo-title" className="section-heading">24-second screen tour</h2>
              <p className="mt-4 leading-7 text-custom-blue/75">Assembled from four November simulator captures.</p>
            </div>
            <figure>
              <div className="dark-panel endless-video-stage">
                <video controls playsInline preload="none" poster="/images/endless-activity/discover-november-2026.png" aria-label="Endless Activity 24-second screen walkthrough">
                  <source src="/images/endless-activity/endless-activity-tour-november-2026.mp4" type="video/mp4" />
                  <track kind="captions" src="/images/endless-activity/endless-activity-tour-november-2026.vtt" srcLang="en" label="English" default />
                  <a href="/images/endless-activity/endless-activity-tour-november-2026.mp4">Download the walkthrough</a>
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
                <div><h3>Verification</h3><p><strong>17 unit tests. 12 UI tests.</strong></p><p className="aperture-dark-note">Full iPhone 17e suite: 5 November 2026. At the largest text size, metadata stacks and the card scrolls while Save and Skip stay visible.</p></div>
                <div><h3>Release status</h3><p>Local MVP. Haptic feel and spoken VoiceOver still need physical-device checks before distribution.</p></div>
              </div>
              <details className="aperture-evidence-details">
                <summary>Engineering evidence and tradeoffs<ChevronDown size={18} aria-hidden="true" /></summary>
                <div className="aperture-evidence-expanded">
                  <div><h4>Recorded checks</h4><ul>{record.verification.map(item => <li key={item}>{item}</li>)}</ul></div>
                  <div><h4>Deliberate tradeoffs</h4><ul><li>Bundled JSON keeps the app offline; catalog changes require an app update.</li><li>UserDefaults fits small local signals; it provides no cloud sync.</li><li>Rule-based ranking is inspectable; it does not learn a behavioral model.</li><li>Haptic feel and spoken VoiceOver quality still need device-level review.</li></ul></div>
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
