"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { caseStudies } from "../data/case-studies";
import { projects } from "../data/projects";
import { PortfolioShell } from "./PortfolioShell";
import { PageIntro } from "./PageIntro";
import { OtherWorks } from "./OtherWorks";

const stages = [
  {
    label: "Focus", height: 934, title: "Set up a break in the menu bar",
    body: "The popover shows how much focus time is left. Choose how you feel and how long you can step away to get one suggested activity.",
    image: "/images/focusin/loop-focus.webp", alt: "Focusin focusing popover with state and duration selectors and a recommended micro-break",
  },
  {
    label: "Break due", height: 932, title: "Offer one activity when time is up",
    body: "Start Break opens the suggestion. The popover still updates when notifications are denied or quiet hours are on.",
    image: "/images/focusin/loop-due.webp", alt: "Historical Focusin break-due interface before the November simplification",
  },
  {
    label: "Break", height: 1018, title: "Keep the activity fixed",
    body: "The current build locks state and duration during a break. Finish Break or Skip starts the next focus interval.",
    image: "/images/focusin/loop-reset.webp", alt: "Historical dark Focusin break interface with the former progress display and Done action",
  },
] as const;

const scenarios = [
  { label: "After sleep", result: "On wake, Focusin checks the saved deadline and switches to break due if the interval elapsed." },
  { label: "Notifications denied", result: "The menu bar and popover still show break due. Settings offers a way to restore permission." },
  { label: "Preferences changed", result: "The current activity and deadline stay fixed. The new filter applies to the next suggestion." },
  { label: "No activity", result: "Start Break is disabled. Start Focus replaces shuffle so you can resume work while the catalog or filters are fixed." },
  { label: "Activity removed", result: "Focusin returns to break due instead of substituting a different activity mid-break." },
] as const;

export default function FocusinCaseStudy() {
  const [activeStage, setActiveStage] = useState(0);
  const [activeScenario, setActiveScenario] = useState(0);
  const stage = stages[activeStage];
  const scenario = scenarios[activeScenario];
  const record = caseStudies.focusin;
  const project = projects.find(item => item.caseStudyId === "focusin")!;

  return (
    <PortfolioShell className="case-study-page aperture-case focusin-case" activeSection="Work" backLink={{ href: "/#work", label: "Back to work" }}>
      <main id="main-content" className="portfolio-main page-gutter">
        <div className="portfolio-container">
          <section aria-label="Project introduction" className="focusin-introduction">
            <PageIntro eyebrow="Project / Case study" title={<span className="title-accent">Focusin</span>} description="A macOS menu bar timer that suggests one short activity when it’s time for a break." />
            <figure className="aperture-hero">
              <Image src="/images/focusin/focusin-loop-hero.webp" alt="Focusin’s native popover moving from a focus interval to an active micro-break, in light and dark appearance" width={2400} height={1350} sizes="(max-width: 1280px) 100vw, 1280px" preload />
              <figcaption>September 2026 engineering captures. These predate the November simplification.</figcaption>
            </figure>
            <dl className="aperture-meta">
              <div><dt>Role</dt><dd>Product design + native macOS engineering</dd></div>
              <div><dt>Platform</dt><dd>macOS 14+ · SwiftUI + AppKit</dd></div>
              <div><dt>Status</dt><dd data-case-study-status="focusin">{project.status}</dd></div>
            </dl>
          </section>

          <nav aria-label="Case study sections" className="aperture-section-nav">
            <a href="#focusin-product">The focus and break loop</a><a href="#focusin-engineering">Recovery and testing</a>
          </nav>

          <section id="focusin-product" className="portfolio-section" data-case-study-evidence="focusin">
            <h2 className="section-heading mb-7">The focus and break loop</h2>
            <div role="group" aria-label="Focusin walkthrough stages" className="aperture-selector">
              {stages.map((item, index) => <button key={item.label} type="button" aria-pressed={activeStage === index} aria-controls="focusin-screen" onClick={() => setActiveStage(index)}>{item.label}</button>)}
            </div>
            <div id="focusin-screen" className="aperture-walkthrough focusin-walkthrough">
              <figure>
                <a href={stage.image} target="_blank" rel="noreferrer" aria-label={`Open full-size ${stage.label} image (opens in a new tab)`} className="case-image-link focusin-capture-stage">
                  <Image src={stage.image} alt={stage.alt} width={768} height={stage.height} sizes="(max-width: 767px) 90vw, 420px" className="focusin-capture" />
                </a>
                <figcaption>September interface. The notes describe the November build.</figcaption>
              </figure>
              <div className="aperture-screen-copy" aria-live="polite" aria-atomic="true">
                <h3>{stage.title}</h3><p>{stage.body}</p>
              </div>
            </div>
          </section>

          <section id="focusin-updates" className="pb-[var(--section-space)]">
            <h2 className="section-heading mb-7">November interface changes</h2>
            <div className="focusin-refinements">
              <article><h3>One status in the popover</h3><p>I removed the duplicate status, restart control and progress display shown in the older captures.</p></article>
              <article><h3>Reminders in Settings</h3><p>Notification setup lives in Settings. Launch at login is disabled in local builds.</p></article>
            </div>
          </section>

          <section id="focusin-engineering" className="pb-[var(--section-space)]">
            <h2 className="section-heading mb-7">Recovery and testing</h2>
            <div className="focusin-recovery">
              <div role="group" aria-label="Recovery scenarios" className="aperture-selector focusin-scenarios">
                {scenarios.map((item, index) => <button key={item.label} type="button" aria-pressed={activeScenario === index} aria-controls="focusin-recovery-result" onClick={() => setActiveScenario(index)}>{item.label}</button>)}
              </div>
              <div id="focusin-recovery-result" className="focusin-recovery-result" aria-live="polite" aria-atomic="true">
                <h3>{scenario.label}</h3>
                <p>{scenario.result}</p>
              </div>
            </div>
            <div className="dark-panel aperture-engineering">
              <h3>How the timer survives sleep</h3>
              <ol className="aperture-architecture" aria-label="Focusin application responsibilities">
                <li><h4>Native interface</h4><p>SwiftUI renders the popover. AppKit reports desktop lifecycle events.</p><ArrowRight aria-hidden="true" /></li>
                <li><h4>One state owner</h4><p>A MainActor store compares the time with saved deadlines and restores the current activity.</p><ArrowRight aria-hidden="true" /></li>
                <li><h4>Local persistence</h4><p>Codable settings and daily history; 21 bundled, reviewed activities.</p></li>
              </ol>
              <div className="aperture-release">
                <div><h4>Verification</h4><p><strong>58 deterministic tests passed</strong> alongside local build and native view checks.</p></div>
                <div><h4>Release status</h4><p>The build is local. Signed integrations, physical accessibility checks and the planned beta remain open.</p></div>
              </div>
              <details className="aperture-evidence-details">
                <summary>Verification evidence and release boundaries<ChevronDown size={18} aria-hidden="true" /></summary>
                <div className="aperture-evidence-expanded"><div><h4>Recorded checks</h4><ul>{record.verification.map(item => <li key={item}>{item}</li>)}</ul></div><div><h4>Still open</h4><ul>{record.limitations.map(item => <li key={item}>{item}</li>)}</ul></div></div>
              </details>
            </div>
          </section>
          <OtherWorks currentProjectTitle={project.title} />
        </div>
      </main>
    </PortfolioShell>
  );
}
