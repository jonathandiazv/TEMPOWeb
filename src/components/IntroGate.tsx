"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { IntroAnimation } from "@/components/IntroAnimation";
import { INTRO_KEY } from "@/lib/intro";

/* L'intro s'affiche par-dessus la page d'accueil à la première visite de la session.
   Quoi qu'il arrive, elle se retire au plus tard MAX_MS après l'ouverture de la page. */
const MAX_MS = 8000;
let firstMount: number | null = null;

export function IntroGate() {
  const [show, setShow] = useState(true);
  const closed = useRef(false);

  const done = useCallback(() => {
    if (closed.current) return;
    closed.current = true;
    try {
      sessionStorage.setItem(INTRO_KEY, "1");
    } catch {}
    document.documentElement.classList.remove("intro-playing");
    setShow(false);
  }, []);

  useEffect(() => {
    if (document.documentElement.classList.contains("intro-skip")) {
      // Déjà masquée en CSS : on la retire juste après l'hydratation.
      const id = requestAnimationFrame(() => setShow(false));
      return () => cancelAnimationFrame(id);
    }
    document.documentElement.classList.add("intro-playing");
    if (firstMount === null) firstMount = performance.now();
    const cap = setTimeout(done, Math.max(0, MAX_MS - (performance.now() - firstMount)));
    return () => {
      clearTimeout(cap);
      document.documentElement.classList.remove("intro-playing");
    };
  }, [done]);

  return show ? <IntroAnimation mode="overlay" onDone={done} /> : null;
}
