/* Les quatre écrans réels du produit, dans l'ordre d'une commande. */

function GuestScreen() {
  return (
    <div className="rounded-2xl bg-white p-3 ring-1 ring-line">
      <p className="text-[11px] uppercase tracking-widest text-muted">Table 12 · votre panier</p>
      <ul className="mt-2 space-y-1.5 text-sm">
        <li className="flex justify-between"><span>1 × Risotto aux cèpes</span><span className="tabular-nums">18,00 €</span></li>
        <li className="flex justify-between"><span>1 × Burger maison</span><span className="tabular-nums">16,50 €</span></li>
        <li className="text-xs italic text-muted">« sans oignons, svp »</li>
      </ul>
      <div className="mt-3 rounded-xl bg-ink py-2 text-center text-sm text-cream">Envoyer ma commande</div>
    </div>
  );
}

function WaiterScreen() {
  return (
    <div className="rounded-2xl bg-white p-3 ring-1 ring-line">
      <p className="flex items-center gap-2 text-xs font-semibold text-terra">
        <span className="h-2 w-2 rounded-full bg-terra" />
        Nouvelle commande · il y a 12 s
      </p>
      <p className="mt-1 font-semibold">Table 12 · 2 plats</p>
      <p className="text-xs text-muted">Burger maison : sans oignons</p>
      <div className="mt-3 flex gap-2 text-sm">
        <span className="flex-1 rounded-xl bg-sage py-2 text-center text-white">Accepter</span>
        <span className="flex-1 rounded-xl bg-sand py-2 text-center">Refuser</span>
      </div>
    </div>
  );
}

function KitchenTicket() {
  return (
    <div className="rounded-2xl bg-[#fffdf8] p-3 ring-1 ring-line">
      <div className="flex items-baseline justify-between border-b border-dashed border-line pb-2">
        <p className="font-semibold">Bon cuisine</p>
        <p className="text-xs tabular-nums text-muted">Table 12 · 20:47</p>
      </div>
      <ul className="space-y-1 py-2 text-sm">
        <li>1 × Risotto aux cèpes</li>
        <li>
          1 × Burger maison{" "}
          <span className="rounded bg-saffron/30 px-1 text-xs font-medium">sans oignons</span>
        </li>
      </ul>
      <div className="flex gap-2 text-sm">
        <span className="flex-1 rounded-xl bg-saffron/30 py-2 text-center">En préparation</span>
        <span className="flex-1 rounded-xl bg-ink py-2 text-center text-cream">Prêt</span>
      </div>
    </div>
  );
}

const tables = [
  { n: "1", s: "free" },
  { n: "2", s: "busy", t: "24 min" },
  { n: "3", s: "wait", t: "1 min" },
  { n: "4", s: "busy", t: "41 min" },
  { n: "5", s: "ready", t: "Prêt" },
  { n: "6", s: "free" },
] as const;

const tableStyle: Record<string, string> = {
  free: "bg-cream text-muted ring-1 ring-line",
  busy: "bg-sand text-ink ring-1 ring-line",
  wait: "bg-terra text-cream",
  ready: "bg-sage text-white",
};

function FloorScreen() {
  return (
    <div className="rounded-2xl bg-white p-3 ring-1 ring-line">
      <p className="text-[11px] uppercase tracking-widest text-muted">Salle en direct</p>
      <div className="mt-2 grid grid-cols-3 gap-2">
        {tables.map((t) => (
          <div key={t.n} className={`rounded-xl px-2 py-2 text-center ${tableStyle[t.s]}`}>
            <p className="text-sm font-semibold">T{t.n}</p>
            <p className="text-[11px] tabular-nums">{"t" in t ? t.t : "Libre"}</p>
          </div>
        ))}
      </div>
      <p className="mt-2 text-[11px] text-muted">
        <span className="font-medium text-terra">Terracotta</span> : attend le serveur ·{" "}
        <span className="font-medium text-sage">vert</span> : prêt à servir
      </p>
    </div>
  );
}

const steps = [
  {
    who: "Le client",
    title: "commande quand il est prêt",
    text: "Il scanne le QR code de sa table : votre carte s'ouvre, avec photos, prix et allergènes. Rien à télécharger.",
    screen: <GuestScreen />,
  },
  {
    who: "Le serveur",
    title: "valide d'un geste",
    text: "Chaque commande passe par lui. Il est prévenu même téléphone en poche, et peut aussi saisir celle d'un client sans téléphone.",
    screen: <WaiterScreen />,
  },
  {
    who: "La cuisine et le bar",
    title: "reçoivent un bon lisible",
    text: "Chaque poste ne voit que ses plats, avec les remarques bien visibles. Les retards ressortent tout seuls.",
    screen: <KitchenTicket />,
  },
  {
    who: "Vous",
    title: "voyez toute la salle",
    text: "Chaque table, son statut et depuis combien de temps elle attend. Un plat épuisé ? Il disparaît de la carte en un geste.",
    screen: <FloorScreen />,
  },
];

export function ServiceFlow() {
  return (
    <ol className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((s, i) => (
        <li key={s.who} className="flex flex-col">
          <div aria-hidden="true">{s.screen}</div>
          <p className="mt-6 flex items-baseline gap-2 text-sm font-medium text-terra">
            <span className="tabular-nums">{i + 1}.</span>
            {s.who}
          </p>
          <h3 className="mt-1 text-xl font-semibold">{s.title}</h3>
          <p className="mt-2 leading-relaxed text-muted">{s.text}</p>
        </li>
      ))}
    </ol>
  );
}
