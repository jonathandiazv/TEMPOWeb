/* eslint-disable @next/next/no-img-element */
import { Logo } from "@/components/Logo";
import { PhoneMockup } from "@/components/PhoneMockup";
import { Dish3D } from "@/components/Dish3D";
import { founders, site } from "@/lib/site";

const nav = [
  { href: "#comment", label: "Comment ça marche" },
  { href: "#equipe", label: "Pour votre équipe" },
  { href: "#nous", label: "Qui sommes-nous" },
  { href: "#faq", label: "Questions" },
];

const pains = [
  {
    title: "Des clients qui attendent",
    text: "Pour avoir la carte, pour commander, pour un deuxième verre, pour l'addition. Chaque minute d'attente se ressent sur l'expérience… et sur le ticket.",
  },
  {
    title: "Des serveurs qui courent",
    text: "Prendre la commande, la noter, la porter en cuisine, revenir pour une question. En plein coup de feu, les allers-retours épuisent l'équipe.",
  },
  {
    title: "Des bons mal lus en cuisine",
    text: "Une écriture pressée, un « sans oignons » oublié, un plat qui part en retard. Les petites erreurs coûtent cher en fin de service.",
  },
];

const steps = [
  { n: "1", title: "Le client scanne", text: "Le QR code posé sur la table ouvre votre carte, à vos couleurs. Rien à télécharger." },
  { n: "2", title: "Il commande", text: "Photos, prix, allergènes, un petit mot pour la cuisine. Il envoie quand il est prêt." },
  { n: "3", title: "Le serveur valide", text: "Il reçoit la commande sur son téléphone et l'accepte d'un geste. Il garde toujours la main." },
  { n: "4", title: "Cuisine et bar préparent", text: "Chaque poste reçoit uniquement ses bons, clairs et lisibles. Le client suit l'avancée en direct." },
];

const roles = [
  {
    who: "Vos clients",
    points: [
      "Commandent à leur rythme, sans attendre qu'on passe",
      "Voient les photos et les allergènes de chaque plat",
      "Appellent le serveur ou demandent l'addition d'un bouton",
      "Suivent leur commande : acceptée, en préparation, prête",
    ],
  },
  {
    who: "Vos serveurs",
    points: [
      "Sont prévenus de chaque commande, même téléphone en poche",
      "Acceptent ou refusent en un geste, avec un motif",
      "Voient d'un coup d'œil quelles tables les attendent",
      "Prennent encore la commande à l'oral pour ceux qui préfèrent",
    ],
  },
  {
    who: "Votre cuisine et votre bar",
    points: [
      "Reçoivent des bons clairs, sans erreur de lecture",
      "Ne voient que ce qui les concerne",
      "Repèrent immédiatement les plats en retard",
      "Indiquent « prêt » d'un seul bouton",
    ],
  },
  {
    who: "Vous",
    points: [
      "Voyez toute votre salle en direct, table par table",
      "Suivez votre chiffre, votre panier moyen et vos temps d'attente",
      "Modifiez la carte, les prix ou un plat épuisé en quelques secondes",
      "Savez quels plats se vendent le mieux",
    ],
  },
];

