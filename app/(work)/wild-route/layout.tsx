import type { Metadata } from "next";
import { siteName } from "../../seo";

const title = "Wild Route Case Study";
const description =
  "How Marcell Varga redesigned Wild Route to fit trip planning on one laptop screen, compare ranked itineraries and share a route without exposing the original brief.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/wild-route",
  },
  openGraph: {
    title,
    description,
    url: "/wild-route",
    siteName,
    type: "article",
    images: [
      {
        url: "/images/wild-route/home-desktop-december-2026.jpg",
        width: 1440,
        height: 900,
        alt: "Wild Route homepage overlooking the mountains of Madeira",
      },
    ],
  },
};

export default function WildRouteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
