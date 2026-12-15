import type { Metadata } from "next";
import { siteName } from "../../seo";

const title = "Aperture Financial Intelligence Case Study";
const description =
  "How Marcell Varga redesigned Aperture with an interactive globe, a savings calculator and responsive tools for reviewing market data and holdings.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/ai-finance",
  },
  openGraph: {
    title,
    description,
    url: "/ai-finance",
    siteName,
    type: "article",
    images: [
      {
        url: "/images/ai-finance/december/Aperture.webp",
        width: 1920,
        height: 1200,
        alt: "Aperture Financial Intelligence homepage with six city clocks and a globe centred on Singapore",
      },
    ],
  },
};

export default function AiFinanceLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
