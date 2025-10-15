import Link from "next/link";
import { sanityClient, urlForImage } from "@/lib/sanity.client";
import { HOME_PAGE_QUERY } from "@/lib/sanity.queries";
import type { FeatureBlock, HomePageData, ProcessStep, Testimonial } from "@/lib/sanity.types";

const fallbackHomePage: HomePageData = {
  title: "Callista Portal",
  heroTitle: "Offrez a vos clients un portail qui valorise votre expertise.",
  heroSubtitle:
    "Callista Portal reunit votre vitrine digitale et un espace securise pour partager tous vos documents. Une experience fluide pour vos equipes comme pour vos clients.",
  heroCtaPrimaryLabel: "Demander une demo",
  heroCtaPrimaryHref: "/devis",
  heroCtaSecondaryLabel: "Decouvrir les services",
  heroCtaSecondaryHref: "#services",
  featuresTitle: "Tout ce qu'il faut pour fideliser vos clients.",
  featuresSubtitle:
    "Une plateforme modulaire qui evolue avec votre offre : sections marketing, parcours client et espace documentaire securise.",
  features: [
    {
      _key: "feature-1",
      title: "Vitrine premium",
      description:
        "Presentez vos offres, votre equipe et vos retours clients dans des sections modulaires.",
    },
    {
      _key: "feature-2",
      title: "Espace client securise",
      description:
        "Partagez factures, rapports et documents sensibles dans un coffre-fort numerique chiffre.",
    },
    {
      _key: "feature-3",
      title: "Automatisations sur mesure",
      description:
        "Connectez vos outils existants pour deposer automatiquement les livrables au bon endroit.",
    },
  ],
  processTitle: "Une feuille de route claire pour lancer votre portail.",
  processSubtitle:
    "Chaque mission est pilotee par notre equipe produit et une cellule support pour accompagner vos clients lors de la prise en main.",
  processSteps: [
    {
      _key: "step-1",
      stepNumber: "01",
      title: "Onboarding",
      description: "Nous configurons vos acces et importons les premiers clients.",
    },
    {
      _key: "step-2",
      stepNumber: "02",
      title: "Design et contenu",
      description: "Nous construisons ensemble la vitrine qui refletera votre identite.",
    },
    {
      _key: "step-3",
      stepNumber: "03",
      title: "Mise en production",
      description: "Synchronisation avec vos outils et formation de vos equipes.",
    },
  ],
  testimonialsTitle: "Ils font confiance a Callista.",
  testimonials: [
    {
      _key: "testimonial-1",
      quote:
        "Nos clients recoivent desormais leurs rapports trimestriels directement sur le portail, avec alertes automatiques. Le gain de temps est considerable.",
      author: "Directrice financiere",
      role: "Cabinet conseil",
    },
    {
      _key: "testimonial-2",
      quote:
        "Nous avons enfin une vitrine alignee sur notre posture premium, et un espace de suivi qui rassure nos clients les plus exigeants.",
      author: "CEO",
      role: "Agence marketing B2B",
    },
  ],
  footerContact: "Callista\ncontact@callista.fr | +33 1 23 45 67 89",
  footerLinks: [
    { _key: "legal", label: "Mentions legales", href: "/mentions-legales" },
    { _key: "privacy", label: "Confidentialite", href: "/politique-confidentialite" },
  ],
};

const getHomePage = async (): Promise<HomePageData> => {
  try {
    const data = await sanityClient.fetch<HomePageData>(HOME_PAGE_QUERY);
    return data ?? fallbackHomePage;
  } catch (error) {
    console.error("[home] Failed to fetch Sanity data. Using fallback.", error);
    return fallbackHomePage;
  }
};

const resolveFeatures = (blocks?: FeatureBlock[]): FeatureBlock[] =>
  blocks && blocks.length > 0 ? blocks : fallbackHomePage.features ?? [];

const resolveProcessSteps = (steps?: ProcessStep[]): ProcessStep[] =>
  steps && steps.length > 0 ? steps : fallbackHomePage.processSteps ?? [];

const resolveTestimonials = (items?: Testimonial[]): Testimonial[] =>
  items && items.length > 0 ? items : fallbackHomePage.testimonials ?? [];

