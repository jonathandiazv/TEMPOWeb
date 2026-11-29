import type { Metadata } from "next";
import { IntroPageClient } from "@/components/IntroPageClient";

export const metadata: Metadata = {
  title: "TEMPO — Intro",
  robots: { index: false, follow: false },
};

export default function IntroPage() {
  return <IntroPageClient />;
}
