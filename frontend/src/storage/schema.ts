export const NOTES_SCHEMA = `
CREATE TABLE IF NOT EXISTS notes (
  id TEXT PRIMARY KEY NOT NULL,
  title TEXT,
  content TEXT,
  version INTEGER,
  createdAt INTEGER,
  updatedAt INTEGER,
  deleted INTEGER,
  isDirty INTEGER
);
`;
