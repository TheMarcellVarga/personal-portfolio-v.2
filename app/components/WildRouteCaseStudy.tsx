import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";
import { PortfolioShell } from "./PortfolioShell";
import { PageIntro } from "./PageIntro";
import { OtherWorks } from "./OtherWorks";
import { caseStudies } from "../data/case-studies";

const demo = "https://ai-travel-planner-psi-five.vercel.app";

export default function WildRouteCaseStudy() {
  const evidence = caseStudies["wild-route"];
  return (
    <PortfolioShell activeSection="Work" backLink={{ href: "/#work", label: "Back to work" }} className="case-study-page aperture-case">
      <main id="main-content" className="portfolio-main page-gutter">
        <div className="portfolio-container">
          <section aria-label="Project introduction">
            <PageIntro
              eyebrow="Project / Case study"
              title={<>Wild <span className="title-accent">Route</span></>}
              description="A travel planner that keeps the brief, ranked routes and globe on one laptop screen."
            />
            <div className="mt-7">
              <Screen
                src="/images/wild-route/planner-desktop-december-2026.jpg"
                alt="Wild Route ranked planner showing a round-trip route on the interactive globe, demo data label, and Google Flights link"
                preload
                caption="December 2026 local build. I kept the brief editable beside four ranked options so travelers can adjust a 12-day trip from Singapore without leaving the results. An ordered journey view is available if WebGL fails."
              />
            </div>
            <dl className="aperture-meta">
              <div><dt>My role</dt><dd>Product design + full-stack engineering</dd></div>
              <div><dt>Year</dt><dd>2026</dd></div>
              <div><dt>Status</dt><dd data-case-study-status="wild-route">Live public demo</dd></div>
            </dl>
            <Link href={demo} target="_blank" rel="noreferrer" className="portfolio-button">Open public demo <ArrowUpRight aria-hidden="true" size={16} /></Link>
            <p className="mt-3 text-sm leading-6 text-custom-blue/75">The public demo is an earlier release. The screenshots show the December redesign.</p>
          </section>

          <section className="portfolio-section">
            <h2 className="section-heading mb-5">Keeping the brief in sight</h2>
            <p className="mb-8 max-w-[65ch] leading-7 text-custom-blue/80">
              On my laptop, I had to scroll just to reach Trip preferences. I moved the settings into the space occupied by the globe. Now I can check the stop limit, dates and budget against what I wrote, with the brief and the action buttons still in view.
            </p>
            <div className="grid items-start gap-8 lg:grid-cols-2">
              <Screen
                src="/images/wild-route/compose-december-2026.jpg"
                alt="Wild Route composer with the Singapore travel brief beside a globe and three sample trips"
                caption="The brief expands to fill the available space. Its bottom edge lines up with the sample trips, even on a short laptop screen."
              />
              <Screen
                src="/images/wild-route/preferences-december-2026.jpg"
                alt="Trip preferences replacing the globe while the Singapore brief stays in place"
                caption="I used a lime outline for selections and a solid fill for primary actions. Done restores the globe and returns keyboard focus to Trip preferences."
              />
            </div>
          </section>

          <section className="portfolio-section grid items-center gap-8 lg:grid-cols-2">
            <div className="max-w-[56ch]">
              <h2 className="section-heading mb-5">What does a 75% fit mean?</h2>
              <div className="space-y-5 leading-7 text-custom-blue/80">
                <p>I asked for hiking, crypto-friendly towns and one stop on a trip from Singapore. Wild Route ranked Chiang Mai and Da Nang first. The route matched both interests and passed the planner’s pace check. My scoring rule lowered the fit from 85% to 75% because the planner used sample data. It says nothing about seat availability.</p>
                <p>On a phone, I put the ranked options above the globe so travelers can compare stops immediately. A friend opening the shared link sees the journey in travel order, without the private brief.</p>
                <p>The selected route opens in Google Flights with its stops filled in. Travelers confirm dates, availability and prices there.</p>
              </div>
            </div>
            <div className="mx-auto grid w-full max-w-[580px] grid-cols-2 gap-3 sm:gap-6">
              <Screen
                src="/images/wild-route/planner-mobile-december-2026.jpg"
                alt="Mobile route comparison with Chiang Mai and Da Nang ranked first"
                width={390}
                height={844}
                caption="The traveler compares four routes."
              />
              <Screen
                src="/images/wild-route/share-mobile-december-2026.jpg"
                alt="Shared itinerary listing Singapore, Chiang Mai and Da Nang in travel order"
                width={390}
                height={844}
                caption="A friend opens the chosen itinerary."
              />
            </div>
          </section>

          <section data-case-study-evidence="wild-route" className="pb-[var(--section-space)]">
            <div className="dark-panel aperture-engineering">
              <h2 className="section-heading text-white">Route logic and sharing</h2>
              <ol aria-label="Route generation pipeline" className="my-7 flex flex-wrap items-center gap-x-4 gap-y-3 border-y border-white/20 py-5 text-sm text-white/90">
                {["Validate brief", "Compose and rank", "Enforce limits", "Build share preview"].map((step, index) => <li key={step} className="flex items-center gap-4">{step}{index < 3 && <ArrowRight aria-hidden="true" className="h-4 w-4 text-custom-teal" />}</li>)}
              </ol>
              <p className="aperture-engineering-lead">The first deployment stored routes in server memory, so a request handled by another instance could lose the saved route. I moved demo saves to the browser and made share links reconstruct a validated public preview.</p>
              <details className="aperture-evidence-details">
                <summary>Explore verification and current limits<ChevronDown size={18} aria-hidden="true" /></summary>
                <div className="aperture-evidence-expanded">
                  <EvidenceList title="Verification" items={evidence.verification} />
                  <EvidenceList title="Current limits" items={evidence.limitations} />
                </div>
              </details>
            </div>
          </section>
          <OtherWorks currentProjectTitle="Wild Route" />
        </div>
      </main>
    </PortfolioShell>
  );
}

function Screen({ src, alt, caption, preload = false, width = 1440, height = 900 }: {
  src: string;
  alt: string;
  caption: string;
  preload?: boolean;
  width?: number;
  height?: number;
}) {
  return (
    <figure>
      <a href={src} target="_blank" rel="noreferrer" aria-label={`Open full-size image: ${alt} (opens in a new tab)`} className="case-image-link block overflow-hidden rounded-[var(--panel-radius)] bg-custom-blue p-2 sm:p-3">
        <Image src={src} alt={alt} width={width} height={height} preload={preload} sizes={preload ? "(max-width: 1279px) 90vw, 1280px" : "(max-width: 1023px) 90vw, 580px"} className="h-auto w-full rounded-[calc(var(--panel-radius)-0.5rem)]" />
      </a>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

function EvidenceList({ title, items }: { title: string; items: readonly string[] }) {
  return <div><h4>{title}</h4><ul>{items.map(item => <li key={item}>{item}</li>)}</ul></div>;
}
