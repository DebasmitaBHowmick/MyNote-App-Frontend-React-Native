import { createAsyncThunk } from "@reduxjs/toolkit";
import type { Note } from "../core/Note";
import { noteStorage } from "../storage/NoteStorage";
import type { RootState } from "./index";
import { API_URL } from "../config/api";
/**
 * Load all notes from SQLite into Redux
 */
export const fetchAllNotes = createAsyncThunk<
  Note[],
  void,
  { rejectValue: string }
>("notes/fetchAll", async (_, { rejectWithValue }) => {
  try {
    const notes = await noteStorage.getAll();
    return notes ?? [];
  } catch (err) {
    console.error("fetchAllNotes error:", err);
    return rejectWithValue("Failed to load notes");
  }
});


// Persist a single note to SQLite

export const persistNote = createAsyncThunk<
  Note,          // return type
  Note           // argument type
>("notes/persistNote",
  async (note) => {
    await noteStorage.save(note);
    return note;
  }
);

/**
 * Sync dirty notes with backend
 * This is NOT a refetch
 * This is reconciliation
 */
export const syncNotes = createAsyncThunk<
  Note[],
  void,
  { state: RootState }
>(
  "notes/sync",
  async (_, { getState, rejectWithValue }) => {
    const { notes } = getState().notes;

    // Only send dirty notes
    const dirtyNotes = notes.filter(note => note.isDirty);

    if (dirtyNotes.length === 0) {
      return [];
    }

    try {
      const response = await fetch(`${API_URL}/notes/sync`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ notes: dirtyNotes }),
      });

      if (!response.ok) {
        throw new Error("Failed to sync notes");
      }

      const syncedNotes: Note[] = await response.json() as Note[];

      return syncedNotes;
    } catch (error) {
      return rejectWithValue("Sync failed");
    }
  }
);