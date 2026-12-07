import type { CaseStudyId } from "./projects";

export const apertureDemoUrl = "https://ai-finance-two-bice.vercel.app/";

export type SharedCaseStudyId = Extract<
  CaseStudyId,
  "first-revenue-game" | "threadscribe" | "catchscan" | "askcody" | "ess"
>;

export type CaseStudyVisual = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

type CaseStudyPageContent = {
  lead: string;
  hero: CaseStudyVisual;
  galleryTitle: string;
  gallery: readonly CaseStudyVisual[];
  demoUrl?: string;
  tour?: {
    src: string;
    captions: string;
    poster: string;
    description: string;
  };
  implementation?: string;
};

export const caseStudyPages: Record<SharedCaseStudyId, CaseStudyPageContent> = {
  "first-revenue-game": {
    lead: "One sales goal at a time. Builders submit proof, and an operator reviews it before unlocking the next milestone.",
    demoUrl: "https://gamified-business-development.vercel.app",
    hero: {
      src: "/images/first-revenue-game/member-dashboard.jpg",
      alt: "First Revenue Game member workspace showing the active Warm Outreach mission",
      caption: "One active mission with a due date, a fallback and a list of what counts as proof.",
      width: 983,
      height: 1000,
    },
    galleryTitle: "From submission to review",
    gallery: [
      {
        src: "/images/first-revenue-game/proof-pending.jpg",
        alt: "First Revenue Game member proof pending review state",
        caption: "Submitting proof locks the entry so the operator reviews the version the member sent.",
        width: 983,
        height: 1000,
      },
      {
        src: "/images/first-revenue-game/operator-review.jpg",
        alt: "First Revenue Game operator proof review queue",
        caption: "The operator can request a revision with a note or approve the milestones the proof supports.",
        width: 983,
        height: 1000,
      },
      {
        src: "/images/first-revenue-game/member-mobile.jpg",
        alt: "First Revenue Game active mission on mobile",
        caption: "The mobile workspace keeps the active mission and its proof requirements together.",
        width: 390,
        height: 844,
      },
      {
        src: "/images/first-revenue-game/operations.jpg",
        alt: "First Revenue Game operations dashboard with workflow metrics",
        caption: "Grafana tracks workflow metrics from the local integration stack.",
        width: 983,
        height: 1000,
      },
    ],
    tour: {
      src: "/images/first-revenue-game/walkthrough.mp4",
      captions: "/images/first-revenue-game/walkthrough.vtt",
      poster: "/images/first-revenue-game/member-dashboard.jpg",
      description: "See the member mission and operator review in the recorded demo.",
    },
    implementation: "In the local Spring Boot stack, an approval writes the new workflow state and its event to Postgres in one transaction. The consumer deduplicates events by ID so retries don’t advance a milestone twice. The public demo runs in deterministic mode.",
  },
  threadscribe: {
    lead: "Turn a voice memo into a draft you can check against the timestamped transcript.",
    hero: {
      src: "/images/threadscribe/transformed-output.png",
      alt: "ThreadScribe workspace showing the audio, timestamped transcript and transformed draft together",
      caption: "The source and draft stay side by side. This capture uses a labeled sample transform.",
      width: 983,
      height: 1000,
    },
    galleryTitle: "Transcript, library and recovery",
    gallery: [
      {
        src: "/images/threadscribe/raw-transcript.png",
        alt: "ThreadScribe raw timestamped transcript view",
        caption: "The transcript keeps its timestamps so the draft can be checked against the source.",
        width: 983,
        height: 1000,
      },
      {
        src: "/images/threadscribe/local-library-export.png",
        alt: "ThreadScribe local library and export controls on mobile",
        caption: "Saved sessions can be reopened from the local SQLite library and exported as JSON.",
        width: 390,
        height: 844,
      },
      {
        src: "/images/threadscribe/worker-failure.png",
        alt: "ThreadScribe recoverable worker failure state",
        caption: "When the local speech worker is unavailable, the audio preview stays available for retry.",
        width: 390,
        height: 844,
      },
    ],
    tour: {
      src: "/images/threadscribe/threadscribe-demo.mp4",
      captions: "/images/threadscribe/threadscribe-demo.vtt",
      poster: "/images/threadscribe/transformed-output.png",
      description: "See a sample transform, a local export, and what happens when the speech worker fails.",
    },
    implementation: "The workspace labels sample, local and cloud processing. External calls are off by default. The walkthrough uses sample transforms, with a separate local Whisper check recorded below.",
  },
  catchscan: {
    lead: "A copyright-monitoring concept for reviewing matches and deciding what to do with each one.",
    hero: {
      src: "/images/legacy/CS-Images/Figure13.png",
      alt: "CatchScan wireframes for dashboard states, content grids and dialogs",
      caption: "Wireframes map the dashboard, content views and dialogs before visual styling.",
      width: 1162,
      height: 1269,
    },
    galleryTitle: "How the review flow fits together",
    gallery: [
      {
        src: "/images/legacy/CS-Images/Figure11.png",
        alt: "CatchScan flowchart for the copyright monitoring concept",
        caption: "The flowchart maps entry points, review branches and their next actions.",
        width: 1721,
        height: 1278,
      },
    ],
  },
  askcody: {
    lead: "A Microsoft Teams concept for finding an available desk or room and booking it.",
    hero: {
      src: "/images/legacy/AC-Images/Figure11.png",
      alt: "AskCody diagram mapping workplace navigation and resource decisions",
      caption: "The navigation flow connects workplace resources and availability to booking actions.",
      width: 1789,
      height: 663,
    },
    galleryTitle: "Early home-screen sketch",
    gallery: [
      {
        src: "/images/legacy/AC-Images/Figure14.jpg",
        alt: "Hand-drawn AskCody home-screen sketch with layout notes",
        caption: "The annotated sketch works through the layout before applying Fluent UI patterns.",
        width: 944,
        height: 708,
      },
    ],
  },
  ess: {
    lead: "A website for American students comparing European universities, application support and costs.",
    hero: {
      src: "/images/legacy/ESS-Images/Picture 13.2.png",
      alt: "European Study Solution website showing three service tiers and customer reviews",
      caption: "Three service tiers put costs and included support side by side.",
      width: 596,
      height: 574,
    },
    galleryTitle: "Mobile layout and search metadata",
    gallery: [
      {
        src: "/images/legacy/ESS-Images/Picture 14.2.png",
        alt: "European Study Solution mobile page with stacked content and calls to action",
        caption: "The long mobile layout keeps service information readable in a single column.",
        width: 428,
        height: 1836,
      },
      {
        src: "/images/legacy/ESS-Images/Picture 15.png",
        alt: "Source excerpt showing the page title and description metadata",
        caption: "The implemented page includes a search title and description.",
        width: 1363,
        height: 171,
      },
    ],
    implementation: "I used five-second and think-aloud checks to assess first impressions and whether students knew where to go next.",
  },
};
