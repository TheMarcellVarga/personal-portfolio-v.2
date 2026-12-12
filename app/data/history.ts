export type HistoryItem = {
  company: string;
  jobTitle: string;
  time: {
    start: string;
    end: string;
  };
  description: string[];
  skills: string[];
};

export const history: HistoryItem[] = [
  {
    company: "AXON Networks",
    jobTitle: "UX & Frontend Engineer",
    time: {
      start: "Oct 2022",
      end: "",
    },
    description: [
      "I design and build tools that help telecom providers monitor service quality, trace faults and investigate Wi-Fi issues.",
      "I took a configurable analytics workspace from interaction design through implementation, including work on the APIs behind saved views.",
    ],
    skills: ["Product design", "React", "TypeScript", "Data visualisation"],
  },
  {
    company: "MapsPeople",
    jobTitle: "UX Designer Intern",
    time: {
      start: "Jan 2022",
      end: "Apr 2022",
    },
    description: [
      "I researched how people managed indoor maps and prototyped changes to the MapsIndoors editor.",
      "I worked with engineers on the handoff and documented accessible patterns for the design system.",
    ],
    skills: ["Figma", "Prototyping", "Accessibility", "SaaS UX"],
  },
  {
    company: "University College of Northern Denmark",
    jobTitle: "AP Degree in Multimedia Design",
    time: {
      start: "Sep 2020",
      end: "Jun 2022",
    },
    description: [
      "I studied interaction design, frontend development and digital communication.",
      "On client projects, I tested prototypes with users and built the interfaces in code.",
    ],
    skills: ["UX/UI", "Frontend", "Research", "Content Strategy"],
  },
];
