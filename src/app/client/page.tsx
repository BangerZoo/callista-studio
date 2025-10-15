type DocumentPreview = {
  id: string;
  title: string;
  description: string;
  status: "available" | "waiting";
  updatedAt: string;
};

const demoDocuments: DocumentPreview[] = [
  {
    id: "doc-1",
    title: "Compte-rendu strategique - T3",
    description: "Votre synthese trimestrielle avec recommandations prioritaires.",
    status: "available",
    updatedAt: "12 septembre 2025",
  },
  {
    id: "doc-2",
    title: "Plan d'actions marketing",
    description: "Roadmap operationnelle a mettre en œuvre d'ici fin d'annee.",
    status: "available",
    updatedAt: "5 septembre 2025",
  },
  {
    id: "doc-3",
    title: "Audit SEO",
    description: "En cours de validation par votre consultant dedie.",
    status: "waiting",
    updatedAt: "Prevu le 24 septembre 2025",
  },
];

export default function ClientDashboardPage() {
  return (
    <section className="space-y-10">
      <header className="space-y-3">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1 text-xs uppercase tracking-[0.3em] text-emerald-300">
          Espace client
        </div>
        <h1 className="text-3xl font-semibold text-white">Bienvenue sur votre portail Callista.</h1>
        <p className="max-w-2xl text-sm text-slate-300">
          Retrouvez ici vos documents strategiques, contrats, factures et ressources personnalisees. Bientot, cette page se connectera a notre base de donnees et aux stockages securises configures pour votre compte.
        </p>
      </header>

      <div className="rounded-3xl border border-white/10 bg-slate-950/40 p-6">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-xl font-semibold text-white">Documents recents</h2>
            <p className="text-xs text-slate-400">
              Les fichiers disponibles sont signes numeriquement et restent telechargeables pendant 90 jours.
            </p>
          </div>
          <button className="inline-flex items-center justify-center rounded-full bg-emerald-500 px-4 py-2 text-xs font-semibold text-slate-950 transition hover:bg-emerald-400">
            Ajouter un document
          </button>
        </div>

        <div className="mt-6 space-y-4">
          {demoDocuments.map((document) => (
            <article
              key={document.id}
              className="flex flex-col gap-4 rounded-2xl border border-white/5 bg-slate-900/60 p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <h3 className="text-base font-semibold text-white">{document.title}</h3>
                <p className="mt-1 text-sm text-slate-300">{document.description}</p>
                <p className="mt-1 text-xs text-slate-500">{document.updatedAt}</p>
              </div>
              {document.status === "available" ? (
                <button className="inline-flex items-center justify-center rounded-full border border-emerald-400/40 px-4 py-2 text-xs font-semibold text-emerald-200 transition hover:border-emerald-300 hover:text-emerald-100">
                  Telecharger
                </button>
              ) : (
                <span className="inline-flex items-center justify-center rounded-full border border-white/10 px-4 py-2 text-xs font-semibold text-slate-400">
                  En preparation
                </span>
              )}
            </article>
          ))}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-white/10 bg-slate-950/60 p-6">
          <h3 className="text-lg font-semibold text-white">Support dedie</h3>
          <p className="mt-2 text-sm text-slate-300">
            Contactez votre consultant Callista en un clic ou planifiez un point depuis le portail.
          </p>
          <ul className="mt-4 space-y-2 text-xs text-slate-400">
                        <li>- Messagerie instantanee (disponible prochainement)</li>
                        <li>- Rendez-vous visio integres</li>
                        <li>- Historique des echanges centralise</li>
          </ul>
        </div>
        <div className="rounded-3xl border border-white/10 bg-slate-950/60 p-6">
          <h3 className="text-lg font-semibold text-white">Prochaines etapes</h3>
          <ol className="mt-2 space-y-2 text-sm text-slate-300">
            <li>1. Connexion a la base de donnees PostgreSQL via Prisma.</li>
            <li>2. Integration du stockage S3/Supabase pour les PDF.</li>
            <li>3. Authentification NextAuth pour securiser l'acces.</li>
          </ol>
        </div>
      </div>
    </section>
  );
}




