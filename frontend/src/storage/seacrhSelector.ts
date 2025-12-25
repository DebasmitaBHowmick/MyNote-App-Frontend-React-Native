import type { RootState } from "../store/index";
import type { Note } from "../core/Note";

export const selectAllNotes = (state: RootState): Note[] => {
    return state.notes.notes;
};

/**
 * Factory selector for search
 * This keeps memoization correct
 */

export const makeSelectFilteredNotes = (searchText: string) => {
  return (state: RootState): Note[] => {
    if (!searchText.trim()) {
      return state.notes.notes;
    }

    const query = searchText.toLowerCase();

    return state.notes.notes.filter(
      (note) => note.title.toLowerCase().includes(query) || note.content.toLowerCase().includes(query)
    );
  };
};