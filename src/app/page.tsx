import Image from "next/image";
import { Logo } from "@/components/Logo";
import { PhoneMockup } from "@/components/PhoneMockup";
import { Dish3D } from "@/components/Dish3D";
import { ServiceFlow } from "@/components/ServiceFlow";
import { MobileNav } from "@/components/MobileNav";
import { StickyCta, PhoneIcon } from "@/components/StickyCta";
import { IntroGate } from "@/components/IntroGate";
import { asset } from "@/lib/asset";
import { contact, mailtoPilot, PRIMARY_CTA } from "@/lib/site";

const nav = [
  { href: "#comment", label: "Comment ça marche" },
  { href: "#semaine", label: "Mise en place" },
  { href: "#nous", label: "Qui sommes-nous" },
  { href: "#faq", label: "Questions" },
  { href: "#contact", label: "Nous joindre" },
];

const tickets = [
  {
    time: "20:41",
    table: "Table 7",
    title: "Des clients qui attendent",
    text: "Pour la carte, pour commander, pour un deuxième verre, pour l'addition. Chaque minute d'attente se ressent sur l'expérience et sur le ticket.",
  },
  {
    time: "20:44",
    table: "Terrasse",
    title: "Des serveurs qui courent",
    text: "Prendre la commande, la noter, la porter en cuisine, revenir pour une question. En plein coup de feu, les allers-retours épuisent l'équipe.",
  },
  {
    time: "20:47",
    table: "Cuisine",
    title: "Un « sans oignons » oublié",
    text: "Une écriture pressée, un bon mal lu, un plat qui part en retard. Les petites erreurs coûtent cher en fin de service.",
  },
];

const week = [
  {
    day: "Jours 1–2",
    title: "Votre carte en ligne",
    text: "Nous saisissons vos plats, photos, prix et allergènes, et scannons en 3D trois à cinq de vos plats phares.",
  },
  {
    day: "Jour 3",
    title: "L'installation",
    text: "Tablettes en cuisine et au bar, vérification du wifi en salle et en terrasse, QR codes imprimés pour chaque table.",
  },
  {
    day: "Jour 4",
    title: "La formation",
    text: "Une demi-heure par poste, puis un service de répétition avec votre équipe, pour que chacun soit à l'aise.",
  },
  {
    day: "Jours 5–7",
    title: "Le premier vrai service",
    text: "Nous sommes sur place à vos côtés, avec un plan B papier prêt au cas où.",
  },
];

const faq = [
  {
    q: "Combien ça coûte ?",
    a: "Pendant la phase pilote, c'est gratuit pour votre restaurant. En échange, nous vous demandons simplement vos retours honnêtes pour améliorer l'outil.",
  },
  {
    q: "Mes clients doivent-ils télécharger une application ?",
    a: "Non. Ils scannent le QR code avec l'appareil photo de leur téléphone et la carte s'ouvre directement. Rien à installer, aucun compte à créer.",
  },
  {
    q: "Est-ce que ça remplace mes serveurs ?",
    a: "Non, et c'est voulu. Chaque commande passe par un serveur qui la valide. Nous leur enlevons les allers-retours inutiles, pour qu'ils aient plus de temps pour conseiller et soigner l'accueil.",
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
    a: "L'outil est conçu pour fonctionner avec une connexion faible et se reconnecte tout seul. Avant de démarrer, nous vérifions ensemble la couverture de votre salle et de votre terrasse.",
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

function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        d="M4 20l1.2-3.6A8 8 0 1 1 8 19.1L4 20z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path d="M9 8.8c.2 2.6 2.6 5 5.2 5.2l1-1.3-1.7-.9-.8.7a4 4 0 0 1-2.2-2.2l.7-.8-.9-1.7-1.3 1z" fill="currentColor" />
    </svg>
  );
}

function MailIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect x="3.5" y="5.5" width="17" height="13" rx="2" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M4 7l8 6 8-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  );
}

