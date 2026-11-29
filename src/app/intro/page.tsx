import type { Metadata } from "next";
import { IntroAnimation } from "@/components/IntroAnimation";

export const metadata: Metadata = {
  title: "TEMPO — Intro",
  robots: { index: false, follow: false },
};

export default async function IntroPage({
  searchParams,
}: {
  searchParams: Promise<{ rec?: string }>;
}) {
  const { rec } = await searchParams;
  return <IntroAnimation mode={rec === "1" ? "record" : "page"} />;
}
