"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";
import { caseStudies } from "../data/case-studies";
import { apertureDemoUrl } from "../data/case-study-pages";
import { projects } from "../data/projects";
import { PortfolioShell } from "./PortfolioShell";
import { PageIntro } from "./PageIntro";
import { OtherWorks } from "./OtherWorks";

const walkthrough = [
  {
    label: "Markets",
    title: "Put data freshness beside the price.",
    body: "I moved the market table ahead of the map. Asset filters, trend confirmation and freshness sit beside the figures. Country detail loads when requested.",
    image: "/images/ai-finance/aperture-markets-current.jpg",
    width: 1511,
    height: 741,
    alt: "Aperture cross-market monitor showing provider-backed market states, freshness, filters, and research controls",
    caption: "Markets capture from 6 November 2026. Figures are historical.",
  },
  {
    label: "Portfolio",
    title: "Distinguish an empty portfolio from an outage.",
    body: "An empty portfolio lets you add holdings. An outage disables editing and offers a retry. Holdings can feed a goal scenario that assumes zero investment return.",
    image: "/images/ai-finance/aperture-portfolio.jpg",
    width: 1280,
    height: 819,
    alt: "Aperture portfolio illustration showing holdings and allocation",
    caption: "Earlier product illustration with historical ETF values. It illustrates the holdings layout.",
  },
  {
    label: "Learn",
    title: "Track what you’ve studied.",
    body: "The learning record tracks curriculum progress and review practice. It lives alongside markets, holdings and planning in the same workspace.",
    image: "/images/ai-finance/aperture-learn-current.jpg",
    width: 1511,
    height: 741,
    alt: "Aperture education workspace showing an evidence-led curriculum and account-scoped study record",
    caption: "Learn capture from 6 November 2026.",
  },
] as const;

export default function ApertureCaseStudy() {
  const [activeScreen, setActiveScreen] = useState(0);
  const project = projects.find(item => item.caseStudyId === "aperture")!;
  const record = caseStudies.aperture;
  const screen = walkthrough[activeScreen];

  return (
    <PortfolioShell className="case-study-page aperture-case" activeSection="Work" backLink={{ href: "/#work", label: "Back to work" }}>
      <main id="main-content" className="portfolio-main page-gutter">
        <div className="portfolio-container">
          <section id="aperture-product" aria-label="Project introduction and product screens" data-case-study-evidence="aperture">
            <PageIntro
              className="aperture-introduction"
              eyebrow="Independent project / Case study"
              title={<>Aperture Financial <span className="title-accent">Intelligence</span></>}
              description="I built this workspace to research markets, track my holdings and plan savings goals. The challenge was showing when the numbers were current and what to do when data was missing."
            />
            <div role="group" aria-label="Product walkthrough stages" className="aperture-selector aperture-product-selector mt-7">
              {walkthrough.map((item, index) => (
                <button key={item.label} type="button" aria-pressed={activeScreen === index} aria-controls="aperture-screen" onClick={() => setActiveScreen(index)}>
                  {item.label}
                </button>
              ))}
            </div>
            <div id="aperture-screen" className="aperture-walkthrough">
              <figure>
                <a
                  href={screen.image}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Open full-size ${screen.label} image (opens in a new tab)`}
                  className="aperture-screen-frame case-image-link block"
                >
                  <Image src={screen.image} alt={screen.alt} width={screen.width} height={screen.height} sizes="(max-width: 1023px) 90vw, 800px" preload={activeScreen === 0} className="aperture-product-image" />
                </a>
                <figcaption>{screen.caption}</figcaption>
              </figure>
              <div className="max-w-[45ch] pt-3 lg:pt-5" aria-live="polite" aria-atomic="true">
                <h2 className="text-[clamp(1.35rem,2vw,1.75rem)] font-medium leading-tight tracking-[-0.025em]">{screen.title}</h2>
                <p className="mt-3 leading-7 text-custom-blue/75">{screen.body}</p>
              </div>
            </div>
            <dl className="aperture-meta">
              <div><dt>Role</dt><dd>Product design + full-stack engineering</dd></div>
              <div><dt>Year</dt><dd>2026</dd></div>
              <div><dt>Status</dt><dd data-case-study-status="aperture">{project.status}</dd></div>
            </dl>
            <Link href={apertureDemoUrl} target="_blank" rel="noreferrer" className="portfolio-button">
              Visit web preview <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </section>

          <section id="aperture-engineering" className="portfolio-section">
            <div className="dark-panel aperture-engineering">
              <h2 className="section-heading text-white">Data access and verification</h2>
              <ol className="aperture-architecture" aria-label="Application data flow">
                <li><h3>Next.js</h3><p>Renders the workspace and handles same-origin requests.</p><ArrowRight aria-hidden="true" /></li>
                <li><h3>Go</h3><p>Checks ownership, normalizes market data and calculates portfolios and goals.</p><ArrowRight aria-hidden="true" /></li>
                <li><h3>Postgres + private storage</h3><p>Persists holdings, document jobs and human review records.</p></li>
              </ol>
              <div className="aperture-release">
                <div><h3>Verification</h3><p><strong>20 focused checks passed</strong> locally. Integration checks covered portfolio creation, goal calculations and cross-owner access denial.</p></div>
                <div><h3>Public preview</h3><p>Sign in to reach the portfolio service. The private document worker was verified locally. Document research is disabled in the public preview.</p></div>
              </div>
              <details className="aperture-evidence-details">
                <summary>Recorded checks and preview limits<ChevronDown size={18} aria-hidden="true" /></summary>
                <div className="aperture-evidence-expanded">
                  <div><h4>Recorded checks</h4><ul>{record.verification.map(item => <li key={item}>{item}</li>)}</ul></div>
                  <div><h4>Limitations</h4><ul>{record.limitations.map(item => <li key={item}>{item}</li>)}</ul></div>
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
