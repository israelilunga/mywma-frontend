/**
 * Contenu de démonstration issu des maquettes.
 * À remplacer plus tard par un appel API / CMS sans toucher aux composants.
 */
export type SermonCategory = "Célébration" | "Enseignement" | "Culte";

export interface Sermon {
  id: string;
  title: string;
  category: SermonCategory;
}
export interface ContentItem {
  id: string;
  title: string;
  meta: string;
}

export const SERMONS: Sermon[] = [
  { id: "celebration", title: "Culte de célébration", category: "Célébration" },
  { id: "enseignement", title: "Culte d’Enseignement et Renforcement", category: "Enseignement" },
  { id: "revetement", title: "Culte de Revêtement de la Puissance", category: "Culte" },
];

export const PROGRAMS: ContentItem[] = [
  { id: "p1", title: "Culte de Revêtement de la Puissance", meta: "Programme · Détails à confirmer" },
  { id: "p2", title: "Culte d’Enseignement et Renforcement", meta: "Programme · Détails à confirmer" },
];

export const ANNOUNCEMENTS: ContentItem[] = [
  { id: "a1", title: "Atelier de l’Alliance de la prière", meta: "Annonce · À consulter" },
  { id: "a2", title: "Rencontre des mamans", meta: "Annonce · À consulter" },
  { id: "a3", title: "Opération Corée 2026", meta: "Annonce · À consulter" },
];

export const DOCUMENTS: ContentItem[] = [
  { id: "d1", title: "Guide de prières CHOP", meta: "Document original à ajouter" },
  { id: "d2", title: "CHOP PRAYERS", meta: "Document original à ajouter" },
];
