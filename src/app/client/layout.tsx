import Link from "next/link";

export default function ClientLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen bg-slate-900 text-slate-100">
      <header className="border-b border-white/10 bg-slate-950/90 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
          <Link
            href="/"
            className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-300"
          >
            Callista Portal
          </Link>
          <div className="flex items-center gap-4 text-xs font-medium text-slate-300">
            <Link className="hover:text-white" href="/client/profil">
              Profil
            </Link>
            <Link className="hover:text-white" href="/client/documents">
              Documents
            </Link>
            <Link
              className="rounded-full border border-white/20 px-3 py-1 hover:border-emerald-300 hover:text-emerald-200"
              href="/deconnexion"
            >
              Se deconnecter
            </Link>
          </div>
        </div>
      </header>
      <main className="mx-auto w-full max-w-5xl px-6 py-12">{children}</main>
    </div>
  );
}


