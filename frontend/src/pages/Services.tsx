import { ArrowRight, FlaskConical, Megaphone, Newspaper, Share2, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const services = [
  { title: "Traitements scientifiques", description: "Transformez des données et travaux de recherche en contenus structurés, synthèses et ressources plus accessibles.", icon: FlaskConical, to: "/dashboard/traitements", color: "bg-blue-50 text-blue-700", detail: "Analyse · synthèse · valorisation" },
  { title: "Campagnes de communication", description: "Préparez vos campagnes et organisez vos prises de parole autour de vos projets et événements.", icon: Megaphone, to: "/dashboard/campagnes", color: "bg-emerald-50 text-emerald-700", detail: "Planification · stratégie · suivi" },
  { title: "Annonces publiques", description: "Partagez vos informations, appels à projets, actualités et événements auprès de votre communauté.", icon: Newspaper, to: "/dashboard/annonces", color: "bg-indigo-50 text-indigo-700", detail: "Actualités · appels · événements" },
  { title: "Réseaux sociaux", description: "Préparez des publications adaptées à vos canaux et gardez une communication cohérente.", icon: Share2, to: "/dashboard/reseaux-sociaux", color: "bg-amber-50 text-amber-700", detail: "Contenu · aperçu · organisation" },
];

export default function Services() {
  return (
    <div className="min-h-screen bg-[#f8fafc]"><Navbar />
      <main>
        <section className="bg-[#071326] px-6 py-20 text-white sm:py-24"><div className="mx-auto max-w-7xl"><p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#53e8c1]">Nos services</p><h1 className="mt-4 max-w-3xl text-4xl font-extrabold tracking-tight sm:text-5xl">De la recherche à une communication qui rapproche.</h1><p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300">Des outils pour traiter les contenus scientifiques, organiser vos campagnes et partager vos actualités sur les bons canaux.</p></div></section>
        <section className="mx-auto max-w-7xl px-6 py-14 sm:py-18"><div className="grid gap-5 md:grid-cols-2">{services.map(({ title, description, icon: Icon, to, color, detail }) => <article key={title} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md sm:p-8"><span className={`flex h-12 w-12 items-center justify-center rounded-2xl ${color}`}><Icon className="h-6 w-6" /></span><p className="mt-6 text-xs font-semibold uppercase tracking-wider text-[#0f766e]">{detail}</p><h2 className="mt-2 text-xl font-bold text-slate-900">{title}</h2><p className="mt-3 flex-1 text-sm leading-relaxed text-slate-500">{description}</p><Link to={to} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#0f766e] hover:gap-3">Découvrir le service <ArrowRight className="h-4 w-4" /></Link></article>)}</div>
          <div className="mt-8 flex flex-col items-start justify-between gap-5 rounded-2xl bg-gradient-to-r from-[#0a2834] to-[#0b554b] p-6 text-white sm:flex-row sm:items-center sm:p-8"><div className="flex items-start gap-3"><Sparkles className="mt-1 h-5 w-5 shrink-0 text-[#53e8c1]" /><div><h2 className="font-bold">Besoin d'un coup de main pour vos contenus ?</h2><p className="mt-1 text-sm text-slate-300">L'assistant SciCom vous aide à préparer vos idées.</p></div></div><Link to="/dashboard/assistant-ia" className="rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-[#0b433d] hover:bg-emerald-50">Découvrir l'assistant</Link></div>
        </section>
      </main><Footer />
    </div>
  );
}
