"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/* Animation d'intro TEMPO : la salle au travail se transforme en logo.
   Scène de 1920×1080, mise à l'échelle de la fenêtre. Timeline en ms. */

const INK = "#231c18";
const CREAM = "#fbf6ee";
const TERRA = "#a8421f";
const T = "rgba(168,66,31,0)";

const EASE_OUT = "cubic-bezier(0.23, 1, 0.32, 1)";
const EASE_IN_OUT = "cubic-bezier(0.77, 0, 0.175, 1)";

// Logo : viewBox 120×60 dessiné à 4.5 px/unité, centré en (960, 470).
const K = 4.5;
const SW = 3 * K; // épaisseur du trait = 13.5 px
const LAND = 14; // l'assiette et le verre arrivent 14 px plus haut puis se posent

type Box = { l: number; t: number; w: number; h: number };
type Frame = Partial<Box> & {
  at: number;
  r?: string;
  bg?: string;
  bw?: number;
  bc?: string;
  btc?: string;
  easing?: string;
};

function bar(x1: number, x2: number, y: number, lift = 0): Box {
  const sx1 = 690 + x1 * K;
  const sx2 = 690 + x2 * K;
  const sy = 312.5 + y * K;
  return { l: sx1 - SW / 2, t: sy - SW / 2 - lift, w: sx2 - sx1 + SW, h: SW };
}

function play(el: Element | null, frames: Frame[]) {
  if (!el) return;
  const end = frames[frames.length - 1].at;
  const kf = frames.map((f) => {
    const k: Keyframe = { offset: f.at / end };
    if (f.l !== undefined) k.left = `${f.l}px`;
    if (f.t !== undefined) k.top = `${f.t}px`;
    if (f.w !== undefined) k.width = `${f.w}px`;
    if (f.h !== undefined) k.height = `${f.h}px`;
    if (f.r !== undefined) k.borderRadius = f.r;
    if (f.bg !== undefined) k.backgroundColor = f.bg;
    if (f.bw !== undefined) k.borderWidth = `${f.bw}px`;
    if (f.bc !== undefined) k.borderColor = f.bc;
    if (f.btc !== undefined) k.borderTopColor = f.btc;
    if (f.easing) k.easing = f.easing;
    return k;
  });
  el.animate(kf, { duration: end, fill: "both" });
}

function fx(el: Element | null, keyframes: Keyframe[], delay: number, duration: number, easing = EASE_OUT) {
  el?.animate(keyframes, { delay, duration, easing, fill: "both" });
}

// Positions de départ des 4 tickets (dans le tableau cuisine) et leur tiret d'arrivée.
const tickets = [
  { start: { l: 194, t: 384 }, mid: { l: 801, t: 501 }, end: bar(30, 35, 36.5, LAND), label: ["Table 12", "1 × Risotto aux cèpes"], time: "03:00", moves: true },
  { start: { l: 414, t: 384 }, mid: { l: 801, t: 438 }, end: bar(39.5, 44.5, 36.5, LAND), label: ["Table 4", "2 × Burger maison", "sans oignons"], time: "05:00" },
  { start: { l: 634, t: 384 }, mid: { l: 965, t: 438 }, end: bar(49, 54, 36.5, LAND), label: ["Table 9", "1 × Tarte du jour"], time: "Prêt" },
  { start: { l: 194, t: 514 }, mid: { l: 638, t: 501 }, end: bar(36.5, 47.5, 32, LAND), label: ["Terrasse 2", "3 × Limonade"], time: "01:00" },
];

type Mode = "page" | "overlay" | "record";

const START_DELAY = 250;
const OVERLAY_LENGTH = 6300; // durée de l'intro avant le fondu vers la page

// Heure de lancement de l'intro d'ouverture, gardée même si le composant est remonté :
// l'intro reprend où elle en était au lieu de recommencer.
let overlayStartedAt: number | null = null;

