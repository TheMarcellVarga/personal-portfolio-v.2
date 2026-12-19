import type { Metadata } from "next";
import { siteName } from "../../seo";

const title = "Endless Activity Case Study";
const description =
  "How Marcell Varga designed and built an offline SwiftUI deck of 50 illustrated ideas, with a shared time filter, accessible swipes and local saves.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/endless-activity",
  },
  openGraph: {
    title,
    description,
    url: "/endless-activity",
    siteName,
    type: "article",
    images: [
      {
        url: "/images/endless-activity/december-2026/cover.jpg",
        width: 2440,
        height: 1300,
        alt: "Endless Activity cards for tea tasting, a photo walk and a sunset walk",
      },
    ],
  },
};

export default function EndlessActivityLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