export default function Home() {
  return (
    <>
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-line/70 bg-cream/85 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <a href="#hero" aria-label="TEMPO, retour en haut">
            <Logo />
          </a>
          <nav className="hidden gap-6 text-sm text-muted lg:flex">
            {nav.slice(0, 4).map((n) => (
              <a key={n.href} href={n.href} className="hover:text-ink">
                {n.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a
              href="#contact"
              className="press hidden rounded-full bg-terra px-5 py-2.5 text-sm font-medium text-cream hover:bg-terra-dark md:inline-block"
            >
              {PRIMARY_CTA}
            </a>
            <MobileNav links={nav} />
          </div>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section
          id="hero"
          className="mx-auto grid max-w-6xl items-center gap-16 px-4 pb-24 pt-14 sm:px-6 md:grid-cols-[1.1fr_1fr] md:pt-20"
        >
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
              <a
                href="#contact"
                className="press whitespace-nowrap rounded-full bg-terra px-6 py-3.5 text-center font-medium text-cream hover:bg-terra-dark"
              >
                {PRIMARY_CTA}
              </a>
              <a
                href="#comment"
                className="press whitespace-nowrap rounded-full px-6 py-3.5 text-center font-medium ring-1 ring-line hover:bg-sand"
              >
                Voir comment ça marche
              </a>
            </div>
            <p className="mt-6 text-sm text-muted">
              Phase pilote gratuite · Installation et formation sur place · Rien à installer pour vos
              clients
            </p>
          </div>
          <PhoneMockup />
        </section>

        {/* Le coup de feu, en bons de commande */}
        <section className="bg-ink py-20 text-cream">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2 className="max-w-2xl text-3xl font-semibold sm:text-4xl">
              Le coup de feu, vous connaissez.{" "}
              <span className="text-saffron">La course, plus forcément.</span>
            </h2>
            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {tickets.map((t, i) => (
                <article
                  key={t.title}
                  className={`rounded-xl bg-cream p-5 text-ink shadow-[0_10px_24px_-10px_rgb(0_0_0/0.6)] ${
                    i === 1 ? "md:translate-y-4 md:rotate-[0.6deg]" : i === 2 ? "md:-rotate-[0.5deg]" : "md:-rotate-[0.4deg]"
                  }`}
                >
                  <div className="flex justify-between border-b border-dashed border-line pb-2 text-xs tabular-nums text-muted">
                    <span>{t.table}</span>
                    <span>{t.time}</span>
                  </div>
                  <h3 className="mt-3 text-xl font-semibold">{t.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{t.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Comment ça marche : les vrais écrans */}
        <section id="comment" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-24 sm:px-6">
          <h2 className="max-w-3xl text-3xl font-semibold sm:text-4xl">
            Comment ça marche ? Une commande, de la table à la cuisine.
          </h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
            Voici ce que voit chacun, à chaque étape. Le serveur reste au milieu : rien ne part en
            cuisine sans lui.
          </p>
          <ServiceFlow />
        </section>

        {/* L'effet waouh */}
        <section className="bg-sand py-24">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 md:grid-cols-2 md:gap-14">
            <div className="md:order-2">
              <h2 className="text-3xl font-semibold sm:text-4xl">
                Donnez envie avant même la première bouchée.
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-muted">
                Vos plats phares peuvent apparaître en 3D sur la carte. Le client le fait tourner du bout
                du doigt, ou le pose virtuellement sur sa table pour voir la vraie taille de
                l&apos;assiette. Essayez ici, depuis votre téléphone.
              </p>
              <div className="mt-8 border-t border-line pt-6">
                <h3 className="text-xl font-semibold">Un jeu pour patienter… et un dessert à gagner</h3>
                <p className="mt-2 leading-relaxed text-muted">
                  En attendant leurs plats, les convives d&apos;une même table s&apos;affrontent dans un
                  petit quiz, chacun sur son téléphone. Celui qui bat le record du jour gagne l&apos;offre
                  de votre choix, un dessert offert par exemple. De quoi faire parler de vous.
                </p>
              </div>
            </div>
            <figure className="md:order-1">
              <Dish3D />
              <figcaption className="mt-3 text-center text-sm text-muted">
                Modèles de démonstration. Vos propres plats sont scannés chez vous.
              </figcaption>
            </figure>
          </div>
        </section>

        {/* Votre première semaine */}
        <section id="semaine" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-24 sm:px-6">
          <h2 className="max-w-3xl text-3xl font-semibold sm:text-4xl">
            Votre première semaine avec nous.
          </h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
            Ça va tenir en plein service ? Votre équipe va suivre ? Voici comment on s&apos;en assure,
            jour par jour.
          </p>
          <ol className="relative mt-14 grid gap-10 lg:grid-cols-4 lg:gap-8">
            <span
              aria-hidden="true"
              className="absolute bottom-2 left-[0.6875rem] top-2 w-px bg-line lg:inset-x-0 lg:bottom-auto lg:left-0 lg:top-[0.6875rem] lg:h-px lg:w-auto"
            />
            {week.map((w, i) => (
              <li key={w.day} className="relative pl-10 lg:pl-0 lg:pt-10">
                <span
                  aria-hidden="true"
                  className={`absolute left-0 top-0.5 h-6 w-6 rounded-full border-4 border-cream ${
                    i === week.length - 1 ? "bg-terra" : "bg-ink"
                  }`}
                />
                <p className="text-sm font-medium tabular-nums text-terra">{w.day}</p>
                <h3 className="mt-1 text-xl font-semibold">{w.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{w.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Fondateurs */}
        <section id="nous" className="scroll-mt-20 border-t border-line">
          <div className="mx-auto grid max-w-6xl gap-12 px-4 py-24 sm:px-6 lg:grid-cols-[1fr_1.4fr]">
            <div>
              <h2 className="text-3xl font-semibold sm:text-4xl">
                Qui sommes-nous ? Deux fondateurs, dont un ancien serveur.
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-muted">
                Nous sommes deux : celui qui construit l&apos;outil et celui qui a fait le service. Une
                jeune équipe, et nous l&apos;assumons : c&apos;est nous qui venons l&apos;installer chez
                vous, et c&apos;est nous qui décrochons quand vous appelez.
              </p>
            </div>
            <div className="divide-y divide-line border-y border-line">
              <article className="flex flex-col gap-5 py-8 sm:flex-row">
                <Image
                  src={asset("/founders/jonathan.png")}
                  alt="Jonathan Díaz-Vreys"
                  width={96}
                  height={96}
                  className="h-24 w-24 shrink-0 rounded-full object-cover ring-4 ring-sand"
                />
                <div>
                  <h3 className="text-2xl font-semibold">Jonathan Díaz-Vreys</h3>
                  <p className="text-terra">Co-fondateur · conçoit l&apos;outil</p>
                  <p className="mt-3 leading-relaxed text-muted">
                    C&apos;est lui qui construit l&apos;outil et vient l&apos;installer chez vous. Son métier :
                    transformer une organisation complexe en informations simples, au bon moment.
                    Ingénieur en alternance, en 5ᵉ année d&apos;études, à Grenoble École de Management :
                    il y crée les tableaux de bord utilisés chaque jour par plus de 350 personnes. Il
                    parle cinq langues.
                  </p>
                  <a
                    href="https://jonathandiazv.github.io/Jonathan-s-portfolio/"
                    target="_blank"
                    rel="noopener"
                    className="mt-3 inline-block text-sm font-medium text-terra underline-offset-4 hover:underline"
                  >
                    Son parcours en détail
                  </a>
                </div>
              </article>
              <article className="flex flex-col gap-5 py-8 sm:flex-row">
                <Image
                  src={asset("/founders/juan.jpg")}
                  alt="Juan Serrano"
                  width={96}
                  height={96}
                  className="h-24 w-24 shrink-0 rounded-full object-cover ring-4 ring-sand"
                />
                <div>
                  <h3 className="text-2xl font-semibold">Juan Serrano</h3>
                  <p className="text-terra">Co-fondateur · ancien serveur, relation restaurants</p>
                  <p className="mt-3 leading-relaxed text-muted">
                    Juan a travaillé en salle comme serveur : il connaît le coup de feu de l&apos;intérieur.
                    C&apos;est lui qui fait le lien avec vous et votre équipe, et qui s&apos;assure que l&apos;outil
                    vous aide vraiment. Étudiant en économie et gestion à l&apos;Université de Strasbourg,
                    il connaît aussi le quotidien d&apos;une entreprise : factures, fournisseurs, stocks,
                    planning. Il parle français, espagnol et anglais.
                  </p>
                  <a
                    href="https://www.linkedin.com/in/juan-serrano-rios/"
                    target="_blank"
                    rel="noopener"
                    className="mt-3 inline-block text-sm font-medium text-terra underline-offset-4 hover:underline"
                  >
                    Son profil LinkedIn
                  </a>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* Pilote gratuit */}
        <section className="bg-ink py-24 text-cream">
          <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 md:grid-cols-2">
            <div>
              <h2 className="text-3xl font-semibold sm:text-4xl">
                Devenez restaurant pilote. <span className="text-saffron">C&apos;est gratuit.</span>
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-cream/80">
                Nous démarrons avec une poignée de restaurants que nous accompagnons de près. La phase
                pilote vous est offerte ; en échange, vos retours façonnent directement l&apos;outil.
              </p>
              <a
                href="#contact"
                className="press mt-8 inline-block rounded-full bg-saffron px-7 py-3.5 font-medium text-ink hover:bg-[#f0bd5a]"
              >
                {PRIMARY_CTA}
              </a>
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
                    <p className="text-cream/75">{d}</p>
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
                  <svg
                    viewBox="0 0 24 24"
                    className="h-6 w-6 shrink-0 text-terra transition-transform duration-200 ease-(--ease-out) group-open:rotate-45"
                    aria-hidden="true"
                  >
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
          <div className="mx-auto max-w-6xl rounded-[2rem] bg-terra px-6 py-14 text-cream sm:px-14 sm:py-16">
            <div className="grid gap-10 md:grid-cols-[1.2fr_1fr] md:items-end">
              <div>
                <h2 className="text-3xl font-semibold sm:text-5xl">Parlons de votre restaurant.</h2>
                <p className="mt-4 max-w-lg text-lg leading-relaxed">
                  Appelez entre deux services, ou écrivez-nous : c&apos;est un fondateur qui répond. On
                  convient ensemble du démarrage de votre phase pilote.
                </p>
              </div>
              <div className="flex flex-col gap-3">
                <a
                  href={contact.phoneHref}
                  className="press flex items-center justify-center gap-2 rounded-full bg-cream px-6 py-3.5 font-medium text-ink hover:bg-sand"
                >
                  <PhoneIcon />
                  Appeler
                </a>
                <a
                  href={contact.whatsappHref}
                  target="_blank"
                  rel="noopener"
                  className="press flex items-center justify-center gap-2 rounded-full px-6 py-3.5 font-medium ring-1 ring-cream/60 hover:bg-terra-dark"
                >
                  <WhatsAppIcon />
                  Écrire sur WhatsApp
                </a>
                <a
                  href={mailtoPilot}
                  className="press flex items-center justify-center gap-2 rounded-full px-6 py-3.5 font-medium ring-1 ring-cream/60 hover:bg-terra-dark"
                >
                  <MailIcon />
                  Envoyer un e-mail
                </a>
                <p className="flex flex-col items-center gap-0.5 text-sm">
                  <span className="tabular-nums">{contact.phoneDisplay}</span>
                  <span className="break-all text-center">{contact.email}</span>
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line pb-24 md:pb-0">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-muted sm:flex-row sm:px-6">
          <Logo className="text-ink" />
          <p>© {new Date().getFullYear()} TEMPO · La commande à table, sans la course</p>
          <p>Mentions légales et confidentialité : bientôt en ligne</p>
        </div>
      </footer>

      <StickyCta />
      <IntroGate />
    </>
  );
}