export function IntroAnimation({ mode = "page", onDone }: { mode?: Mode; onDone?: () => void }) {
  const recording = mode === "record";
  const overlay = mode === "overlay";
  const wrap = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const exiting = useRef(false);
  const onDoneRef = useRef(onDone);
  const [scale, setScale] = useState(1);
  const [run, setRun] = useState(0);

  useEffect(() => {
    onDoneRef.current = onDone;
  }, [onDone]);

  // Fin de l'intro (overlay) : fondu rapide vers la page, puis on la retire.
  // Filet de sécurité : on termine même si l'événement de fin d'animation n'arrive pas.
  const exit = useCallback(() => {
    if (exiting.current) return;
    exiting.current = true;
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      onDoneRef.current?.();
    };
    const a = wrap.current?.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 420, easing: "ease", fill: "forwards" });
    if (a) a.onfinish = finish;
    setTimeout(finish, 700);
  }, []);

  useEffect(() => {
    // Paysage : toute la scène tient à l'écran. Portrait (téléphone) : on cadre sur le centre.
    const fit = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      setScale(w >= h ? Math.min(w / 1920, h / 1080) : w / 760);
    };
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  const start = useCallback(() => {
    const s = stage.current;
    if (!s) return;
    s.getAnimations({ subtree: true }).forEach((a) => a.cancel());
    const q = (sel: string) => s.querySelector(sel);
    const qa = (sel: string) => s.querySelectorAll(sel);

    // Fond : encre → crème pendant la mise au point.
    fx(wrap.current, [{ backgroundColor: INK }, { backgroundColor: CREAM }], 1450, 850, EASE_IN_OUT);

    // Téléphone (portrait) : on voit d'abord toute la salle, puis la caméra s'approche.
    const vw = window.innerWidth;
    if (vw < window.innerHeight) {
      const far = `translate(-50%, -50%) scale(${vw / 1600})`;
      const near = `translate(-50%, -50%) scale(${vw / 760})`;
      fx(s, [{ transform: far }, { transform: near }], 1400, 1300, EASE_IN_OUT);
    }
    fx(q("[data-glow]"), [{ opacity: 1 }, { opacity: 0 }], 1450, 700, "ease");

    // Scène 1 : les éléments entrent (une seule entrée par élément, légère montée).
    qa("[data-enter]").forEach((el, i) =>
      fx(el, [{ opacity: 0, transform: "translateY(16px)" }, { opacity: 1, transform: "none" }], [0, 90, 160][i] ?? 0, 600),
    );

    // Le serveur accepte, un ticket change de colonne.
    fx(q("[data-accept]"), [{ transform: "scale(1)" }, { transform: "scale(0.95)" }, { transform: "scale(1)" }], 650, 260, "ease-out");
    fx(q("[data-accept]"), [{ boxShadow: "0 0 0 0 rgba(79,122,94,0.5)" }, { boxShadow: "0 0 0 10px rgba(79,122,94,0)" }], 700, 500, "ease-out");

    // Les textes s'effacent : il ne reste que les formes.
    qa("[data-content]").forEach((el) => fx(el, [{ opacity: 1 }, { opacity: 0 }], 1400, 320, "ease"));
    qa("[data-board], [data-card], [data-phone]").forEach((el) =>
      fx(el, [{ boxShadow: "0 30px 60px -20px rgba(0,0,0,0.6)" }, { boxShadow: "0 0 0 0 rgba(0,0,0,0)" }], 1400, 900, EASE_IN_OUT),
    );

    // Tableau cuisine → plateau.
    const tray = bar(10, 110, 48);
    play(q("[data-board]"), [
      { at: 0, l: 170, t: 262, w: 700, h: 540, r: "28px", bg: CREAM },
      { at: 1400, l: 170, t: 262, w: 700, h: 540, r: "28px", bg: CREAM, easing: EASE_IN_OUT },
      { at: 2300, l: 620, t: 400, w: 520, h: 260, r: "22px", bg: "#efe4d3", easing: EASE_OUT },
      { at: 3400, ...tray, r: `${SW / 2}px`, bg: TERRA },
    ]);

    // Carte serveur → dessus de l'assiette.
    const plateTop = bar(18, 66, 40, LAND);
    play(q("[data-card]"), [
      { at: 0, l: 790, t: 150, w: 420, h: 236, r: "24px", bg: CREAM },
      { at: 1400, l: 790, t: 150, w: 420, h: 236, r: "24px", bg: CREAM, easing: EASE_IN_OUT },
      { at: 2300, l: 700, t: 330, w: 300, h: 150, r: "18px", bg: "#f6eee2", easing: EASE_OUT },
      { at: 3480, ...plateTop, r: `${SW / 2}px`, bg: TERRA },
    ]);

    // Téléphone → verre (le contour du téléphone devient le verre).
    const gl = 690 + 79 * K - SW / 2;
    const gt = 312.5 + 22 * K - LAND;
    const gb = 312.5 + 46.5 * K + SW / 2 - LAND;
    play(q("[data-phone]"), [
      { at: 0, l: 1300, t: 206, w: 340, h: 668, r: "54px", bg: CREAM, bw: 12, bc: "#120e0c", btc: "#120e0c" },
      { at: 1400, l: 1300, t: 206, w: 340, h: 668, r: "54px", bg: CREAM, bw: 12, bc: "#120e0c", btc: "#120e0c", easing: EASE_IN_OUT },
      { at: 2300, l: 1030, t: 300, w: 180, h: 330, r: "36px", bg: "#f6eee2", bw: 10, bc: "#3a2f29", btc: "#3a2f29", easing: EASE_OUT },
      { at: 3600, l: gl, t: gt, w: (96 - 79) * K + SW, h: gb - gt, r: `0 0 ${SW}px ${SW}px`, bg: "rgba(251,246,238,0)", bw: SW, bc: TERRA, btc: T },
    ]);

    // Tickets → le plat (4 tirets), légèrement décalés.
    qa("[data-ticket]").forEach((el, i) => {
      const tk = tickets[i];
      const frames: Frame[] = [{ at: 0, ...tk.start, w: 200, h: 112, r: "14px", bg: "#ffffff" }];
      if (tk.moves) {
        frames.push({ at: 820, ...tk.start, w: 200, h: 112, r: "14px", bg: "#ffffff", easing: EASE_OUT });
        frames.push({ at: 1250, l: 414, t: 514, w: 200, h: 112, r: "14px", bg: "#ffffff" });
      }
      frames.push({ at: 1400, ...(tk.moves ? { l: 414, t: 514 } : tk.start), w: 200, h: 112, r: "14px", bg: "#ffffff", easing: EASE_IN_OUT });
      frames.push({ at: 2300, ...tk.mid, w: 150, h: 54, r: "10px", bg: "#fbf6ee", easing: EASE_OUT });
      frames.push({ at: 3500 + i * 60, ...tk.end, r: `${SW / 2}px`, bg: TERRA });
      play(el, frames);
    });

    // Le vrai logo prend le relais (fondu court), puis l'assiette et le verre se posent.
    qa("[data-morph]").forEach((el) => fx(el, [{ opacity: 1 }, { opacity: 0 }], 3620, 160, "linear"));
    fx(q("[data-logo]"), [{ opacity: 0 }, { opacity: 1 }], 3600, 160, "linear");
    fx(q("[data-foot]"), [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], 3560, 420);
    qa("[data-land]").forEach((el, i) =>
      fx(el, [{ transform: `translateY(${-LAND / K}px)` }, { transform: "translateY(0)" }], 3760 + i * 70, 520),
    );

    // Le nom apparaît sous le logo, lettre par lettre.
    qa("[data-letter]").forEach((el, i) =>
      fx(el, [{ opacity: 0, transform: "translateY(10px)", filter: "blur(3px)" }, { opacity: 1, transform: "none", filter: "blur(0)" }], 4350 + [0, 55, 100, 140, 175][i], 560),
    );
    fx(q("[data-tagline]"), [{ opacity: 0 }, { opacity: 1 }], 4950, 600, "ease");
  }, []);

  useEffect(() => {
    // En mode enregistrement, c'est le script de capture qui lance l'animation.
    if (recording) {
      (window as unknown as { __tempoStart?: () => void }).__tempoStart = start;
      return;
    }
    if (!overlay) {
      const id = setTimeout(start, 500);
      return () => clearTimeout(id);
    }

    // Intro d'ouverture : si elle a déjà démarré (composant remonté), on reprend au même point.
    const now = performance.now();
    if (overlayStartedAt === null) overlayStartedAt = now + START_DELAY;
    const elapsed = now - overlayStartedAt;
    const id = setTimeout(() => {
      start();
      if (elapsed > 0) {
        stage.current?.getAnimations({ subtree: true }).forEach((a) => (a.currentTime = elapsed));
        wrap.current?.getAnimations().forEach((a) => (a.currentTime = elapsed));
      }
    }, Math.max(0, -elapsed));
    const end = setTimeout(exit, Math.max(0, OVERLAY_LENGTH - elapsed));
    return () => {
      clearTimeout(id);
      clearTimeout(end);
    };
  }, [start, run, recording, overlay, exit]);

  return (
    <div
      ref={wrap}
      data-intro-overlay={overlay ? "" : undefined}
      className={`fixed inset-0 overflow-hidden ${overlay ? "z-[60]" : ""}`}
      style={{ background: INK }}
      aria-hidden={overlay ? "true" : undefined}
    >
      <div
        ref={stage}
        className="absolute left-1/2 top-1/2 h-[1080px] w-[1920px] overflow-hidden"
        style={{ transform: `translate(-50%, -50%) scale(${scale})` }}
      >
        {/* Lueurs chaudes derrière la scène */}
        <div data-glow className="pointer-events-none absolute inset-0">
          <div className="absolute left-[140px] top-[220px] h-[620px] w-[760px] rounded-full bg-[#a8421f] opacity-25 blur-[140px]" />
          <div className="absolute left-[1230px] top-[200px] h-[640px] w-[460px] rounded-full bg-[#e8ad3f] opacity-15 blur-[140px]" />
        </div>

        {/* Tableau cuisine */}
        <div data-enter className="absolute inset-0" style={{ opacity: 0 }}>
          <div data-board data-morph className="absolute overflow-hidden shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)]">
            <div data-content className="p-6 text-ink">
              <div className="flex items-center justify-between">
                <p className="font-display text-[34px] font-semibold">Cuisine</p>
                <p className="text-[18px] text-muted">Service du soir · 20:47</p>
              </div>
              <div className="mt-5 grid grid-cols-3 gap-5 text-[17px] font-semibold uppercase tracking-wider">
                <p className="text-terra">En attente</p>
                <p className="text-[#b47a12]">En préparation</p>
                <p className="text-sage">Prêt</p>
              </div>
            </div>
          </div>
          {tickets.map((tk, i) => (
            <div
              key={i}
              data-ticket
              data-morph
              className="absolute overflow-hidden ring-1 ring-[#e6d9c6]"
              style={{ left: tk.start.l, top: tk.start.t }}
            >
              <div data-content className="flex h-full flex-col justify-between p-3.5 text-ink">
                <div>
                  <p className="text-[16px] font-semibold">{tk.label[0]}</p>
                  {tk.label.slice(1).map((x) => (
                    <p key={x} className={`text-[14px] ${x.startsWith("sans") ? "text-terra" : "text-muted"}`}>{x}</p>
                  ))}
                </div>
                <p className="self-end text-[14px] tabular-nums text-muted">{tk.time}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Carte serveur */}
        <div data-enter className="absolute inset-0" style={{ opacity: 0 }}>
          <div data-card data-morph className="absolute overflow-hidden shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)]">
            <div data-content className="p-7 text-ink">
              <p className="flex items-center gap-3 text-[20px] font-semibold text-terra">
                <span className="h-3 w-3 rounded-full bg-terra" />
                Nouvelle commande
              </p>
              <p className="mt-2 font-display text-[34px] font-semibold">Table 12 · 3 plats</p>
              <div className="mt-5 flex gap-3 text-[19px]">
                <span data-accept className="flex-1 rounded-2xl bg-sage py-3 text-center text-white">Accepter</span>
                <span className="flex-1 rounded-2xl bg-sand py-3 text-center">Refuser</span>
              </div>
            </div>
          </div>
        </div>

        {/* Téléphone client */}
        <div data-enter className="absolute inset-0" style={{ opacity: 0 }}>
          <div data-phone data-morph className="absolute overflow-hidden border-solid shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)]">
            <div data-content className="h-full text-ink">
              <div className="bg-terra px-6 pb-6 pt-10 text-cream">
                <p className="text-[15px] uppercase tracking-widest">Table 12</p>
                <p className="font-display text-[34px] font-semibold">Chez Lucie</p>
              </div>
              <div className="space-y-3 p-4">
                {[
                  ["Burger maison", "16,50 €"],
                  ["Risotto aux cèpes", "18,00 €"],
                  ["Tarte du jour", "8,00 €"],
                ].map(([n, p]) => (
                  <div key={n} className="rounded-2xl bg-white p-4 ring-1 ring-[#e6d9c6]">
                    <div className="flex justify-between text-[18px] font-semibold">
                      <span>{n}</span>
                      <span className="tabular-nums">{p}</span>
                    </div>
                    <div className="mt-2 flex gap-1.5">
                      <span className="rounded bg-[#e8ad3f]/25 px-2 py-0.5 text-[13px]">Gluten</span>
                      <span className="rounded bg-[#e8ad3f]/25 px-2 py-0.5 text-[13px]">Lait</span>
                    </div>
                  </div>
                ))}
                <div className="flex justify-between gap-3 whitespace-nowrap rounded-2xl bg-ink px-4 py-4 text-[16px] text-cream">
                  <span>Envoyer ma commande</span>
                  <span className="tabular-nums">34,50 €</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Logo final (identique au SVG de marque) */}
        <svg
          data-logo
          viewBox="0 0 120 60"
          className="absolute"
          style={{ left: 690, top: 312.5, width: 120 * K, height: 60 * K, opacity: 0 }}
          fill="none"
          stroke={TERRA}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-label="Logo TEMPO"
        >
          <path d="M10 48 H110" />
          <g data-land>
            <path d="M18 40 H66" />
            <path data-foot pathLength={1} strokeDasharray="1" d="M30 40 L34 46.5 H50 L54 40" />
            <path d="M30 36.5 H35 M39.5 36.5 H44.5 M49 36.5 H54 M36.5 32 H47.5" />
          </g>
          <g data-land>
            <path d="M79 22 L80.5 46.5 H94.5 L96 22" />
          </g>
        </svg>

        {/* Nom + signature */}
        <div className="absolute inset-x-0 top-[575px] text-center">
          <p className="font-display text-[132px] font-semibold leading-none tracking-[-0.03em] text-ink">
            {"tempo".split("").map((c, i) => (
              <span key={i} data-letter className="inline-block opacity-0">
                {c}
              </span>
            ))}
          </p>
          <p data-tagline className="mt-6 text-[30px] text-muted opacity-0">
            La commande à table, sans la course
          </p>
        </div>
      </div>

      {mode === "page" && (
        <button
          onClick={() => setRun((n) => n + 1)}
          className="press fixed bottom-6 right-6 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-cream"
        >
          Rejouer
        </button>
      )}
      {overlay && (
        <button
          onClick={exit}
          className="press fixed bottom-6 right-6 rounded-full bg-[#fbf6ee]/90 px-5 py-2.5 text-sm font-medium text-ink ring-1 ring-[#e6d9c6]"
        >
          Passer l&apos;intro
        </button>
      )}
    </div>
  );
}
