const items = [
  { name: "Burger maison", note: "Cheddar affiné, frites fraîches", price: "16,50 €", tags: ["Gluten", "Lait"] },
  { name: "Risotto aux cèpes", note: "Parmesan 24 mois", price: "18,00 €", tags: ["Lait"] },
  { name: "Tarte du jour", note: "Pâte sablée maison", price: "8,00 €", tags: ["Gluten", "Œufs"] },
];

export function PhoneMockup() {
  return (
    <div className="relative mx-auto w-full max-w-[18rem] sm:max-w-[19rem]" aria-hidden="true">
      {/* Phone */}
      <div className="rounded-[2.75rem] bg-ink p-2.5 shadow-[0_24px_48px_-12px_rgb(35_28_24/0.35)]">
        <div className="overflow-hidden rounded-[2.25rem] bg-cream">
          <div className="bg-terra px-5 pb-5 pt-8 text-cream">
            <p className="text-xs uppercase tracking-widest">Table 12</p>
            <p className="font-display text-2xl font-semibold">Chez Lucie</p>
          </div>
          <div className="flex gap-2 px-4 pt-4 text-xs">
            <span className="rounded-full bg-ink px-3 py-1 text-cream">Plats</span>
            <span className="rounded-full bg-sand px-3 py-1">Desserts</span>
            <span className="rounded-full bg-sand px-3 py-1">Boissons</span>
          </div>
          <ul className="space-y-3 p-4">
            {items.map((it) => (
              <li key={it.name} className="rounded-2xl bg-white p-3 ring-1 ring-line">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-sm font-semibold">{it.name}</p>
                    <p className="text-xs text-muted">{it.note}</p>
                  </div>
                  <p className="shrink-0 whitespace-nowrap text-sm font-semibold tabular-nums">{it.price}</p>
                </div>
                <div className="mt-2 flex items-center justify-between">
                  <div className="flex gap-1">
                    {it.tags.map((t) => (
                      <span key={t} className="rounded bg-saffron/25 px-1.5 py-0.5 text-[11px] text-ink">
                        {t}
                      </span>
                    ))}
                  </div>
                  <svg viewBox="0 0 24 24" className="h-6 w-6 rounded-full bg-terra p-1 text-cream">
                    <path d="M12 6v12M6 12h12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                  </svg>
                </div>
              </li>
            ))}
          </ul>
          <div className="px-4 pb-14">
            <div className="flex items-center justify-between gap-2 whitespace-nowrap rounded-2xl bg-ink px-4 py-3 text-sm text-cream">
              <span>Envoyer ma commande</span>
              <span className="font-semibold tabular-nums">34,50 €</span>
            </div>
          </div>
        </div>
      </div>

      {/* 1. La commande arrive chez le serveur */}
      <div className="notify-in absolute -right-4 -top-8 w-40 sm:top-5 rounded-2xl bg-white p-3 shadow-[0_12px_28px_-8px_rgb(35_28_24/0.3)] ring-1 ring-line sm:-right-16 sm:w-48">
        <p className="flex items-center gap-2 text-xs font-semibold text-terra">
          <span className="pulse-soft h-2 w-2 rounded-full bg-terra" />
          Nouvelle commande
        </p>
        <p className="mt-1 text-sm font-semibold">Table 12 · 3 plats</p>
        <div className="mt-2 flex gap-1.5 text-xs">
          <span className="flex-1 rounded-lg bg-sage py-1 text-center text-white">Accepter</span>
          <span className="flex-1 rounded-lg bg-sand py-1 text-center">Refuser</span>
        </div>
      </div>

      {/* 2. Puis elle part en cuisine */}
      <div className="status-in absolute -bottom-6 -left-3 w-44 rounded-2xl bg-white p-3 shadow-[0_12px_28px_-8px_rgb(35_28_24/0.3)] ring-1 ring-line sm:-left-14">
        <p className="text-xs text-muted">Cuisine</p>
        <p className="text-sm font-semibold">Risotto aux cèpes</p>
        <p className="mt-1 inline-block rounded-full bg-saffron/30 px-2 py-0.5 text-xs font-medium">
          En préparation
        </p>
      </div>
    </div>
  );
}
