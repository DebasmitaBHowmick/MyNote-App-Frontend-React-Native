import { configureStore } from "@reduxjs/toolkit";
import noteReducer from "./noteSlice";

export const store = configureStore({
    reducer: {
        notes: noteReducer
    }
});

/**
 * These types help TypeScript understand Redux
 * You'll use them later in hooks.
 */
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;