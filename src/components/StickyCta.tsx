"use client";

import { useEffect, useState } from "react";
import { contact } from "@/lib/site";

/* Barre d'action en bas d'écran, sur mobile : apparaît après le haut de page,
   disparaît quand la section contact est visible. */
export function StickyCta() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("hero");
    const contactEl = document.getElementById("contact");
    if (!hero || !contactEl) return;
    let pastHero = false;
    let atContact = false;
    const update = () => setShow(pastHero && !atContact);
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === hero) pastHero = !e.isIntersecting;
        if (e.target === contactEl) atContact = e.isIntersecting;
      }
      update();
    });
    io.observe(hero);
    io.observe(contactEl);
    return () => io.disconnect();
  }, []);

  return (
    <div
      data-show={show}
      aria-hidden={!show}
      className="sticky-cta fixed inset-x-0 bottom-0 z-40 border-t border-line bg-cream/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur md:hidden"
    >
      <div className="flex gap-2">
        <a
          href={contact.phoneHref}
          tabIndex={show ? 0 : -1}
          className="press flex flex-1 items-center justify-center gap-2 rounded-full py-3 font-medium ring-1 ring-line"
        >
          <PhoneIcon />
          Appeler
        </a>
        <a
          href="#contact"
          tabIndex={show ? 0 : -1}
          className="press flex-[1.6] rounded-full bg-terra py-3 text-center font-medium text-cream"
        >
          Devenir pilote
        </a>
      </div>
    </div>
  );
}

export function PhoneIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        d="M6.6 3.5h2.6l1.3 4.2-1.9 1.4a12 12 0 0 0 6.3 6.3l1.4-1.9 4.2 1.3v2.6a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}
