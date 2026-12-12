import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Globe } from "lucide-react";
import { paths } from "../ink";
import { Flight, LocalTime } from "./Flight";
import cumulus from "./cumulus.webp";
import drift from "./drift.webp";
import css from "./sky.module.css";

export const metadata: Metadata = {
  title: { absolute: "Marcell Varga | UX & Frontend Engineer" },
  robots: { index: false, follow: false },
  alternates: { canonical: "/experimental/sky" },
};

function Portrait() {
  return (
    <div className={css.scene} aria-hidden="true">
      <div className={css.sun} data-sun />
      <svg className={css.sketch} viewBox="0 0 1000 800" fill="none">
        <defs>
          <linearGradient id="orbit" x1="0" x2="1" y1="0" y2="0">
            <stop offset="14%" stopColor="currentColor" />
            <stop offset="48%" stopColor="white" />
          </linearGradient>
        </defs>
        <g stroke="currentColor" strokeLinecap="round">
          <path data-ray d="M263 166l-37 -14 M286 139l-33 -34 M315 116l-14 -35" strokeWidth="7" />
          <path data-loop stroke="url(#orbit)" d="M476 328 C180 378 56 522 173 569" strokeWidth="3.5" />
        </g>
      </svg>
      <div className={css.photo} data-portrait>
        <Image
          src="/images/personalpageprofilealt.webp"
          width={1200}
          height={1763}
          sizes="(max-aspect-ratio: 1/1) 70vw, 38vw"
          alt=""
          preload
        />
      </div>
      <div className={css.lowerCloud} data-near>
        <Image src={drift} alt="" unoptimized />
      </div>
      <div className={css.rightCloud} data-near>
        <Image src={cumulus} alt="" unoptimized />
      </div>
      <svg className={css.sketch} viewBox="0 0 1000 800" fill="none">
        <path
          data-trail
          d="M173 569 C300 626 614 550 763 419 C909 291 696 306 765 392 C800 436 830 290 874 247"
          stroke="currentColor"
          strokeLinecap="round"
          strokeWidth="3.5"
        />
      </svg>
      <div className={css.plane} data-plane>
        <svg viewBox="0 0 120 120" aria-hidden="true">
          <path d="M8 20L114 60 40 66Z" fill="#619cff" />
          <path d="M40 66L114 60 31 84Z" fill="#0b3fb8" />
          <path d="M24 99L114 60 54 57Z" fill="#2463ff" />
        </svg>
        <canvas />
      </div>
    </div>
  );
}

const line =
  "M-5 735 L64 715 96 728 136 705 156 711 215 682 247 687 273 706 319 699 364 655 380 660 435 610 458 625 522 592 566 615 604 575 749 398 869 455 914 376 1100 236 1166 222 1230 147 1260 155 1296 123 1346 140 1373 112 1393 120 1445 73";

export default function SkyPage() {
  return (
    <Flight>
      <section className={css.hero} data-hero>
        <div className={css.atmosphere} aria-hidden="true">
          <div className={css.horizon} data-far>
            <Image src={cumulus} alt="" unoptimized />
          </div>
          <div className={css.highCloud} data-far>
            <Image src={drift} alt="" unoptimized />
          </div>
        </div>
        <header className={css.header}>
          <Link href="/" className={css.mark} aria-label="Marcell Varga portfolio">
            <svg viewBox="-3 -3 91 43" fill="none" aria-hidden="true">
              {paths.map((path) => (
                <path
                  data-ink
                  key={path}
                  d={path}
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              ))}
            </svg>
          </Link>
          <nav aria-label="Portfolio">
            <a href="#work">Work</a>
            <Link href="/about">About</Link>
            <a href="mailto:themarcellvarga@gmail.com">
              Contact <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </nav>
        </header>
        <div className={css.identity} data-identity>
          <h1 aria-label="Marcell Varga">
            <span data-word>Marcell</span>{" "}
            <span data-word>
              Varga<span className={css.dot}>.</span>
            </span>
          </h1>
          <p data-word>UX &amp; Frontend Engineer</p>
        </div>
        <Portrait />
        <div className={css.foot}>
          <a href="#work">
            <ArrowDown aria-hidden="true" />
            Selected work
          </a>
          <div>
            <Globe size={20} strokeWidth={1.55} aria-hidden="true" />
            Singapore <LocalTime />
          </div>
        </div>
      </section>
      <section id="work" className={css.work} aria-label="Selected work">
        <svg
          aria-hidden="true"
          className={css.chart}
          viewBox="0 0 1440 900"
          fill="none"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="area" x2="0" y2="1">
              <stop stopColor="#8fcaff" stopOpacity=".57" />
              <stop offset="1" stopColor="#8fcaff" stopOpacity="0" />
            </linearGradient>
          </defs>
          <g data-chart>
            <path d={line} stroke="#377aff" strokeWidth="2" vectorEffect="non-scaling-stroke" />
            <path d={line + " V900 H-5Z"} fill="url(#area)" />
          </g>
        </svg>
        <div className={css.project} data-copy>
          <p className={css.label}>Selected work</p>
          <h2>Aperture</h2>
          <p>
            I built Aperture to research my investments. I can check a price, see when it was updated and read
            the filing behind a claim in one place.
          </p>
          <Link href="/ai-finance">
            View project <ArrowUpRight aria-hidden="true" />
          </Link>
        </div>
        <Link href="/ai-finance" className={css.product} aria-label="Explore Aperture" data-product>
          <Image
            src="/images/ai-finance/aperture-markets-current.jpg"
            alt="Market overview in Aperture"
            width={1511}
            height={741}
            sizes="(max-aspect-ratio: 1/1) 85vw, 46vw"
          />
          <Image
            src="/images/ai-finance/aperture-guided-overview.jpg"
            alt="Portfolio allocation and research in Aperture"
            width={1440}
            height={810}
            sizes="(max-aspect-ratio: 1/1) 85vw, 46vw"
          />
        </Link>
        <div className={css.foot}>
          <Link href="/#work">
            All projects <ArrowUpRight aria-hidden="true" />
          </Link>
        </div>
      </section>
    </Flight>
  );
}
