import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Plus, Search, Sparkles } from "lucide-react";
import { sectionConfigs, type SectionKey } from "./dashboardData";
import { fetchManagedPublications, type PublicPublication } from "../data/publications";

const accentStyles: Record<string, { icon: string; badge: string; bar: string }> = {
  indigo: { icon: "bg-indigo-50 text-indigo-600", badge: "bg-indigo-50 text-indigo-700", bar: "bg-indigo-500" },
  emerald: { icon: "bg-emerald-50 text-emerald-600", badge: "bg-emerald-50 text-emerald-700", bar: "bg-emerald-500" },
  blue: { icon: "bg-blue-50 text-blue-600", badge: "bg-blue-50 text-blue-700", bar: "bg-blue-500" },
  amber: { icon: "bg-amber-50 text-amber-600", badge: "bg-amber-50 text-amber-700", bar: "bg-amber-500" },
};

export default function ModulePage({ section }: { section: SectionKey }) {
  const config = sectionConfigs[section];
  const Icon = config.icon;
  const styles = accentStyles[config.accent];
  const [publications, setPublications] = useState<PublicPublication[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    let active = true;
    fetchManagedPublications()
      .then((items) => {
        if (active) setPublications(items.filter((item) => item.kind === sectionKind[section]));
      })
      .catch((caught: unknown) => {
        if (active) setLoadError(caught instanceof Error ? caught.message : "Impossible de charger les contenus.");
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });
    return () => { active = false; };
  }, [section]);

  const visiblePublications = publications.filter((item) =>
    `${item.title} ${item.description} ${item.channel}`
      .toLocaleLowerCase("fr")
      .includes(searchQuery.trim().toLocaleLowerCase("fr")),
  );
  const publishedCount = publications.filter((item) => item.status === "En ligne").length;

  return (
    <div className="space-y-7">
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <div className="mb-3 flex items-center gap-2 text-xs font-medium text-slate-400">
            <span>Workspace</span><span>/</span><span className="text-slate-600">{config.title}</span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">{config.title}</h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-500">{config.description}</p>
        </div>
        <Link
          to={`/dashboard/${section}/creer`}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0f766e] px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-900/10 transition hover:bg-[#0b625b]"
        >
          <Plus className="h-4 w-4" /> {config.action}
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-start justify-between">
            <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${styles.icon}`}><Icon className="h-5 w-5" /></div>
          </div>
          <p className="mt-5 text-3xl font-bold text-slate-900">{isLoading ? "…" : publishedCount}</p>
          <p className="mt-1 text-sm text-slate-500">{config.metricLabel}</p>
        </article>
        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-slate-500">Mesure d'audience</p>
          <p className="mt-4 text-sm leading-relaxed text-slate-700">Les statistiques d'engagement seront disponibles lorsque les comptes de réseaux sociaux seront connectés.</p>
        </article>
        <article className="rounded-2xl bg-gradient-to-br from-[#082b35] to-[#0d554b] p-5 text-white shadow-sm sm:col-span-2 xl:col-span-1">
          <div className="flex items-center gap-2 text-emerald-200"><Sparkles className="h-4 w-4" /><span className="text-xs font-semibold uppercase tracking-wider">Conseil SciCom</span></div>
          <p className="mt-3 text-sm leading-relaxed text-white/85">Les contenus publiés en milieu de semaine génèrent plus d'interactions. Pensez à programmer vos prochaines prises de parole.</p>
          <Link to="/dashboard/assistant-ia" className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-emerald-200 hover:text-white">Ouvrir l'assistant <ArrowRight className="h-3 w-3" /></Link>
        </article>
      </div>

      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col gap-4 border-b border-slate-100 px-5 py-5 sm:flex-row sm:items-center sm:justify-between">
          <div><h2 className="font-bold text-slate-900">Activité récente</h2><p className="mt-1 text-xs text-slate-500">Suivez et gérez vos derniers contenus.</p></div>
          <label className="relative block sm:w-64">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input aria-label={`Rechercher dans ${config.title}`} value={searchQuery} onChange={(event) => setSearchQuery(event.target.value)} placeholder="Rechercher..." className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-3 text-sm outline-none transition focus:border-emerald-400 focus:bg-white" />
          </label>
        </div>
        {loadError && <p role="alert" className="border-b border-amber-100 bg-amber-50 px-5 py-3 text-sm text-amber-800">Impossible de charger les contenus : {loadError}</p>}
        <div className="divide-y divide-slate-100">
          {visiblePublications.map((item) => (
            <article key={item.id} className="flex flex-col gap-3 px-5 py-4 transition hover:bg-slate-50/70 sm:flex-row sm:items-center">
              <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${styles.icon}`}><Icon className="h-4 w-4" /></div>
              <div className="min-w-0 flex-1"><h3 className="truncate text-sm font-semibold text-slate-800">{item.title}</h3><p className="mt-1 truncate text-xs text-slate-500">{item.description}</p></div>
              <span className={`w-fit rounded-full px-2.5 py-1 text-[11px] font-semibold ${item.status === "En ligne" ? styles.badge : item.status === "Programmée" ? "bg-amber-50 text-amber-700" : "bg-slate-100 text-slate-600"}`}>{item.status ?? "En ligne"}</span>
              <span className="text-xs text-slate-400 sm:w-32 sm:text-right">{item.date}</span>
            </article>
          ))}
          {!isLoading && !loadError && visiblePublications.length === 0 && <p className="px-5 py-10 text-center text-sm text-slate-500">{searchQuery ? "Aucun contenu ne correspond à cette recherche." : "Aucun contenu dans cette rubrique pour le moment."}</p>}
        </div>
      </section>
    </div>
  );
}

const sectionKind: Record<SectionKey, string> = {
  annonces: "Annonce",
  campagnes: "Campagne",
  traitements: "Traitement scientifique",
  "reseaux-sociaux": "Réseaux sociaux",
};