const faq = [
  {
    q: "Mes clients doivent-ils télécharger une application ?",
    a: "Non. Ils scannent le QR code avec l'appareil photo de leur téléphone et la carte s'ouvre directement. Rien à installer, aucun compte à créer.",
  },
  {
    q: "Est-ce que TEMPO remplace mes serveurs ?",
    a: "Non, et c'est voulu. Chaque commande passe par un serveur qui la valide. TEMPO leur enlève les allers-retours inutiles pour qu'ils aient plus de temps pour conseiller et soigner l'accueil.",
  },
  {
    q: "Et pour les clients qui n'ont pas de téléphone ?",
    a: "Le serveur prend leur commande comme d'habitude et la saisit en quelques secondes sur son téléphone. Elle part en cuisine exactement comme les autres.",
  },
  {
    q: "Comment se passe le paiement ?",
    a: "Comme aujourd'hui, avec votre caisse et votre terminal. Le client demande l'addition depuis son téléphone, le serveur est prévenu, et la table est libérée une fois réglée.",
  },
  {
    q: "Et si le réseau est mauvais en terrasse ?",
    a: "TEMPO est conçu pour fonctionner avec une connexion faible et se reconnecte tout seul. Avant de démarrer, nous vérifions ensemble la couverture de votre salle et de votre terrasse.",
  },
  {
    q: "Combien de temps pour être prêt ?",
    a: "Environ une semaine : nous mettons votre carte en ligne, installons les tablettes en cuisine et au bar, formons l'équipe (une demi-heure par poste) et faisons un service de répétition. Nous sommes sur place pour votre premier vrai service.",
  },
  {
    q: "Que deviennent les données de mes clients ?",
    a: "Vos clients restent anonymes : nous ne leur demandons ni nom, ni e-mail, ni téléphone. Les données sont hébergées en Europe.",
  },
];

