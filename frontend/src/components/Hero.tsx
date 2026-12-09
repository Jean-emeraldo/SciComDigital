import { Rocket, ArrowRight, Play } from "lucide-react";
import { heroImage } from "../data/images";

export default function Hero() {
  return (
    <section
      id="accueil"
      className="hero-section relative overflow-hidden bg-[#061224] bg-cover bg-center pt-12 pb-28 text-white lg:min-h-[640px] lg:pt-20 lg:pb-36"
      style={{ backgroundImage: `url(${heroImage})` }}
    >
      {/* Dégradé sombre asymétrique pour assurer la lisibilité du texte à gauche tout en révélant le visuel à droite */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#051020]/95 via-[#071832]/80 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#051020]/70 via-transparent to-[#051020]/40" />
      <div aria-hidden="true" className="hero-orb pointer-events-none absolute right-[8%] top-[18%] h-56 w-56 rounded-full bg-[#10d4a4]/20 blur-3xl sm:h-72 sm:w-72" />

      {/* Contenu principal */}
      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <div className="max-w-2xl">
          {/* Badge pilule supérieur */}
          <div className="hero-reveal inline-flex items-center gap-2 rounded-full border border-[#10d4a4]/40 bg-[#0d3b3e]/70 px-4 py-1.5 text-xs font-medium text-[#34f5c5] shadow-[0_0_20px_rgba(16,212,164,0.2)] backdrop-blur-sm sm:text-sm">
            <Rocket className="h-4 w-4 text-[#10d4a4]" />
            <span>Innovons ensemble pour un monde connecté</span>
          </div>

          {/* Titre principal bicolore */}
          <h1 className="hero-reveal hero-reveal--2 mt-6 text-5xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl">
            <span className="text-white">SciCom </span>
            <span className="bg-gradient-to-r from-[#10d4a4] to-[#00b4d8] bg-clip-text text-transparent">
              Digital
            </span>
          </h1>

          {/* Accroche principale */}
          <p className="hero-reveal hero-reveal--3 mt-5 text-xl font-semibold leading-snug text-white sm:text-2xl lg:text-[26px]">
            Une plateforme intelligente pour le traitement des informations
            scientifiques et la gestion de votre communication digitale.
          </p>

          {/* Description secondaire */}
          <p className="hero-reveal hero-reveal--4 mt-4 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Analysez, communiquez, publiez et innovez avec la puissance de
            l'intelligence artificielle.
          </p>

          {/* Boutons d'action */}
          <div className="hero-reveal hero-reveal--5 mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#services"
              className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#10d4a4] to-[#1473e6] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_8px_25px_rgba(16,212,164,0.35)] transition hover:brightness-110 active:scale-95 sm:text-base"
            >
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              <span>Découvrir nos services</span>
            </a>

            <a
              href="#presentation"
              className="group inline-flex items-center gap-2.5 rounded-full border border-white/30 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:border-white/60 hover:bg-white/10 active:scale-95 sm:text-base"
            >
              <Play className="h-4 w-4 fill-white text-white" />
              <span>Voir la présentation</span>
            </a>
          </div>
        </div>
      </div>

      {/* Séparateur courbé blanc en bas de la section (transition vers "Nos Services") */}
      <div className="pointer-events-none absolute -bottom-1 left-0 right-0 z-10 w-full overflow-hidden leading-none">
        <svg
          viewBox="0 0 1440 70"
          fill="none"
          xmlns="http://w3.org"
          className="h-8 w-full sm:h-12 lg:h-16"
          preserveAspectRatio="none"
        >
          <path
            d="M0 70V45C480 -10 960 -10 1440 45V70H0Z"
            fill="#f8fafc"
          />
        </svg>
      </div>
    </section>
  );
}
