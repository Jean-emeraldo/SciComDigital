import { articles } from "./images";
import {
  createPublication,
  fetchPublications as fetchBackendPublications,
  importLegacyPublications,
  sendAssistantMessage,
  type PublicationRecord,
} from "../api";

export type PublicationKind = "Actualité" | "Campagne" | "Traitement scientifique" | "Réseaux sociaux" | "Annonce";

export interface PublicPublication {
  id: string;
  title: string;
  description: string;
  image: string;
  date: string;
  kind: PublicationKind;
  channel: string;
  status?: "En ligne" | "Programmée" | "Brouillon";
}

const existingNews: PublicPublication[] = articles.map((article) => ({
  id: `news-${article.id}`,
  title: article.title,
  description: article.desc,
  image: article.image,
  date: article.date ?? "Récemment",
  kind: article.category === "Annonce" ? "Annonce" : article.category === "Initiative" ? "Campagne" : article.category === "Science" ? "Traitement scientifique" : "Actualité",
  channel: "SciCom Digital",
}));

const samplePublications: PublicPublication[] = [
  ...existingNews,
  {
    id: "campaign-science-everyday",
    title: "La science au quotidien : rapprochons la recherche de tous",
    description: "Une campagne pour rendre les découvertes scientifiques accessibles et encourager le dialogue entre chercheurs et citoyens.",
    image: articles[2].image,
    date: "02 déc. 2026",
    kind: "Campagne",
    channel: "Campagne · 3 canaux",
  },
  {
    id: "treatment-marine-biodiversity",
    title: "Biodiversité marine : les résultats en quelques chiffres",
    description: "Une synthèse vulgarisée des données récentes sur la diversité des espèces et la santé des écosystèmes marins.",
    image: articles[4].image,
    date: "05 déc. 2026",
    kind: "Traitement scientifique",
    channel: "Contenu scientifique",
  },
  {
    id: "social-lab-behind-scenes",
    title: "Dans les coulisses de notre laboratoire",
    description: "Rencontre avec les équipes qui font avancer la recherche, un protocole et une découverte à la fois.",
    image: articles[1].image,
    date: "07 déc. 2026",
    kind: "Réseaux sociaux",
    channel: "LinkedIn · Instagram",
  },
  {
    id: "announcement-research-scholarship",
    title: "Appel à candidatures — bourse de recherche",
    description: "Les candidatures sont ouvertes pour accompagner les jeunes chercheurs dans leurs projets innovants.",
    image: articles[3].image,
    date: "Aujourd'hui",
    kind: "Annonce",
    channel: "Annonce officielle",
  },
];

const STORAGE_KEY = "scicom-publications";

function getSavedPublications(): PublicPublication[] {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return [];
  const parsed: unknown = JSON.parse(saved);
  if (
    !Array.isArray(parsed) ||
    !parsed.every((item: unknown) =>
      typeof item === "object" &&
      item !== null &&
      "id" in item &&
      "title" in item &&
      "description" in item &&
      "image" in item &&
      "date" in item &&
      "kind" in item &&
      "channel" in item
    )
  ) {
    throw new Error("Les publications enregistrées sont dans un format invalide.");
  }
  return parsed as PublicPublication[];
}

export function getPublications(): PublicPublication[] {
  return [...getSavedPublications(), ...samplePublications];
}

function fromRecord(publication: PublicationRecord): PublicPublication {
  const image = publication.image;
  return {
    ...publication,
    id: String(publication.id),
    image: image || articles[0].image,
    date: Number.isNaN(Date.parse(publication.date))
      ? publication.date
      : new Date(publication.date).toLocaleDateString("fr-FR"),
    kind: publication.kind as PublicationKind,
    status: !publication.is_published
      ? "Brouillon"
      : publication.is_scheduled
        ? "Programmée"
        : "En ligne",
  };
}

export async function fetchAllPublications(): Promise<PublicPublication[]> {
  const publications = await fetchBackendPublications();
  return [...publications.map(fromRecord), ...samplePublications];
}

export async function fetchManagedPublications(): Promise<PublicPublication[]> {
  const publications = await fetchBackendPublications(true);
  return publications.map(fromRecord);
}

export async function createPublicPublication(
  publication: {
    title: string;
    description: string;
    kind: PublicationKind;
    channel: string;
    image_url?: string;
    published_at?: string;
  },
  imageUpload?: File | null,
  ) {
    return createPublication(publication, imageUpload);
  }

export async function migrateSavedPublications(accessToken: string) {
  const saved = getSavedPublications();
  if (!saved.length) return 0;
  const result = await importLegacyPublications(saved, accessToken);
  localStorage.removeItem(STORAGE_KEY);
  return result.imported;
}

export async function askAssistant(
  message: string,
  history: Array<{ role: "user" | "assistant"; content: string }>,
) {
  return sendAssistantMessage(message, history);
}
