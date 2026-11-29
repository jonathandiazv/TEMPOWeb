"use client";

import { useEffect, useState } from "react";
import { IntroAnimation } from "@/components/IntroAnimation";

import { INTRO_KEY } from "@/lib/intro";

/* L'intro s'affiche par-dessus la page d'accueil à la première visite de la session. */

export function IntroGate() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    if (document.documentElement.classList.contains("intro-skip")) {
      // Déjà masquée en CSS : on la retire juste après l'hydratation.
      const id = requestAnimationFrame(() => setShow(false));
      return () => cancelAnimationFrame(id);
    }
    document.documentElement.classList.add("intro-playing");
    return () => document.documentElement.classList.remove("intro-playing");
  }, []);

  const done = () => {
    try {
      sessionStorage.setItem(INTRO_KEY, "1");
    } catch {}
    document.documentElement.classList.remove("intro-playing");
    setShow(false);
  };

  return show ? <IntroAnimation mode="overlay" onDone={done} /> : null;
}
