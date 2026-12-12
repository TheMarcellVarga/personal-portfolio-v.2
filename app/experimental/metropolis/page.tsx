import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUp, ArrowUpRight } from "lucide-react";
import { history } from "../../data/history";
import { paths } from "../ink";
import { BayMotion, Singapore } from "./BayMotion";
import { SelectedWork } from "./SelectedWork";
import bay from "./bay.png";
import s from "./metropolis.module.css";

export const metadata: Metadata = {
  title: { absolute: "Marcell Varga — UX & Frontend Engineer in Singapore" },
  description: "Enterprise software, personal projects and a view over Marina Bay.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/experimental/metropolis" },
};

const contact = "mailto:themarcellvarga@gmail.com";

export default function Metropolis() {
  return (
    <main id="top" className={s.page}>
      <div className={s.opening}>
        <div className={s.frame}>
          <div className={s.bay}>
            <Image src={bay} alt="" preload fill sizes="(max-aspect-ratio: 27/25) 106svh, 100vw" />
          </div>
          <div className={s.portrait}>
            <Image src="/images/personalpageprofilealt.webp" width={1200} height={1763}
              alt="Marcell Varga" preload sizes="(max-aspect-ratio: 27/25) 78vw, 40vw" />
          </div>
          <canvas className={s.route} aria-hidden="true" />
          <header className={s.header}>
            <a href="#top" aria-label="Marcell Varga" className={s.mark}>
              <svg viewBox="-2 -2 89 41" fill="none" aria-hidden="true">
                {paths.map((path) => (
                  <path
                    key={path}
                    d={path} pathLength={1}
                    stroke="currentColor"
                    strokeWidth="3.3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                ))}
              </svg>
            </a>
            <nav aria-label="Portfolio">
              <a href="#work">Work</a>
              <a href="#about">About</a>
              <Link href="/resume" className={s.resume}>
                Résumé <ArrowUpRight size={16} />
              </Link>
              <a href={contact} className={s.contact}>
                Get in touch <ArrowUpRight size={17} />
              </a>
            </nav>
          </header>
          <div className={s.intro}>
            <div className={s.location}>
              <Singapore />
            </div>
            <h1>
              Marcell Varga<span>.</span>
            </h1>
            <p>
              I’m a UX &amp; Frontend Engineer. I build software for telecom teams and tools I use to research investments and plan trips.
            </p>
            <a className={s.button} href="#work">
              Selected work <ArrowDown size={20} />
            </a>
          </div>
        </div>
        <BayMotion />
      </div>
      <SelectedWork />
      <section id="about" className={s.about}>
        <div className={s.photo}>
          <Image
            src="/images/marcell-great-wall.webp"
            fill
            sizes="(max-width: 740px) 90vw, 40vw"
            alt="Marcell on the Great Wall of China"
          />
        </div>
        <div className={s.bio}>
          <h2>
            About me<span>.</span>
          </h2>
          <p>
            I’m Hungarian and studied design in Denmark. My first UX job was about helping people find their way indoors. In February 2026, I moved to Singapore.
          </p>
          <p>
            What I love about engineering is getting to shape the product, too. I want to know who’s using it, what a better decision looks like for them and whether the software we shipped helped.
          </p>
          <div className={s.history}>
            {history.slice(0, 2).map((job) => (
              <details key={job.company}>
                <summary>
                  <span>
                    {job.company}
                    <small>{job.jobTitle}</small>
                  </span>
                  <small>
                    {job.time.end ? job.time.start.slice(-4) : job.time.start.slice(-4) + " – Present"}
                  </small>
                </summary>
                <p>{job.description.join(" ")}</p>
              </details>
            ))}
          </div>
          <Link className={s.textLink} href="/resume">
            View résumé <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
      <footer className={s.footer}>
        <a href={contact}>
          Get in touch <ArrowUpRight aria-hidden="true" />
        </a>
        <a href="#top" aria-label="Back to top">
          <ArrowUp />
        </a>
      </footer>
    </main>
  );
}
