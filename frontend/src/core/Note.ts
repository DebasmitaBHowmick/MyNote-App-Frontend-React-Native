export type NoteCategory = "all" | "office" | "home";

export interface Note {
id: string;
  title: string;
  content: string;
  version: number;
  createdAt: number;
  updatedAt: number;
  deleted: boolean;
  isDirty: boolean; // frontend-only (syncing when offine/online);
  category: NoteCategory;
  ISbookMarked: boolean;
}