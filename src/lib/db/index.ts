import { Capacitor } from "@capacitor/core";
import { initSQLite } from "./sqlite";
import { sqliteImpl } from "./sqlite/sqliteImpl";
import { dexieImpl } from "./dexie/dexieImpl";
import type { DB } from "./interface";

let db: DB;

export async function initDB() {
  if (Capacitor.isNativePlatform()) {
    await initSQLite();
    db = sqliteImpl;
  } else {
    db = dexieImpl;
  }
}

export function useDB() {
  if (!db) {
    throw new Error("DB not initialized. Call initDB() first.");
  }
  return db;
}
