import {
  Megaphone,
  ArrowRight,
  Star,
  Cpu,
  BrainCircuit,
  ShieldCheck,
  Headset,
} from "lucide-react";
import { articles, whyChooseUsImage } from "../data/images";
import ArticleCard from "./ArticleCard";
import { Link } from "react-router-dom";
import Reveal from "./Reveal";

const advantages = [
  {
    icon: Cpu,
    title: "Technologie Avancée",
    desc: "Des outils modernes et performants",
    bg: "bg-emerald-100",
    color: "text-emerald-600",
  },
  {
    icon: BrainCircuit,
    title: "Intelligence Artificielle",
    desc: "Un assistant intelligent à votre service",
    bg: "bg-blue-100",
    color: "text-blue-600",
  },
  {
    icon: ShieldCheck,
    title: "Sécurité Renforcée",
    desc: "Vos données protégées à 100%",
    bg: "bg-teal-100",
    color: "text-teal-600",
  },
  {
    icon: Headset,
    title: "Support 24/7",
    desc: "Une équipe toujours disponible",
    bg: "bg-indigo-100",
    color: "text-indigo-600",
  },
];

export default function Articles() {
  const featuredArticle = articles[0];
  const sideArticles = articles.slice(1, 4);

  return (
    <section id="actualites" className="bg-[#f8fafc] pb-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-6 lg:grid-cols-12">
          {/* BLOC GAUCHE : Actualités & Annonces */}
          <Reveal className="flex flex-col justify-between rounded-2xl bg-gradient-to-br from-[#09182f] via-[#0c2142] to-[#081529] p-6 text-white shadow-lg lg:col-span-7">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2.5">
                <Megaphone className="h-5 w-5 text-amber-400" />
                <h2 className="text-lg font-bold tracking-tight sm:text-xl">
                  Actualités & Annonces
                </h2>
              </div>

              <Link
                to="/actualites"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#10d4a4] transition hover:underline"
              >
                <span>Voir toutes</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="mt-5 grid gap-5 xl:grid-cols-12 xl:items-center">
              <div className="xl:col-span-7">
                {featuredArticle && (
                  <ArticleCard {...featuredArticle} featured />
                )}
              </div>

              <div className="space-y-2 border-t border-white/10 pt-4 xl:col-span-5 xl:border-l xl:border-t-0 xl:pl-4 xl:pt-0">
                {sideArticles.map((article) => (
                  <ArticleCard key={article.id} {...article} />
                ))}
              </div>
            </div>
          </Reveal>

          {/* BLOC DROITE : Pourquoi nous choisir ? */}
          <Reveal className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-6 shadow-md lg:col-span-5" delay={100}>
            <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-2/5 sm:block">
              <img
                src={whyChooseUsImage}
                alt="Avenir numérique durable"
                className="h-full w-full object-cover opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent" />
            </div>

            <div className="relative z-10 max-w-sm">
              <div className="flex items-center gap-2">
                <Star className="h-5 w-5 fill-[#10b981] text-[#10b981]" />
                <h2 className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
                  Pourquoi nous choisir ?
                </h2>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {advantages.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.title} className="flex items-start gap-2.5">
                      <div
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${item.bg} ${item.color}`}
                      >
                        <Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <h3 className="text-xs font-bold leading-snug text-slate-900">
                          {item.title}
                        </h3>
                        <p className="mt-0.5 text-[11px] leading-tight text-slate-600">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
