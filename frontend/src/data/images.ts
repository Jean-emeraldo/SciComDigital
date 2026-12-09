import hero from "../assets/1.jpg";
import a from "../assets/a.jpg";
import b from "../assets/b.jpg";
import c from "../assets/c.jpg";
import d from "../assets/d.jpg";
import e from "../assets/e.jpg";
import f from "../assets/f.jpg";
import g from "../assets/g.jpg";
import h from "../assets/h.jpg";
import i from "../assets/i.jpg";

export const heroImage = hero;

// Si l'une de tes images (ex: e.jpg) est le globe avec la plante de "Pourquoi nous choisir ?", tu peux l'utiliser ici :
export const whyChooseUsImage = e;

export interface Article {
  id: number;
  title: string;
  desc: string;
  image: string;
  date?: string;
  category?: string;
  views?: string;
}

export const articles: Article[] = [
  {
    id: 1,
    title: "SciCom Digital : une nouvelle ère pour l'innovation numérique",
    desc: "Découvrez comment notre plateforme connectée transforme la communication scientifique.",
    image: a,
    date: "25 Août 2025",
    category: "Actualité",
    views: "1.2K",
  },
  {
    id: 2,
    title: "Conférence scientifique sur l'IA",
    desc: "Retour sur les avancées majeures de l'intelligence artificielle appliquée à la recherche.",
    image: b,
    date: "20 Août 2025",
    category: "Événement",
  },
  {
    id: 3,
    title: "Campagne verte : Reboisons ensemble",
    desc: "Notre initiative écologique pour un avenir numérique et environnemental durable.",
    image: c,
    date: "18 Août 2025",
    category: "Initiative",
  },
  {
    id: 4,
    title: "Offres d'emploi chez SciCom Digital",
    desc: "Rejoignez nos équipes d'experts en science des données et communication digitale.",
    image: d,
    date: "15 Août 2025",
    category: "Annonce",
  },
  {
    id: 5,
    title: "Traitement des données massives en laboratoire",
    desc: "Description de l'article E.",
    image: e,
    date: "10 Août 2025",
    category: "Science",
  },
  {
    id: 6,
    title: "Stratégie digitale pour les institutions",
    desc: "Description de l'article F.",
    image: f,
    date: "05 Août 2025",
    category: "Communication",
  },
  {
    id: 7,
    title: "Publication scientifique en libre accès",
    desc: "Description de l'article G.",
    image: g,
    date: "01 Août 2025",
    category: "Actualité",
  },
  {
    id: 8,
    title: "Sécurité des données de recherche",
    desc: "Description de l'article H.",
    image: h,
    date: "28 Juil 2025",
    category: "Technologie",
  },
  {
    id: 9,
    title: "Nouveaux partenariats académiques",
    desc: "Description de l'article I.",
    image: i,
    date: "22 Juil 2025",
    category: "Annonce",
  },
];