export default async function Home() {
  const page = await getHomePage();

  const features = resolveFeatures(page.features);
  const processSteps = resolveProcessSteps(page.processSteps);
  const testimonials = resolveTestimonials(page.testimonials);
  const heroBackground =
    page.heroBackgroundImage?.asset?._ref ? urlForImage(page.heroBackgroundImage).width(1400).url() : undefined;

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
          {heroBackground && (
            <div
              className="pointer-events-none absolute inset-0 opacity-20"
              style={{
                backgroundImage: `url(${heroBackground})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            />
          )}
          <div className="relative max-w-2xl space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1 text-xs uppercase tracking-[0.3em] text-emerald-300">
              Portail clients
            </span>
            <h1 className="text-balance text-4xl font-semibold sm:text-5xl">
              {page.heroTitle ?? fallbackHomePage.heroTitle}
            </h1>
            <p className="text-lg text-slate-300">
              {page.heroSubtitle ?? fallbackHomePage.heroSubtitle}
            </p>
            <div className="flex flex-wrap gap-4">
              {page.heroCtaPrimaryLabel && page.heroCtaPrimaryHref ? (
                <Link
                  className="inline-flex items-center justify-center rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
                  href={page.heroCtaPrimaryHref}
                >
                  {page.heroCtaPrimaryLabel}
                </Link>
              ) : (
                <Link
                  className="inline-flex items-center justify-center rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
                  href={fallbackHomePage.heroCtaPrimaryHref ?? "/devis"}
                >
                  {fallbackHomePage.heroCtaPrimaryLabel}
                </Link>
              )}
              {(page.heroCtaSecondaryLabel && page.heroCtaSecondaryHref) || fallbackHomePage.heroCtaSecondaryHref ? (
                <a
                  className="inline-flex items-center justify-center rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:border-emerald-400/60 hover:text-emerald-300"
                  href={page.heroCtaSecondaryHref ?? fallbackHomePage.heroCtaSecondaryHref}
                >
                  {page.heroCtaSecondaryLabel ?? fallbackHomePage.heroCtaSecondaryLabel}
                </a>
              ) : null}
            </div>
          </div>
          <div className="pointer-events-none absolute right-[-20%] top-[-10%] hidden h-72 w-72 rounded-full bg-emerald-500/30 blur-3xl md:block" />
        </section>

        <section id="services" className="mt-20 space-y-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-3xl font-semibold">
                {page.featuresTitle ?? fallbackHomePage.featuresTitle}
              </h2>
              <p className="mt-2 text-slate-300">
                {page.featuresSubtitle ?? fallbackHomePage.featuresSubtitle}
              </p>
            </div>
            <Link
              className="text-sm font-semibold text-emerald-300 hover:text-emerald-200"
              href="/client"
            >
              Acceder a l'espace client
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <article
                key={feature._key}
                className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-inner shadow-white/5"
              >
                <h3 className="text-xl font-semibold text-white">
                  {feature.icon ? `${feature.icon} ${feature.title}` : feature.title}
                </h3>
                {feature.description ? (
                  <p className="mt-3 text-sm text-slate-300">{feature.description}</p>
                ) : null}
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
              {page.processTitle ?? fallbackHomePage.processTitle}
            </h2>
            <p className="text-slate-300">
              {page.processSubtitle ?? fallbackHomePage.processSubtitle}
            </p>
            <div className="space-y-4">
              {processSteps.map((step) => (
                <div
                  key={step._key}
                  className="flex gap-4 rounded-2xl border border-white/10 bg-slate-900/60 p-6"
                >
                  <span className="text-sm font-semibold text-emerald-300">
                    {step.stepNumber}
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold text-white">{step.title}</h3>
                    {step.description ? (
                      <p className="text-sm text-slate-300">{step.description}</p>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <aside className="rounded-3xl border border-white/10 bg-slate-900/40 p-8">
            <h3 className="text-xl font-semibold text-white">Support premium</h3>
            <p className="mt-3 text-sm text-slate-300">
              Hotline dediee, reponses garanties en moins de deux heures ouvrees et bibliotheque de
              ressources personnalisees.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-slate-300">
              <li>- Formations en direct pour vos clients</li>
              <li>- Templates de communication et emails prets a l'emploi</li>
              <li>- Dashboard analytics sur les telechargements</li>
            </ul>
          </aside>
        </section>

        <section id="clients" className="mt-24 space-y-6">
          <h2 className="text-3xl font-semibold text-white">
            {page.testimonialsTitle ?? fallbackHomePage.testimonialsTitle}
          </h2>
          <div className="grid gap-6 sm:grid-cols-2">
            {testimonials.map((testimonial) => (
              <blockquote
                key={testimonial._key}
                className="rounded-3xl border border-white/10 bg-white/5 p-6 text-sm text-slate-300"
              >
                {testimonial.quote ?? ""}
                <footer className="mt-4 text-sm font-semibold text-white">
                  {[testimonial.author, testimonial.role].filter(Boolean).join(", ")}
                </footer>
              </blockquote>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-slate-950/80">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 text-sm text-slate-400 md:flex-row md:items-center md:justify-between">
          <div>
            {(page.footerContact ?? fallbackHomePage.footerContact ?? "")
              .split("\n")
              .map((line) => (
                <p key={line} className="text-slate-300">
                  {line}
                </p>
              ))}
          </div>
          <div className="flex gap-4">
            {(page.footerLinks && page.footerLinks.length > 0
              ? page.footerLinks
              : fallbackHomePage.footerLinks
            )?.map((link) => (
              <a key={link._key} className="hover:text-white" href={link.href}>
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}



