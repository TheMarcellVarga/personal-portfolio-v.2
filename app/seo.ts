import { projects } from "./data/projects";

export const siteUrl = "https://marcellvarga.com";
export const siteName = "Marcell Varga Portfolio";
export const personName = "Marcell Varga";
export const roleTitle = "UX & Frontend Engineer";
export const location = "Singapore";
export const profileImage = "/images/cinematic-profile-pic-sg.webp";
export const shareImage = "/images/cinematic-profile-pic-sg.webp";

export const siteDescription =
  "Marcell Varga, UX & Frontend Engineer in Singapore. Explore independent projects in financial research, travel planning and native apps for Mac and iPhone.";

export const lastUpdated = "2026-12-12";
export const alternatePersonNames = [
  "Varga Marcell",
  "TheMarcellVarga",
  "Marcell Varga Singapore",
] as const;

export const personSameAs = [
  "https://www.linkedin.com/in/marcellvarga/",
  "https://github.com/TheMarcellVarga",
  "https://marcellvarga.com",
] as const;

export const selectedWorks = projects
  .filter(
    (project) =>
      project.isListed !== false &&
      project.portfolioPlacement !== "archive" &&
      project.link.startsWith("/"),
  )
  .map((project) => ({
    name: project.title,
    url: `${siteUrl}${project.link}`,
    description: project.description,
    image: `${siteUrl}${project.image}`,
  }));

export const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#marcell-varga`,
      name: personName,
      alternateName: alternatePersonNames,
      givenName: "Marcell",
      familyName: "Varga",
      url: siteUrl,
      image: `${siteUrl}${profileImage}`,
      jobTitle: roleTitle,
      description: siteDescription,
      email: "mailto:themarcellvarga@gmail.com",
      identifier: "TheMarcellVarga",
      address: {
        "@type": "PostalAddress",
        addressLocality: location,
        addressCountry: "SG",
      },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "University College of Northern Denmark",
      },
      knowsAbout: [
        "UX design",
        "Frontend engineering",
        "Product engineering",
        "Design systems",
        "React",
        "Next.js",
        "TypeScript",
        "SwiftUI",
        "Data visualisation",
      ],
      sameAs: personSameAs,
      mainEntityOfPage: `${siteUrl}/`,
      disambiguatingDescription:
        "Hungarian UX and frontend engineer based in Singapore, with prior experience in Denmark.",
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: siteName,
      alternateName: [
        "Marcell Varga",
        ...alternatePersonNames,
        "marcellvarga.com",
      ],
      description: siteDescription,
      publisher: {
        "@id": `${siteUrl}/#marcell-varga`,
      },
      inLanguage: "en",
    },
    {
      "@type": "ProfilePage",
      "@id": `${siteUrl}/#profile-page`,
      url: siteUrl,
      name: `${personName} - ${roleTitle} in ${location}`,
      description: siteDescription,
      dateModified: lastUpdated,
      mainEntity: {
        "@id": `${siteUrl}/#marcell-varga`,
      },
      isPartOf: {
        "@id": `${siteUrl}/#website`,
      },
      inLanguage: "en",
    },
    {
      "@type": "WebPage",
      "@id": `${siteUrl}/#homepage`,
      url: siteUrl,
      name: `${personName} | ${roleTitle} in ${location}`,
      description: siteDescription,
      dateModified: lastUpdated,
      isPartOf: {
        "@id": `${siteUrl}/#website`,
      },
      about: {
        "@id": `${siteUrl}/#marcell-varga`,
      },
      primaryImageOfPage: `${siteUrl}${profileImage}`,
      breadcrumb: {
        "@id": `${siteUrl}/#breadcrumb`,
      },
      inLanguage: "en",
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${siteUrl}/#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Marcell Varga",
          item: siteUrl,
        },
      ],
    },
    {
      "@type": "ItemList",
      "@id": `${siteUrl}/#selected-work`,
      name: "Selected work by Marcell Varga",
      description:
        "Independent financial research tools, travel planning software and native apps by Marcell Varga.",
      itemListElement: selectedWorks.map((work, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "CreativeWork",
          name: work.name,
          url: work.url,
          description: work.description,
          image: work.image,
          creator: {
            "@id": `${siteUrl}/#marcell-varga`,
          },
        },
      })),
    },
  ],
} as const;
