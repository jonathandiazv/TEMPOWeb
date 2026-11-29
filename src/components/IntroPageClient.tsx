"use client";

import { useSyncExternalStore } from "react";
import { IntroAnimation } from "@/components/IntroAnimation";

const noop = () => () => {};

/* Page /intro : « ?rec=1 » sert à l'enregistrement vidéo (lancement piloté, sans bouton). */
export function IntroPageClient() {
  const rec = useSyncExternalStore(
    noop,
    () => new URLSearchParams(window.location.search).get("rec") === "1",
    () => false,
  );
  return <IntroAnimation key={rec ? "rec" : "page"} mode={rec ? "record" : "page"} />;
}
