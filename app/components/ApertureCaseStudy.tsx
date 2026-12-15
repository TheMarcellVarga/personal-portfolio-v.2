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

const captures = "/images/ai-finance/december";

const walkthrough = [
  {
    label: "Home",
    title: "Give visitors a reason to explore before signing in.",
    body: "My original homepage showed a photo and asked people to open a private workspace. I replaced the photo with a globe that turns to six financial centres and put a working savings calculator one click away.",
    images: [{ src: `${captures}/Aperture.webp`, width: 1920, height: 1200, alt: "Aperture homepage with Singapore selected on the globe and six local clocks" }],
    caption: "December 2026 web redesign. I drew the globe in Canvas using Natural Earth data. The clocks show local time, not exchange hours.",
  },
  {
    label: "Planner",
    title: "Show what the monthly habit adds up to.",
    body: "Starting with $12,500 and adding $650 a month for ten years leaves a $9,500 gap to a $100,000 goal. I made the starting balance, deposits and timeline adjustable so people can see which change closes the gap.",
    images: [{ src: `${captures}/Planner.webp`, width: 1920, height: 1200, alt: "Aperture planner showing a $90,500 balance against a $100,000 target" }],
    caption: "December 2026 web redesign. Illustrative USD amounts, 0% return, no fees or inflation adjustment. For education only.",
  },
  {
    label: "Learn",
    title: "Track what you’ve studied.",
    body: "I moved the next lesson and its reading time above the curriculum. The progress strip records completed lessons, and the practice links take people directly to labs, their journal and reviews.",
    images: [{ src: `${captures}/Learn.webp`, width: 1920, height: 1200, alt: "Aperture education workspace showing the next lesson, progress across 18 lessons and practice tools" }],
    caption: "December 2026 web redesign. Progress is saved in the browser for each account.",
  },
  {
    label: "Mobile",
    title: "Keep the five destinations within reach.",
    body: "I replaced the desktop sidebar with a top bar to make room for market columns. On phones the navigation moves to the bottom. The planner stacks the controls above the chart and keeps the assumptions beside the result.",
    images: [
      { src: `${captures}/Aperture-mobile.webp`, width: 780, height: 1688, alt: "Mobile homepage with the planner link above the globe" },
      { src: `${captures}/Planner-mobile.webp`, width: 780, height: 1948, alt: "Mobile planner with three sliders and a contribution chart" },
      { src: `${captures}/Learn-mobile.webp`, width: 780, height: 1688, alt: "Mobile Learn screen with five destinations in the bottom bar" },
    ],
    caption: "Responsive web layouts at 390px, December 2026. Open each screen to inspect it at full size.",
  },
  {
    label: "Markets",
    title: "Put data freshness beside the price.",
    body: "I put the table first and made geography optional. In December I also moved mobile filters into visible rows and separated an unavailable feed from a search with no matches.",
    images: [{ src: "/images/ai-finance/aperture-markets-current.jpg", width: 1511, height: 741, alt: "Aperture cross-market monitor showing provider data, filters and research controls" }],
    caption: "Earlier interface, 6 November 2026. All market figures are historical.",
  },
  {
    label: "Portfolio",
    title: "Distinguish an empty portfolio from an outage.",
    body: "A new portfolio opens with the first holding form. Returning users see their positions first. If the service is unavailable, editing pauses and Refresh offers a retry. Missing price changes display as N/A.",
    images: [{ src: "/images/ai-finance/aperture-portfolio.jpg", width: 1280, height: 819, alt: "Aperture portfolio illustration showing holdings and allocation" }],
    caption: "Earlier layout illustration with historical ETF values. The December changes are described alongside it.",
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
              eyebrow="Project / Case study"
              title={<>Aperture Financial <span className="title-accent">Intelligence</span></>}
              description="I built a workspace for reviewing markets and holdings, then opened its savings planner to visitors before sign-in."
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
                <div className={screen.images.length > 1 ? "grid grid-cols-3 items-start gap-2 sm:gap-4" : ""}>
                  {screen.images.map(image => (
                    <a
                      key={image.src}
                      href={image.src}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Open full-size image: ${image.alt} (opens in a new tab)`}
                      className="aperture-screen-frame case-image-link block"
                    >
                      <Image
                        {...image}
                        alt={image.alt}
                        sizes={screen.images.length > 1 ? "(max-width: 1023px) 28vw, 260px" : "(max-width: 1023px) 90vw, 800px"}
                        preload={activeScreen === 0}
                        className="aperture-product-image"
                      />
                    </a>
                  ))}
                </div>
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
              Visit live demo <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </section>

          <section id="aperture-engineering" className="portfolio-section">
            <div className="dark-panel aperture-engineering">
              <h2 className="section-heading text-white">Data access and verification</h2>
              <ol className="aperture-architecture" aria-label="Application data flow">
                <li><h3>Next.js</h3><p>Renders the workspace and handles same-origin requests. The public calculator runs in the browser.</p><ArrowRight aria-hidden="true" /></li>
                <li><h3>Go</h3><p>Checks ownership, normalizes market data and calculates portfolio values.</p><ArrowRight aria-hidden="true" /></li>
                <li><h3>Postgres + private storage</h3><p>Persists holdings, document jobs and human review records.</p></li>
              </ol>
              <div className="aperture-release">
                <div>
                  <h3>December redesign</h3>
                  <p>I tested the clocks, keyboard controls, planner and sign-in redirect in Chromium and WebKit. The local run passed 50 automated tests and all 40 research evaluation cases.</p>
                </div>
                <div>
                  <h3>Portfolio access</h3>
                  <p>The globe and planner are open to visitors. Holdings require sign-in. In November, <strong>20 focused checks passed</strong> locally. Separate integration checks covered portfolio creation and blocked access from a second account.</p>
                </div>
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
