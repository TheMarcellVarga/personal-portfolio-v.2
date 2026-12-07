import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { caseStudyPages, type CaseStudyVisual, type SharedCaseStudyId } from "../data/case-study-pages";
import { caseStudies } from "../data/case-studies";
import { projects } from "../data/projects";
import { OtherWorks } from "./OtherWorks";
import { PortfolioShell } from "./PortfolioShell";
import { PageIntro } from "./PageIntro";

export default function CaseStudyPage({ caseStudyId }: { caseStudyId: SharedCaseStudyId }) {
  const project = projects.find((item) => item.caseStudyId === caseStudyId)!;
  const record = caseStudies[caseStudyId];
  const content = caseStudyPages[caseStudyId];
  const { tour } = content;
  const archived = project.portfolioPlacement === "archive";

  return (
    <PortfolioShell className="case-study-page aperture-case" activeSection="Work" backLink={{ href: "/#work", label: "Back to work" }}>
      <main id="main-content" className="portfolio-main page-gutter">
        <div className="portfolio-container">
          <section aria-label="Project introduction">
            <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
              <PageIntro
                eyebrow="Project / Case study"
                title={project.titleAccent ? (
                  <>
                    {project.title.split(project.titleAccent)[0]}
                    <span className="title-accent">{project.titleAccent}</span>
                    {project.title.split(project.titleAccent)[1]}
                  </>
                ) : project.title}
                description={content.lead}
              />
              <Capture visual={content.hero} hero />
            </div>
            <dl className="aperture-meta">
              <div className="max-w-lg"><dt>My role</dt><dd>{record.role}</dd></div>
              <div><dt>Year</dt><dd>{project.date}</dd></div>
              <div><dt>Status</dt><dd data-case-study-status={caseStudyId}>{project.status}</dd></div>
            </dl>
            <div className="flex flex-wrap gap-3">
              {content.demoUrl && (
                <Link href={content.demoUrl} target="_blank" rel="noreferrer" className="portfolio-button">
                  Open public demo <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              )}
              {tour && <a href="#walkthrough" className="portfolio-button portfolio-button-secondary">Watch the walkthrough</a>}
            </div>
          </section>

          <section className="portfolio-section" data-case-study-evidence={caseStudyId}>
            <h2 className="section-heading mb-8">{content.galleryTitle}</h2>
            <div className="grid items-start gap-8 md:grid-cols-2">
              {content.gallery.map((visual) => <Capture key={visual.src} visual={visual} />)}
            </div>
          </section>

          {tour && (
            <section id="walkthrough" className="grid items-center gap-6 pb-[var(--section-space)] lg:grid-cols-[0.75fr_1.25fr] lg:gap-12">
              <div>
                <h2 className="section-heading">Recorded walkthrough</h2>
                <p className="mt-4 max-w-[42ch] leading-7 text-custom-blue/75">{tour.description}</p>
              </div>
              <video
                controls
                playsInline
                preload="none"
                poster={tour.poster}
                width={1920}
                height={1080}
                aria-label={`${project.title} recorded walkthrough`}
                className="aspect-video w-full rounded-[var(--panel-radius)] bg-custom-blue object-contain"
              >
                <source src={tour.src} type="video/mp4" />
                <track kind="captions" src={tour.captions} srcLang="en" label="English" default />
                <a href={tour.src}>Download the walkthrough</a>
              </video>
            </section>
          )}

          <section className="pb-[var(--section-space)]">
            <div className="dark-panel aperture-engineering">
              <h2 className="section-heading text-white">{archived ? "Project scope" : "Implementation and testing"}</h2>
              {(content.implementation || archived) && (
                <p className="aperture-engineering-lead">{content.implementation ?? record.limitations[0]}</p>
              )}
              {!archived && (
                <details className="aperture-evidence-details">
                  <summary>Test results and demo limits<ChevronDown size={18} aria-hidden="true" /></summary>
                  <div className="aperture-evidence-expanded">
                    <EvidenceList title="Verification" items={record.verification} />
                    <EvidenceList title="Limitations" items={record.limitations} />
                  </div>
                </details>
              )}
              {archived && content.implementation && <p className="aperture-engineering-lead">{record.limitations[0]}</p>}
            </div>
          </section>

          <OtherWorks currentProjectTitle={project.title} />
        </div>
      </main>
    </PortfolioShell>
  );
}

function Capture({ visual, hero = false }: { visual: CaseStudyVisual; hero?: boolean }) {
  return (
    <figure>
      <a
        href={visual.src}
        target="_blank"
        rel="noreferrer"
        aria-label={`Open full-size image: ${visual.alt} (opens in a new tab)`}
        className="case-image-link flex min-w-0 items-center justify-center rounded-[var(--panel-radius)] bg-custom-blue/5 p-3 sm:p-5"
      >
        <Image
          src={visual.src}
          alt={visual.alt}
          width={visual.width}
          height={visual.height}
          preload={hero}
          sizes={hero ? "(max-width: 1023px) 85vw, 540px" : "(max-width: 767px) 85vw, 570px"}
          className="h-auto max-h-[30rem] w-auto max-w-full rounded-lg object-contain"
        />
      </a>
      <figcaption>{visual.caption}</figcaption>
    </figure>
  );
}

function EvidenceList({ title, items }: { title: string; items: readonly string[] }) {
  return (
    <div>
      <h3 className="text-white">{title}</h3>
      <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
    </div>
  );
}
