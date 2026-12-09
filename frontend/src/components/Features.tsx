import {
  FlaskConical,
  Megaphone,
  Newspaper,
  Users,
  ArrowRight,
  Target,
} from "lucide-react";
import { Link } from "react-router-dom";
import Reveal from "./Reveal";

export default function Features() {
  return (
    <section id="services" className="bg-[#f8fafc] pt-4 pb-16">
      <div className="mx-auto max-w-7xl px-6">
        {/* En-tête de section */}
        <Reveal className="text-center">
          <div className="inline-flex items-center gap-3 text-sm font-semibold text-slate-600">
            <span className="h-0.5 w-8 rounded-full bg-[#10d4a4]" />
            <span>Nos Services</span>
            <span className="h-0.5 w-8 rounded-full bg-[#10d4a4]" />
          </div>
          <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
            Des solutions complètes pour vos besoins
          </h2>
        </Reveal>

        {/* Grille des 4 cartes */}
        <Reveal className="reveal-stagger-grid mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {/* Carte 1 : Traitements Scientifiques */}
          <div className="group relative overflow-hidden rounded-2xl border border-blue-100 bg-gradient-to-br from-white via-[#f3f8ff] to-[#e4f0ff] p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
            <div className="relative z-10 flex items-start gap-3.5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#0d6efd] text-white shadow-md shadow-blue-500/30">
                <FlaskConical className="h-6 w-6" />
              </div>
              <div className="pr-4">
                <h3 className="text-base font-bold leading-snug text-slate-900">
                  Traitements Scientifiques
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  Analysez et exploitez vos données avec des outils avancés.
                </p>
                <Link
                  to="/dashboard/traitements"
                  className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#0d6efd] transition group-hover:gap-2"
                >
                  <span>En savoir plus</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            {/* Illustration décorative : Graphique / Courbe */}
            <svg
              className="pointer-events-none absolute -bottom-1 right-0 h-20 w-28 text-blue-500/20"
              viewBox="0 0 120 80"
              fill="none"
            >
              <rect x="25" y="45" width="8" height="35" rx="2" fill="currentColor" />
              <rect x="40" y="35" width="8" height="45" rx="2" fill="currentColor" />
              <rect x="55" y="50" width="8" height="30" rx="2" fill="currentColor" />
              <rect x="70" y="25" width="8" height="55" rx="2" fill="currentColor" />
              <rect x="85" y="18" width="8" height="62" rx="2" fill="currentColor" />
              <path
                d="M15 60 L40 42 L60 48 L95 14"
                stroke="#3b82f6"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeOpacity="0.45"
              />
              <circle cx="40" cy="42" r="3" fill="#3b82f6" fillOpacity="0.6" />
              <circle cx="60" cy="48" r="3" fill="#3b82f6" fillOpacity="0.6" />
              <circle cx="95" cy="14" r="3.5" fill="#3b82f6" fillOpacity="0.7" />
            </svg>
          </div>

          {/* Carte 2 : Communication & Publicité */}
          <div className="group relative overflow-hidden rounded-2xl border border-emerald-100 bg-gradient-to-br from-white via-[#f2fcf8] to-[#dff7ec] p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
            <div className="relative z-10 flex items-start gap-3.5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#10b981] text-white shadow-md shadow-emerald-500/30">
                <Megaphone className="h-6 w-6" />
              </div>
              <div className="pr-8">
                <h3 className="text-base font-bold leading-snug text-slate-900">
                  Communication & Publicité
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  Créez et gérez vos campagnes publicitaires efficacement.
                </p>
                <Link
                  to="/dashboard/campagnes"
                  className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#0d6efd] transition group-hover:gap-2"
                >
                  <span>En savoir plus</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            {/* Illustration décorative : Cible */}
            <div className="pointer-events-none absolute -bottom-2 -right-2 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600">
              <Target className="h-14 w-14 stroke-[1.75]" />
            </div>
          </div>

          {/* Carte 3 : Annonces Publiques */}
          <div className="group relative overflow-hidden rounded-2xl border border-indigo-100 bg-gradient-to-br from-white via-[#f5f3ff] to-[#ebe7fe] p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
            <div className="relative z-10 flex items-start gap-3.5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#6366f1] text-white shadow-md shadow-indigo-500/30">
                <Newspaper className="h-6 w-6" />
              </div>
              <div className="pr-10">
                <h3 className="text-base font-bold leading-snug text-slate-900">
                  Annonces Publiques
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  Diffusez vos annonces et actualités en toute simplicité.
                </p>
                <Link
                  to="/dashboard/annonces"
                  className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#0d6efd] transition group-hover:gap-2"
                >
                  <span>En savoir plus</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            {/* Illustration décorative : Journal NEWS */}
            <div className="pointer-events-none absolute -bottom-2 -right-1 rotate-[-8deg] rounded-lg border border-slate-300/80 bg-white/90 p-2 shadow-sm">
              <div className="border-b border-slate-300 pb-0.5 text-[9px] font-black tracking-wider text-slate-700">
                NEWS
              </div>
              <div className="mt-1 flex gap-1">
                <div className="h-6 w-6 rounded-sm bg-slate-200" />
                <div className="space-y-1">
                  <div className="h-1 w-7 rounded bg-slate-300" />
                  <div className="h-1 w-6 rounded bg-slate-300" />
                  <div className="h-1 w-7 rounded bg-slate-300" />
                </div>
              </div>
            </div>
          </div>

          {/* Carte 4 : Réseaux Sociaux */}
          <div className="group relative overflow-hidden rounded-2xl border border-amber-100 bg-gradient-to-br from-white via-[#fffbeb] to-[#fef3c7] p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
            <div className="relative z-10 flex items-start gap-3.5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#f59e0b] text-white shadow-md shadow-amber-500/30">
                <Users className="h-6 w-6" />
              </div>
              <div className="pr-12">
                <h3 className="text-base font-bold leading-snug text-slate-900">
                  Réseaux Sociaux
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  Gérez votre présence en ligne sur toutes les plateformes.
                </p>
                <Link
                  to="/dashboard/reseaux-sociaux"
                  className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#0d6efd] transition group-hover:gap-2"
                >
                  <span>En savoir plus</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            {/* Illustration décorative : Bulles Réseaux Sociaux */}
            <div className="pointer-events-none absolute bottom-2.5 right-2.5 grid grid-cols-2 gap-1.5">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#1877f2] text-[11px] font-bold text-white shadow-sm">
                f
              </span>
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#ff0000] text-[9px] font-bold text-white shadow-sm">
                ▶
              </span>
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-900 text-[10px] font-bold text-white shadow-sm">
                𝕏
              </span>
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#0a66c2] text-[10px] font-bold text-white shadow-sm">
                in
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
