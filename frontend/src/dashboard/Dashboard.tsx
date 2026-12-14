import { useEffect, useState } from "react";
import { ArrowRight, FlaskConical, Megaphone, Newspaper, Plus, Share2 } from "lucide-react";
import { Link } from "react-router-dom";
import { fetchManagedPublications } from "../data/publications";

export default function Dashboard() {
  const [publications, setPublications] = useState<Awaited<ReturnType<typeof fetchManagedPublications>>>([]);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    let active = true;
    fetchManagedPublications()
      .then((items) => {
        if (active) setPublications(items);
      })
      .catch((caught: unknown) => {
        if (active) setLoadError(caught instanceof Error ? caught.message : "Impossible de charger les publications.");
      });
    return () => { active = false; };
  }, []);

  const today = new Date().toLocaleDateString("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="space-y-7">
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div><p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0f766e]">{today}</p><h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">Bonjour, équipe SciCom <span aria-hidden="true">👋</span></h1><p className="mt-2 text-sm text-slate-500">Voici ce qui se passe sur votre espace aujourd'hui.</p></div>
        <Link to="/dashboard/annonces/creer" className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0f766e] px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-900/10 transition hover:bg-[#0b625b]"><Plus className="h-4 w-4" /> Nouvelle publication</Link>
      </div>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {[
          { label: "Publications", kind: null, icon: Megaphone, color: "bg-emerald-50 text-emerald-600" },
          { label: "Annonces", kind: "Annonce", icon: Newspaper, color: "bg-indigo-50 text-indigo-600" },
          { label: "Campagnes", kind: "Campagne", icon: Megaphone, color: "bg-emerald-50 text-emerald-600" },
          { label: "Contenus scientifiques", kind: "Traitement scientifique", icon: FlaskConical, color: "bg-blue-50 text-blue-600" },
          { label: "Réseaux sociaux", kind: "Réseaux sociaux", icon: Share2, color: "bg-amber-50 text-amber-600" },
        ].map(({ label, kind, icon: Icon, color }) => {
          const count = kind ? publications.filter((publication) => publication.kind === kind).length : publications.length;
          return <article key={label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><span className={`flex h-10 w-10 items-center justify-center rounded-xl ${color}`}><Icon className="h-5 w-5" /></span><p className="mt-5 text-2xl font-bold text-slate-900">{loadError ? "—" : count}</p><p className="mt-1 text-xs text-slate-500">{label}</p></article>;
        })}
      </section>
      {loadError && <p role="alert" className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">Impossible de charger les données du tableau de bord : {loadError}</p>}

      <section className="grid gap-5 xl:grid-cols-[minmax(0,1.5fr)_minmax(280px,0.8fr)]">
        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex items-start justify-between"><div><h2 className="font-bold text-slate-900">Activité éditoriale</h2><p className="mt-1 text-xs text-slate-500">Contenus enregistrés dans SciCom Digital</p></div><span className="rounded-lg bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700">{publications.length} contenu{publications.length === 1 ? "" : "s"}</span></div>
          <div className="mt-6 rounded-xl bg-slate-50 p-4 text-sm leading-relaxed text-slate-600">Les statistiques de portée et d'engagement nécessitent la connexion des comptes de réseaux sociaux. Les contenus publiés depuis le tableau de bord sont enregistrés dans votre base de données.</div>
        </article>

        <article className="rounded-2xl bg-gradient-to-br from-[#071326] via-[#0b2940] to-[#0b5047] p-6 text-white shadow-sm">
          <div className="flex items-center gap-2 text-[#53e8c1]"><Share2 className="h-4 w-4" /><span className="text-xs font-semibold uppercase tracking-wider">Votre présence</span></div>
          <h2 className="mt-4 text-xl font-bold">Une communication, plusieurs canaux.</h2><p className="mt-2 text-sm leading-relaxed text-slate-300">Préparez vos contenus ici. La publication automatique sur les réseaux sociaux reste à configurer.</p>
          <Link to="/dashboard/reseaux-sociaux" className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[#53e8c1] hover:text-white">Préparer un contenu social <ArrowRight className="h-3.5 w-3.5" /></Link>
        </article>
      </section>

      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-5"><div><h2 className="font-bold text-slate-900">Contenus récents</h2><p className="mt-1 text-xs text-slate-500">Vos dernières publications et campagnes</p></div><Link to="/dashboard/annonces" className="inline-flex items-center gap-1 text-xs font-semibold text-[#0f766e] hover:underline">Tout voir <ArrowRight className="h-3.5 w-3.5" /></Link></div>
        <div className="divide-y divide-slate-100">{publications.slice(0, 5).map((item) => <div key={item.id} className="flex flex-col gap-2 px-5 py-4 sm:flex-row sm:items-center"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-slate-500"><Megaphone className="h-4 w-4" /></span><div className="min-w-0 flex-1"><h3 className="truncate text-sm font-semibold text-slate-800">{item.title}</h3><p className="mt-1 text-xs text-slate-500">{item.channel} · {item.kind} · {item.date}</p></div><span className={`w-fit rounded-full px-2.5 py-1 text-[11px] font-semibold ${item.status === "Programmée" ? "bg-amber-50 text-amber-700" : item.status === "Brouillon" ? "bg-slate-100 text-slate-600" : "bg-emerald-50 text-emerald-700"}`}>{item.status ?? "En ligne"}</span></div>)}{!loadError && publications.length === 0 && <p className="px-5 py-8 text-sm text-slate-500">Aucune publication enregistrée pour le moment.</p>}</div>
      </section>
    </div>
  );
}