
import { NOTES_SCHEMA } from "./schema";
import { openDb } from "./sqlite3";

let db: any = null;

export async function initDB() {
  if (db) return db;

  db = await openDb();
  await db.executeSql(NOTES_SCHEMA);

  return db;
}
