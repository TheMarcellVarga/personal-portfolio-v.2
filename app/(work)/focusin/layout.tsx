import type { Metadata } from "next";
import { siteName } from "../../seo";

const title = "Focusin Case Study";
const description =
  "How Marcell Varga designed and built Focusin, a private macOS menu bar timer that suggests one practical break based on how you feel and how much time you have.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/focusin",
  },
  openGraph: {
    title,
    description,
    url: "/focusin",
    siteName,
    type: "article",
    images: [
      {
        url: "/images/focusin/focusin-loop-hero.webp",
        width: 2048,
        height: 1280,
        alt: "Focusin moving from a focus interval into an active micro-break",
      },
    ],
  },
};

export default function FocusinLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
