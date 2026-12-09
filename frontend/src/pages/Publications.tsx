import { useEffect, useMemo, useState } from "react";
import { ArrowRight, CalendarDays, Search, Tag } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { fetchAllPublications, getPublications, type PublicationKind, type PublicPublication } from "../data/publications";

const filters: Array<"Tout" | PublicationKind> = ["Tout", "Actualité", "Campagne", "Traitement scientifique", "Réseaux sociaux", "Annonce"];

const badges: Record<PublicationKind, string> = {
  Actualité: "bg-slate-100 text-slate-700",
  Campagne: "bg-emerald-50 text-emerald-700",
  "Traitement scientifique": "bg-blue-50 text-blue-700",
  "Réseaux sociaux": "bg-violet-50 text-violet-700",
  Annonce: "bg-amber-50 text-amber-800",
};

export default function Publications({ announcementsOnly = false }: { announcementsOnly?: boolean }) {
  const [filter, setFilter] = useState<"Tout" | PublicationKind>(announcementsOnly ? "Annonce" : "Tout");
  const [search, setSearch] = useState("");
  const [publications, setPublications] = useState<PublicPublication[]>([]);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    let active = true;
    fetchAllPublications()
      .then((items) => {
        if (active) setPublications(items);
      })
      .catch((caught: unknown) => {
        if (active) {
          setPublications(getPublications());
          setLoadError(caught instanceof Error ? caught.message : "Impossible de charger les publications.");
        }
      });
    return () => { active = false; };
  }, []);

  const visiblePublications = useMemo(() => publications.filter((publication) => {
    const matchesKind = announcementsOnly ? publication.kind === "Annonce" : filter === "Tout" || publication.kind === filter;
    const query = search.trim().toLocaleLowerCase("fr");
    const matchesSearch = !query || `${publication.title} ${publication.description} ${publication.kind} ${publication.channel}`.toLocaleLowerCase("fr").includes(query);
    return matchesKind && matchesSearch;
  }), [announcementsOnly, filter, publications, search]);
  const pageTitle = announcementsOnly ? "Annonces" : "Actualités";

  return (
    <div className="min-h-screen bg-[#f8fafc]"><Navbar />
      <main>
        <section className="bg-[#071326] px-6 py-16 text-white sm:py-20"><div className="mx-auto max-w-7xl"><p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#53e8c1]">SciCom Digital · Publications</p><h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">{pageTitle}</h1><p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300">{announcementsOnly ? "Retrouvez les annonces publiques, appels à projets et informations partagées par SciCom Digital." : "Parcourez les publications de SciCom Digital : actualités, campagnes, contenus scientifiques et publications sur les réseaux sociaux."}</p></div></section>
        <section className="mx-auto max-w-7xl px-6 py-10 sm:py-14">
          {!announcementsOnly && <div className="mb-6 flex flex-wrap gap-2" aria-label="Filtrer par type de publication">{filters.map((item) => <button type="button" key={item} onClick={() => setFilter(item)} aria-pressed={filter === item} className={`rounded-full border px-3.5 py-2 text-xs font-semibold transition ${filter === item ? "border-[#0f766e] bg-[#0f766e] text-white" : "border-slate-200 bg-white text-slate-600 hover:border-emerald-300 hover:text-[#0f766e]"}`}>{item}</button>)}</div>}
          <div className="mb-7 flex flex-col justify-between gap-3 sm:flex-row sm:items-center"><p className="text-sm text-slate-500"><strong className="text-slate-800">{visiblePublications.length}</strong> publication{visiblePublications.length > 1 ? "s" : ""} affichée{visiblePublications.length > 1 ? "s" : ""}</p><label className="relative block sm:w-72"><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" /><input value={search} onChange={(event) => setSearch(event.target.value)} aria-label="Rechercher une publication" placeholder="Rechercher une publication..." className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-sm outline-none focus:border-emerald-400" /></label></div>
          {loadError && <p role="alert" className="mb-5 rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">Le serveur n'a pas pu être contacté : {loadError}. Les contenus d'exemple et de ce navigateur restent affichés.</p>}
          {visiblePublications.length ? <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">{visiblePublications.map((publication) => <article key={publication.id} className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"><div className="relative h-48 overflow-hidden bg-slate-100"><img src={publication.image} alt="" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" /><span className={`absolute left-4 top-4 rounded-full px-3 py-1 text-[11px] font-bold ${badges[publication.kind]}`}>{publication.kind}</span></div><div className="p-5"><div className="flex items-center gap-2 text-[11px] text-slate-400"><CalendarDays className="h-3.5 w-3.5" />{publication.date}<span className="text-slate-300">·</span><Tag className="h-3 w-3" />{publication.channel}</div><h2 className="mt-3 text-lg font-bold leading-snug text-slate-900">{publication.title}</h2><p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-500">{publication.description}</p></div></article>)}</div> : <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center"><h2 className="text-lg font-bold text-slate-800">Aucune publication trouvée</h2><p className="mt-2 text-sm text-slate-500">Essayez une autre recherche ou un autre filtre.</p></div>}
          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-emerald-100 bg-emerald-50/70 p-5 sm:flex-row sm:items-center"><p className="text-sm text-slate-700">Vous gérez l'équipe éditoriale ? Accédez à votre espace de publication.</p><Link to="/connexion" className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[#0f766e] hover:underline">Accéder au tableau de bord <ArrowRight className="h-4 w-4" /></Link></div>
        </section>
      </main><Footer />
    </div>
  );
}
