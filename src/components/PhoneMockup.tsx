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
            <p className="text-xs text-cream/80">Table 12</p>
            <p className="font-display text-2xl font-medium">Chez Lucie</p>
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
                    <p className="text-sm font-medium">{it.name}</p>
                    <p className="text-xs text-muted">{it.note}</p>
                  </div>
                  <p className="shrink-0 whitespace-nowrap text-sm font-medium tabular-nums">{it.price}</p>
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
              <span className="font-medium tabular-nums">34,50 €</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
