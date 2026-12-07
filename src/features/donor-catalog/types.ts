export type GameteFilter = "all" | "egg" | "sperm";
export type ViewMode = "grid" | "list";
export type ProfileTab = "phenotype" | "genetics" | "education" | "pedigree" | "compliance";

export interface DonorCatalogFilters {
  gameteType: GameteFilter;
  availability: string;
  bloodType: string;
  eyeColor: string;
  hairColor: string;
  skinTone: string;
  ethnicity: string;
  education: string;
  searchQuery: string;
  sortBy: string;
}
