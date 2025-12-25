import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { Note } from '../core/Note';
import { fetchAllNotes, persistNote } from './noteThunks';
import { syncNotes } from './noteThunks';

interface NotesState {
  notes: Note[];
  syncStatus: 'idle' | 'syncing' | 'error' | 'offline' | 'synced';
  loading: boolean;
  error: string | null;
}

const initialState: NotesState = {
  notes: [],
  syncStatus: 'idle',
  loading: false,
  error: null,
};

const noteSlice = createSlice({
  name: 'notes',
  initialState,
  reducers: {
    setNotes(state, action: PayloadAction<Note[]>) {
      state.notes = action.payload;
    },

    addNotes(state, action: PayloadAction<Note>) {
      state.notes.push(action.payload);
    },

    updateNote(state, action: PayloadAction<Note>) {
      const index = state.notes.findIndex(
        note => note.id === action.payload.id,
      );
      if (index !== -1) {
        state.notes[index] = action.payload;
      }
    },

    setSyncStatus(state, action: PayloadAction<NotesState['syncStatus']>) {
      state.syncStatus = action.payload;
    },
    //Soft delete a note
    //We do NOT remove it from state immediately
    //We mark it deleted so it can sync later

    deleteNote(state, action: PayloadAction<string>) {
      const note = state.notes.find(n => n.id === action.payload);

      if (note) {
        note.deleted = true;
        note.isDirty = true;
        note.version += 1;
        note.updatedAt = Date.now();
      }
    },

    toggleBookmark(state, action: PayloadAction<string>) {
      const note = state.notes.find(n => n.id === action.payload);

      if (note) {
        note.ISbookMarked = !note.ISbookMarked;
        note.isDirty = true;
        note.version += 1;
        note.updatedAt = Date.now();
      }
    },
  },
  extraReducers: builder => {
    builder.addCase(fetchAllNotes.pending, state => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(fetchAllNotes.fulfilled, (state, action) => {
      state.loading = false;
      state.notes = action.payload;
    });
    builder
      .addCase(fetchAllNotes.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch notes';
      })
      .addCase(persistNote.rejected, (state, action) => {
        // Persistence failed, but UI already updated
        // You can mark note as dirty here later
        state.error = action.error.message || 'Failed to persist note';
      })
      .addCase(syncNotes.pending, state => {
        state.syncStatus = 'syncing';
      })
      .addCase(syncNotes.fulfilled, (state, action) => {
        action.payload.forEach(serverNote => {
          const index = state.notes.findIndex(n => n.id === serverNote.id);

          if (index !== -1) {
            state.notes[index] = {
              ...serverNote,
              isDirty: false,
            };
          }
        });

        state.syncStatus = 'synced';
      })
      .addCase(syncNotes.rejected, state => {
        state.syncStatus = 'error';
      });
  },
});

export const {
  setNotes,
  addNotes,
  updateNote,
  deleteNote,
  setSyncStatus,
  toggleBookmark,
} = noteSlice.actions;
export default noteSlice.reducer;
