import {
  CapacitorSQLite,
  SQLiteConnection,
  type SQLiteDBConnection,
} from "@capacitor-community/sqlite";
import { createTables } from "./schema";

let sqlite: SQLiteConnection;
let db: SQLiteDBConnection;

export function getDB() {
  if (!db) {
    throw new Error("SQLite not initialized. Call initSQLite() first.");
  }
  return db;
}

export async function initSQLite() {
  sqlite = new SQLiteConnection(CapacitorSQLite);

  db = await sqlite.createConnection(
    "myFitnessApp",
    false,
    "no-encryption",
    1,
    false,
  );

  await db.open();

  await createTables(db);
}