function Check() {
  return (
    <svg viewBox="0 0 20 20" className="mt-0.5 h-5 w-5 shrink-0 text-sage" aria-hidden="true">
      <path d="M5 10.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Home() {
  const mail = `mailto:${site.contactEmail}?subject=${encodeURIComponent("Démo TEMPO pour mon restaurant")}`;

  return (
    <>
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-line/70 bg-cream/85 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <a href="#" aria-label="TEMPO, accueil">
            <Logo />
          </a>
          <nav className="hidden gap-7 text-sm text-muted md:flex">
            {nav.map((n) => (
              <a key={n.href} href={n.href} className="hover:text-ink">
                {n.label}
              </a>
            ))}
          </nav>
          <a href="#contact" className="press rounded-full bg-terra px-4 py-2 text-sm font-medium text-cream hover:bg-terra-dark">
            Réserver une démo
          </a>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="mx-auto grid max-w-6xl items-center gap-14 px-4 pb-20 pt-14 sm:px-6 md:grid-cols-[1.1fr_1fr] md:pt-20">
          <div>
            <h1 className="text-[2.6rem] font-semibold leading-[1.05] sm:text-6xl">
              Vos clients commandent quand ils veulent.{" "}
              <span className="text-terra">Vos serveurs gardent la main.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
              TEMPO, c&apos;est la commande à table par QR code : moins d&apos;allers-retours pour
              l&apos;équipe, des bons clairs en cuisine et des clients qui n&apos;attendent plus pour
              commander. Prêt en une semaine, sans changer votre façon de travailler.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#contact" className="press rounded-full bg-terra px-6 py-3.5 text-center font-medium text-cream hover:bg-terra-dark">
                Réserver une démo gratuite
              </a>
              <a href="#comment" className="press rounded-full px-6 py-3.5 text-center font-medium ring-1 ring-line hover:bg-sand">
                Voir comment ça marche
              </a>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
              <li className="flex gap-1.5"><Check />Rien à installer pour vos clients</li>
              <li className="flex gap-1.5"><Check />Chaque commande validée par un serveur</li>
              <li className="flex gap-1.5"><Check />Accompagnement sur place</li>
            </ul>
          </div>
          <PhoneMockup />
        </section>

        {/* Pains */}
        <section className="bg-ink py-20 text-cream">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2 className="max-w-2xl text-3xl font-semibold sm:text-4xl">
              Le coup de feu, vous connaissez. <span className="text-saffron">La course, plus forcément.</span>
            </h2>
            <div className="mt-12 grid gap-8 md:grid-cols-3">
              {pains.map((p) => (
                <div key={p.title} className="border-t border-cream/20 pt-6">
                  <h3 className="text-xl font-semibold">{p.title}</h3>
                  <p className="mt-3 leading-relaxed text-cream/70">{p.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="comment" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-24 sm:px-6">
          <h2 className="max-w-2xl text-3xl font-semibold sm:text-4xl">
            Comment ça marche ? De la table à la cuisine, en quatre gestes.
          </h2>
          <ol className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.n} className="relative">
                <div className="flex items-center gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-terra font-display text-lg font-semibold text-cream">
                    {s.n}
                  </span>
                  {i < steps.length - 1 && (
                    <span className="hidden h-px flex-1 bg-line lg:block" />
                  )}
                </div>
                <h3 className="mt-5 text-xl font-semibold">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{s.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Roles */}
        <section id="equipe" className="scroll-mt-20 bg-sand py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2 className="max-w-2xl text-3xl font-semibold sm:text-4xl">
              Chacun y gagne, de la salle au bureau.
            </h2>
            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {roles.map((r) => (
                <div key={r.who} className="rounded-3xl bg-cream p-7 ring-1 ring-line">
                  <h3 className="text-2xl font-semibold">{r.who}</h3>
                  <ul className="mt-5 space-y-3">
                    {r.points.map((p) => (
                      <li key={p} className="flex gap-2.5 leading-relaxed">
                        <Check />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Wow */}
        <section className="mx-auto grid max-w-6xl items-center gap-14 px-4 py-24 sm:px-6 md:grid-cols-2">
          <Dish3D />
          <div>
            <h2 className="text-3xl font-semibold sm:text-4xl">
              Donnez envie avant même la première bouchée.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-muted">
              Vos plats phares peuvent apparaître en 3D sur la carte. Le client le fait tourner du bout du
              doigt, ou le pose virtuellement sur sa table pour voir la vraie taille de l&apos;assiette.
              Essayez ici, depuis votre téléphone.
            </p>
            <div className="mt-8 rounded-3xl bg-white p-6 ring-1 ring-line">
              <h3 className="text-xl font-semibold">Un jeu pour patienter… et un dessert à gagner</h3>
              <p className="mt-2 leading-relaxed text-muted">
                En attendant leurs plats, les convives d&apos;une même table s&apos;affrontent dans un petit quiz,
                chacun sur son téléphone. Celui qui bat le record du jour gagne l&apos;offre de votre choix,
                un dessert offert par exemple. De quoi faire parler de vous.
              </p>
            </div>
          </div>
        </section>

        {/* Human */}
        <section className="px-4 sm:px-6">
          <div className="mx-auto max-w-6xl rounded-[2rem] bg-terra px-6 py-16 text-center text-cream sm:px-16">
            <h2 className="mx-auto max-w-3xl text-3xl font-semibold sm:text-4xl">
              TEMPO ne remplace pas vos serveurs. Il leur rend du temps.
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-cream">
              L&apos;accueil, le conseil, le sourire restent leur métier. Nous enlevons simplement les
              allers-retours qui ne servent à rien, pour qu&apos;ils soient là où ça compte : auprès de vos clients.
            </p>
          </div>
        </section>

        {/* Founders */}
        <section id="nous" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-24 sm:px-6">
          <h2 className="max-w-2xl text-3xl font-semibold sm:text-4xl">
            Qui sommes-nous ? Des visages, pas un standard.
          </h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
            Nous sommes une jeune équipe, et nous l&apos;assumons avec plaisir : vous avez affaire directement
            aux fondateurs, qui viennent installer TEMPO chez vous et restent joignables pendant le service.
          </p>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {founders.map((f) => (
              <article key={f.name} className="rounded-3xl bg-white p-7 ring-1 ring-line">
                <div className="flex items-center gap-5">
                  <img
                    src={f.photo}
                    alt={f.name}
                    width={96}
                    height={96}
                    className="h-24 w-24 rounded-full object-cover ring-4 ring-sand"
                  />
                  <div>
                    <h3 className="text-2xl font-semibold">{f.name}</h3>
                    <p className="text-terra">{f.role}</p>
                  </div>
                </div>
                <div className="mt-6 space-y-4 leading-relaxed text-muted">
                  {f.bio.map((b) => (
                    <p key={b}>{b}</p>
                  ))}
                </div>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {f.facts.map((x) => (
                    <li key={x} className="rounded-full bg-sand px-3 py-1 text-sm">
                      {x}
                    </li>
                  ))}
                </ul>
                <a href={f.link} target="_blank" rel="noopener" className="mt-6 inline-block text-sm font-medium text-terra hover:underline">
                  En savoir plus sur {f.name.split(" ")[0]} →
                </a>
              </article>
            ))}
            <article className="flex min-h-72 flex-col items-center justify-center rounded-3xl border-2 border-dashed border-line p-7 text-center">
              <div className="flex h-24 w-24 items-center justify-center rounded-full bg-sand font-display text-3xl text-muted">
                ?
              </div>
              <h3 className="mt-5 text-2xl font-semibold">Notre co-fondateur</h3>
              <p className="mt-2 text-muted">Présentation à venir.</p>
            </article>
          </div>
        </section>

        {/* Pilot */}
        <section className="bg-ink py-24 text-cream">
          <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 md:grid-cols-2">
            <div>
              <h2 className="text-3xl font-semibold sm:text-4xl">
                Devenez l&apos;un de nos premiers restaurants partenaires.
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-cream/75">
                Nous lançons TEMPO avec une poignée de restaurants que nous accompagnons de près. Vos retours
                façonnent directement le produit, et vous profitez de conditions de lancement.
              </p>
            </div>
            <ul className="space-y-5 self-center">
              {[
                ["Installation sur place", "Carte en ligne, QR codes imprimés, tablettes en cuisine et au bar."],
                ["Formation de votre équipe", "Une demi-heure par poste, puis un service de répétition ensemble."],
                ["Présents au premier service", "Nous sommes à vos côtés le jour J, avec un plan B papier prévu."],
                ["Un contact direct", "Pas de standard : vous parlez aux fondateurs."],
              ].map(([t, d]) => (
                <li key={t} className="flex gap-3">
                  <Check />
                  <div>
                    <p className="font-semibold">{t}</p>
                    <p className="text-cream/70">{d}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="mx-auto max-w-3xl scroll-mt-20 px-4 py-24 sm:px-6">
          <h2 className="text-3xl font-semibold sm:text-4xl">Vos questions, nos réponses.</h2>
          <div className="mt-10 divide-y divide-line border-y border-line">
            {faq.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex cursor-pointer items-center justify-between gap-4 text-lg font-medium">
                  {f.q}
                  <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0 text-terra transition-transform duration-200 ease-(--ease-out) group-open:rotate-45" aria-hidden="true">
                    <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </summary>
                <p className="mt-3 leading-relaxed text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="scroll-mt-20 px-4 pb-24 sm:px-6">
          <div className="mx-auto max-w-6xl rounded-[2rem] bg-sand px-6 py-16 text-center sm:px-16">
            <h2 className="mx-auto max-w-2xl text-3xl font-semibold sm:text-5xl">
              Voyez TEMPO tourner dans votre restaurant.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lg text-muted">
              Une démo de 20 minutes, chez vous ou en visio. Vous testez avec votre téléphone, comme vos clients.
            </p>
            <a href={mail} className="press mt-8 inline-block rounded-full bg-terra px-8 py-4 font-medium text-cream hover:bg-terra-dark">
              Réserver ma démo gratuite
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-muted sm:flex-row sm:px-6">
          <Logo className="text-ink" />
          <p>© {new Date().getFullYear()} TEMPO · Fait en France</p>
          <div className="flex gap-5">
            <a href="#" className="hover:text-ink">Mentions légales</a>
            <a href="#" className="hover:text-ink">Confidentialité</a>
          </div>
        </div>
      </footer>
    </>
  );
}
