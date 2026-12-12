import type { Metadata } from "next";
import { Signed } from "./Signed";

export const metadata: Metadata = {
  title: { absolute: "Signed by Marcell Varga" },
  description: "An interactive signature by Marcell Varga, UX and frontend engineer in Singapore.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/experimental" },
};

export default function ExperimentalPage() {
  return <Signed />;
}
