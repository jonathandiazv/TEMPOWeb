"use client";

import { useRef } from "react";

export function MobileNav({ links }: { links: { href: string; label: string }[] }) {
  const ref = useRef<HTMLDetailsElement>(null);
  return (
    <details ref={ref} className="group relative md:hidden">
      <summary
        className="press flex h-11 w-11 cursor-pointer items-center justify-center rounded-full ring-1 ring-line"
        aria-label="Ouvrir le menu"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
          <path
            className="group-open:hidden"
            d="M4 7h16M4 12h16M4 17h16"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            className="hidden group-open:block"
            d="M6 6l12 12M18 6L6 18"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </summary>
      <nav className="menu-in absolute right-0 top-14 w-60 rounded-2xl bg-white p-2 shadow-[0_16px_32px_-12px_rgb(35_28_24/0.3)] ring-1 ring-line">
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            onClick={() => ref.current?.removeAttribute("open")}
            className="block rounded-xl px-4 py-3 text-base hover:bg-sand"
          >
            {l.label}
          </a>
        ))}
      </nav>
    </details>
  );
}
