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
    label: "Focus", height: 992, title: "A break that fits the moment",
    body: "Feeling scattered with two minutes to spare? Focusin suggests writing your next task in seven words or fewer. You can start early or ask for another idea.",
    image: "/images/focusin/loop-focus.webp", alt: "Coral planet beside 16:42 remaining. Scattered and two minutes are selected for Seven-Word Restart.",
  },
  {
    label: "Break due", height: 992, title: "A reminder you can act on",
    body: "When time runs out, the countdown gives way to “Break due”. Here, choosing Tired brings up Window Breath. The menu bar still signals the break during quiet hours or when notifications are off.",
    image: "/images/focusin/loop-due.webp", alt: "Amber planet beside Break due. Window Breath suggests looking into the distance and taking five slow breaths.",
  },
  {
    label: "Break", height: 704, title: "Room for the instruction",
    body: "Once you start, the choices collapse into one line. The instruction grows while the timer stays put. Finish, skip or let the time run out and the next focus interval starts automatically.",
    image: "/images/focusin/loop-reset.webp", alt: "Window Breath in dark mode with 1:23 left, a locked two-minute selection, Finish Break and Skip.",
  },
] as const;

const scenarios = [
  { label: "After sleep", result: "On wake, Focusin checks the saved deadline and switches to break due if the interval elapsed." },
  { label: "Notifications denied", result: "The menu bar and popover still show break due. Settings offers a way to restore permission." },
  { label: "Preferences changed", result: "The current activity and deadline stay fixed. The new filter applies to the next suggestion." },
  { label: "No activity", result: "When a break is due, Start Focus lets you resume work. You can also retry loading the catalog or change the activity filters." },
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
            <PageIntro eyebrow="Project / Case study" title={<span className="title-accent">Focusin</span>} description="A Mac menu bar timer that suggests one small thing to do with the time you have." />
            <figure className="aperture-hero">
              <Image src="/images/focusin/focusin-loop-hero.webp" alt="Focusin’s native popover moving from a focus interval to an active micro-break, in light and dark appearance" width={2048} height={1280} sizes="(max-width: 1280px) 100vw, 1280px" preload />
              <figcaption>Window Breath before and during a break. Native SwiftUI development preview, December 2026.</figcaption>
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
                <figcaption>{stage.label} · Local macOS build with sample timer data.</figcaption>
              </figure>
              <div className="aperture-screen-copy" aria-live="polite" aria-atomic="true">
                <h3>{stage.title}</h3><p>{stage.body}</p>
              </div>
            </div>
          </section>

          <section id="focusin-updates" className="pb-[var(--section-space)]">
            <h2 className="section-heading mb-7">Designing for a glance</h2>
            <div className="focusin-refinements">
              <article><h3>One orbit per interval</h3><p>I borrowed the coral ring from the app icon and turned it into a planet. A moon traces the interval. With Reduce Motion on, the moon stays still and the digits keep time.</p></article>
              <article><h3>Five faces, one suggestion</h3><p>I paired each expression with a word and underlined the selection so color alone never carries the choice. Focusin checks your filters, mood and available time against 21 activities stored on your Mac.</p></article>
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
                <li><h4>Local persistence</h4><p>Preferences and same-day activity history stay on your Mac. No account is required.</p></li>
              </ol>
              <div className="aperture-release">
                <div><h4>Verification</h4><p><strong>Local build verified</strong> with native view checks. A temporary Swift runner passed all 61 test cases.</p></div>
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
