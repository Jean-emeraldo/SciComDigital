import {
  BarChart3,
  FlaskConical,
  Megaphone,
  Newspaper,
  Settings2,
  Share2,
  Sparkles,
  Users,
  type LucideIcon,
} from "lucide-react";

export type SectionKey =
  | "annonces"
  | "campagnes"
  | "traitements"
  | "reseaux-sociaux";

interface SectionConfig {
  title: string;
  description: string;
  icon: LucideIcon;
  action: string;
  count: string;
  metricLabel: string;
  accent: string;
  status: string;
  examples: { title: string; detail: string; status: string; date: string }[];
  publicationNoun: string;
}

export const sectionConfigs: Record<SectionKey, SectionConfig> = {
  annonces: {
    title: "Annonces",
    description: "Informez votre communauté et partagez les actualités importantes.",
    icon: Newspaper,
    action: "Créer une annonce",
    count: "12",
    metricLabel: "Annonces publiées",
    accent: "indigo",
    status: "En ligne",
    publicationNoun: "annonce",
    examples: [
      { title: "Appel à candidatures — bourse de recherche", detail: "Communauté scientifique", status: "En ligne", date: "Aujourd'hui" },
      { title: "Nouvelle plateforme de ressources", detail: "Actualité institutionnelle", status: "Programmée", date: "Demain, 09:00" },
      { title: "Journée portes ouvertes du laboratoire", detail: "Événement", status: "Brouillon", date: "12 déc. 2026" },
    ],
  },
  campagnes: {
    title: "Campagnes",
    description: "Planifiez vos prises de parole et suivez leur impact dans le temps.",
    icon: Megaphone,
    action: "Créer une campagne",
    count: "4",
    metricLabel: "Campagnes actives",
    accent: "emerald",
    status: "Active",
    publicationNoun: "campagne",
    examples: [
      { title: "La science au quotidien", detail: "Sensibilisation · 3 canaux", status: "Active", date: "Depuis le 02 déc." },
      { title: "Semaine de l'innovation", detail: "Événement · 2 canaux", status: "À venir", date: "15 déc. 2026" },
      { title: "Rejoignez nos chercheurs", detail: "Recrutement · 1 canal", status: "Brouillon", date: "À planifier" },
    ],
  },
  traitements: {
    title: "Traitements scientifiques",
    description: "Organisez vos contenus de recherche et préparez leur diffusion.",
    icon: FlaskConical,
    action: "Créer un contenu",
    count: "28",
    metricLabel: "Contenus traités",
    accent: "blue",
    status: "Terminé",
    publicationNoun: "contenu scientifique",
    examples: [
      { title: "Synthèse sur la biodiversité marine", detail: "Résumé · 8 pages", status: "Terminé", date: "Aujourd'hui" },
      { title: "Données climatiques — rapport annuel", detail: "Analyse · 4 fichiers", status: "En cours", date: "Mis à jour hier" },
      { title: "Étude sur les matériaux durables", detail: "Traduction · FR / EN", status: "À vérifier", date: "05 déc. 2026" },
    ],
  },
  "reseaux-sociaux": {
    title: "Réseaux sociaux",
    description: "Préparez vos publications et gardez une voix cohérente sur chaque réseau.",
    icon: Share2,
    action: "Créer une publication",
    count: "8",
    metricLabel: "Publications publiées",
    accent: "amber",
    status: "Publié",
    publicationNoun: "publication sociale",
    examples: [
      { title: "Les coulisses de notre laboratoire", detail: "Instagram · LinkedIn", status: "Publié", date: "Aujourd'hui" },
      { title: "Un résultat qui fait avancer la recherche", detail: "LinkedIn", status: "Programmé", date: "Demain, 11:30" },
      { title: "Le saviez-vous ? La donnée du jour", detail: "Facebook · Instagram", status: "Brouillon", date: "À planifier" },
    ],
  },
};

export const navigation = [
  { label: "Vue d'ensemble", to: "/dashboard", icon: BarChart3, end: true },
  { label: "Annonces", to: "/dashboard/annonces", icon: Newspaper },
  { label: "Campagnes", to: "/dashboard/campagnes", icon: Megaphone },
  { label: "Traitements", to: "/dashboard/traitements", icon: FlaskConical },
  { label: "Réseaux sociaux", to: "/dashboard/reseaux-sociaux", icon: Share2 },
  { label: "Assistant IA", to: "/dashboard/assistant-ia", icon: Sparkles },
  { label: "Utilisateurs", to: "/dashboard/utilisateurs", icon: Users },
  { label: "Paramètres", to: "/dashboard/parametres", icon: Settings2 },
];
