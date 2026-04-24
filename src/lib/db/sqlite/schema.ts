import { type SQLiteDBConnection } from "@capacitor-community/sqlite";

export async function createTables(db: SQLiteDBConnection) {
  await db.execute(`
    CREATE TABLE IF NOT EXISTS user (
      id INTEGER PRIMARY KEY,
      name TEXT NOT NULL,
      dateOfBirth TEXT NOT NULL,
      weight REAL NOT NULL,
      height REAL NOT NULL,
      sex TEXT NOT Null
    );
  `);

  await db.execute(`
    CREATE TABLE IF NOT EXISTS macroGoal (
      id INTEGER PRIMARY KEY,
      calories REAL,
      carbohydrates REAL,
      protein REAL,
      fat REAL,
      createdAt INTEGER DEFAULT (strftime('%s', 'now') * 1000)
    );`);

  await db.execute(`
    CREATE TABLE IF NOT EXISTS generalGoal (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      startWeight REAL NOT NULL,
      startDate TEXT NOT NULL,            
      goalWeight REAL NOT NULL,
      active TEXT NOT NULL,    
      weeklyGoal TEXT NOT NULL
    );`);
  await db.execute(`
      CREATE TABLE IF NOT EXISTS weightLogs (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        date TEXT NOT NULL,
        weight REAL NOT NULL,
        createdAt INTEGER DEFAULT (strftime('%s', 'now') * 1000)
      );
    `);
  await db.execute(`
      CREATE TABLE IF NOT EXISTS foodLog (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        foodName TEXT NOT NULL,
        mealType TEXT NOT NULL,
        calories REAL NOT NULL,
        carbohydrates REAL NOT NULL,
        protein REAL NOT NULL,
        fat REAL NOT NULL,
        quantity REAL NOT NULL,
        createdAt INTEGER DEFAULT (strftime('%s', 'now') * 1000)
      );
    `);

  //   await db.execute(`
  //     CREATE TABLE IF NOT EXISTS goals (
  //       id INTEGER PRIMARY KEY,
  //       startWeight REAL,
  //       goalWeight REAL,
  //       startDate TEXT,
  //       weeklyGoal REAL
  //     );
  //   `);
}
