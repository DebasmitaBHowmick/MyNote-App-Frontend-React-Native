import type { Note } from "../core/Note";
import { initDB } from "./initDB";

export interface NoteStorage{
    getAll(): Promise<Note[]>,
    getById(id: string): Promise<Note | null>;
  save(note: Note): Promise<void>;
  remove(id: string): Promise<void>;
};


/**
 * SQLite implementation of NoteStorage
 */
export const noteStorage: NoteStorage = {
  async getAll(): Promise<Note[]> {
    try{
    const db = await initDB();
    const [result] = await db.executeSql(
      "SELECT * FROM notes WHERE deleted = 0 ORDER BY updatedAt DESC"
    );

    const notes: Note[] = [];

    for (let i = 0; i < result.rows.length; i++) {
      const row = result.rows.item(i);

      notes.push({
        id: row.id,
        title: row.title,
        content: row.content,
        version: row.version,
        createdAt: row.createdAt,
        updatedAt: row.updatedAt,
        deleted: Boolean(row.deleted),
        isDirty: Boolean(row.isDirty),
        category: row.category,
        ISbookMarked: Boolean(row.ISbookMarked),
      });
    }

    return notes;
  } catch (error) {
    console.error("Error in getAll:", error);
    return [];
  }
  },

  async getById(id: string): Promise<Note | null> {
    const db = await initDB();
    const [result] = await db.executeSql(
      "SELECT * FROM notes WHERE id = ? LIMIT 1",
      [id]
    );

    if (result.rows.length === 0) return null;

    const row = result.rows.item(0);

    return {
      id: row.id,
      title: row.title,
      content: row.content,
      version: row.version,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
      deleted: Boolean(row.deleted),
      isDirty: Boolean(row.isDirty),
      category: row.category,
      ISbookMarked: Boolean(row.ISbookMarked),
    };
  },

  async save(note: Note): Promise<void> {
    const db = await initDB();

    await db.executeSql(
      `
      INSERT OR REPLACE INTO notes
      (id, title, content, version, createdAt, updatedAt, deleted, isDirty, category, ISbookMarked)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `,
      [
        note.id,
        note.title,
        note.content,
        note.version,
        note.createdAt,
        note.updatedAt,
        note.deleted ? 1 : 0,
        note.isDirty ? 1 : 0,
        note.category,
        note.ISbookMarked ? 1 : 0,
      ]
    );
  },

  async remove(id: string): Promise<void> {
    const db = await initDB();

    await db.executeSql(
      `
      UPDATE notes
      SET deleted = 1,
          isDirty = 1,
          version = version + 1,
          updatedAt = ?
      WHERE id = ?
      `,
      [Date.now(), id]
    );
  },
};