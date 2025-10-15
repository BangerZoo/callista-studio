import Link from "next/link";

type Feature = {
  title: string;
  description: string;
};

type ProcessStep = {
  step: string;
  title: string;
  description: string;
};

const features: Feature[] = [
  {
    title: "Vitrine premium",
    description:
      "Presentez vos offres, votre equipe et vos retours clients dans des sections modulaires.",
  },
  {
    title: "Espace client securise",
    description:
      "Partagez factures, rapports et documents sensibles dans un coffre-fort numerique chiffre.",
  },
  {
    title: "Automatisations sur mesure",
    description:
      "Connectez vos outils existants pour deposer automatiquement les livrables au bon endroit.",
  },
];

const processSteps: ProcessStep[] = [
  {
    step: "01",
    title: "Onboarding",
    description: "Nous configurons vos acces et importons les premiers clients.",
  },
  {
    step: "02",
    title: "Design et contenu",
    description: "Nous construisons ensemble la vitrine qui refletera votre identite.",
  },
  {
    step: "03",
    title: "Mise en production",
    description: "Synchronisation avec vos outils et formation de vos equipes.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="border-b border-white/10 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-6">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/10 text-lg font-semibold text-emerald-400">
              C
            </span>
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-emerald-400">Callista</p>
              <p className="text-sm text-slate-400">Strategie et accompagnement</p>
            </div>
          </div>
          <nav className="hidden items-center gap-8 text-sm font-medium text-slate-200 md:flex">
            <a className="hover:text-white" href="#services">
              Services
            </a>
            <a className="hover:text-white" href="#process">
              Methode
            </a>
            <a className="hover:text-white" href="#clients">
              References
            </a>
            <Link
              className="rounded-full bg-emerald-500 px-4 py-2 text-slate-950 transition hover:bg-emerald-400"
              href="/client"
            >
              Acces client
            </Link>
          </nav>
          <Link
            className="rounded-full bg-emerald-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400 md:hidden"
            href="/client"
          >
            Espace client
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 pb-24 pt-16">
        <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 p-10 shadow-lg">
          <div className="max-w-2xl space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1 text-xs uppercase tracking-[0.3em] text-emerald-300">
              Portail clients
            </span>
            <h1 className="text-balance text-4xl font-semibold sm:text-5xl">
              Offrez a vos clients un portail qui valorise votre expertise.
            </h1>
            <p className="text-lg text-slate-300">
              Callista Portal reunit votre vitrine digitale et un espace securise pour partager tous vos documents. Une experience fluide pour vos equipes comme pour vos clients.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                className="inline-flex items-center justify-center rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
                href="/devis"
              >
                Demander une demo
              </Link>
              <a
                className="inline-flex items-center justify-center rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:border-emerald-400/60 hover:text-emerald-300"
                href="#services"
              >
                Decouvrir les services
              </a>
            </div>
          </div>
          <div className="pointer-events-none absolute right-[-20%] top-[-10%] hidden h-72 w-72 rounded-full bg-emerald-500/30 blur-3xl md:block" />
        </section>

        <section id="services" className="mt-20 space-y-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-3xl font-semibold">Tout ce qu'il faut pour fideliser vos clients.</h2>
              <p className="mt-2 text-slate-300">
                Une plateforme modulaire qui evolue avec votre offre : sections marketing, parcours client et espace documentaire securise.
              </p>
            </div>
            <Link className="text-sm font-semibold text-emerald-300 hover:text-emerald-200" href="/client">
              Acceder a l'espace client
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <article
                key={feature.title}
                className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-inner shadow-white/5"
              >
                <h3 className="text-xl font-semibold text-white">{feature.title}</h3>
                <p className="mt-3 text-sm text-slate-300">{feature.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="process" className="mt-24 grid gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div className="space-y-6">
            <span className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-400">
              Methode Callista
            </span>
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">
              Une feuille de route claire pour lancer votre portail.
            </h2>
            <p className="text-slate-300">
              Chaque mission est pilotee par notre equipe produit et une cellule support pour accompagner vos clients lors de la prise en main.
            </p>
            <div className="space-y-4">
              {processSteps.map((step) => (
                <div
                  key={step.step}
                  className="flex gap-4 rounded-2xl border border-white/10 bg-slate-900/60 p-6"
                >
                  <span className="text-sm font-semibold text-emerald-300">{step.step}</span>
                  <div>
                    <h3 className="text-lg font-semibold text-white">{step.title}</h3>
                    <p className="text-sm text-slate-300">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <aside className="rounded-3xl border border-white/10 bg-slate-900/40 p-8">
            <h3 className="text-xl font-semibold text-white">Support premium</h3>
            <p className="mt-3 text-sm text-slate-300">
              Hotline dediee, reponses garanties en moins de deux heures ouvrees et bibliotheque de ressources personnalisees.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-slate-300">
              <li>- Formations en direct pour vos clients</li>
              <li>- Templates de communication et emails prets a l'emploi</li>
              <li>- Dashboard analytics sur les telechargements</li>
            </ul>
          </aside>
        </section>

        <section id="clients" className="mt-24 space-y-6">
          <h2 className="text-3xl font-semibold text-white">Ils font confiance a Callista.</h2>
          <div className="grid gap-6 sm:grid-cols-2">
            <blockquote className="rounded-3xl border border-white/10 bg-white/5 p-6 text-sm text-slate-300">
              "Nos clients recoivent desormais leurs rapports trimestriels directement sur le portail, avec alertes automatiques. Le gain de temps est considerable."
              <footer className="mt-4 text-sm font-semibold text-white">Directrice financiere, cabinet conseil</footer>
            </blockquote>
            <blockquote className="rounded-3xl border border-white/10 bg-white/5 p-6 text-sm text-slate-300">
              "Nous avons enfin une vitrine alignee sur notre posture premium, et un espace de suivi qui rassure nos clients les plus exigeants."
              <footer className="mt-4 text-sm font-semibold text-white">CEO, agence marketing B2B</footer>
            </blockquote>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-slate-950/80">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 text-sm text-slate-400 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-white">Callista</p>
            <p>contact@callista.fr | +33 1 23 45 67 89</p>
          </div>
          <div className="flex gap-4">
            <a className="hover:text-white" href="/mentions-legales">
              Mentions legales
            </a>
            <a className="hover:text-white" href="/politique-confidentialite">
              Confidentialite
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
