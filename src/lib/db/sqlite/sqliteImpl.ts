import { get90DaysAgo } from "../../utils";
import type { DB } from "../interface";
import { getDB } from "./connection";

export const sqliteImpl: DB = {
  async addUser(user) {
    const db = getDB();

    await db.run(
      `INSERT OR REPLACE INTO user 
       (id, name, dateOfBirth, weight, height, sex)
       VALUES (1, ?, ?, ?, ?, ?)`,
      [user.name, user.dateOfBirth, user.weight, user.height, user.sex],
    );
  },

  async getUser() {
    const db = getDB();

    const res = await db.query(`SELECT * FROM user WHERE id = 1`);

    return res.values?.[0];
  },
  async addGeneralGoal(goal) {
    const db = getDB();

    await db.run(
      `INSERT OR REPLACE INTO generalGoal 
       (id, startWeight, startDate, goalWeight, active, weeklyGoal)
       VALUES (1, ?, ?, ?, ?, ?)`,
      [
        goal.startWeight,
        goal.startDate,
        goal.goalWeight,
        goal.active,
        goal.weeklyGoal,
      ],
    );
  },

  async getGeneralGoal() {
    const db = getDB();

    const res = await db.query(`SELECT * FROM generalGoal WHERE id = 1`);

    return res.values?.[0];
  },
  async addMacrosGoal(goal) {
    const db = getDB();

    const timestamp = goal.createdAt ?? Date.now();

    await db.run(
      `INSERT OR REPLACE INTO macroGoal 
     (id, calories, carbohydrates, protein, fat, createdAt)
     VALUES (?, ?, ?, ?, ?, ?)`,
      [
        1, // Static ID since you are replacing the single goal
        goal.calories,
        goal.carbohydrates,
        goal.protein,
        goal.fat,
        timestamp,
      ],
    );
  },

  async getMacrosGoal() {
    const db = getDB();

    const res = await db.query(`SELECT * FROM macroGoal WHERE id = 1`);

    return res.values?.[0];
  },
  async addWeightLog(weightLog) {
    const db = getDB();

    const timestamp = weightLog.createdAt ?? Date.now();

    await db.run(
      `INSERT OR REPLACE INTO weightLogs
     ( weight, date, createdAt)
     VALUES ( ?, ?, ?)`,
      [weightLog.weight, weightLog.date, timestamp],
    );
  },

  async getLatestWeightLog() {
    const db = getDB();

    // Sort by createdAt (highest first) and take only the top 1
    const res = await db.query(
      `SELECT * FROM weightLogs
     ORDER BY createdAt DESC 
     LIMIT 1`,
    );

    // capacitor-community/sqlite returns results in the 'values' array
    return res.values && res.values.length > 0 ? res.values[0] : null;
  },

  async getLast90DaysWeightLog() {
    const db = getDB();
    const threshold = get90DaysAgo(); // e.g., "2026-01-21"

    const res = await db.query(
      `SELECT * FROM weightLog 
     WHERE date >= ? 
     ORDER BY date ASC`,
      [threshold],
    );

    return res.values ?? [];
  },
  async addFoodLog(foodLog) {
    const db = getDB();

    const timestamp = foodLog.createdAt ?? Date.now();

    await db.run(
      `INSERT OR REPLACE INTO foodLog
     ( foodName, mealType, quantity,calories, carbohydrates,protein , fat)
     VALUES ( ?, ?, ?,? ,?,?,?)`,
      [
        foodLog.foodName,
        foodLog.mealType,
        foodLog.quantity,
        foodLog.calories,
        foodLog.carbohydrates,
        foodLog.protein,
        foodLog.fat,
        timestamp,
      ],
    );
  },
  async getTodayFoodLog() {
    const db = getDB();
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);
    const timestamp = startOfDay.getTime();

    const res = await db.query(
      `SELECT * FROM foodLog WHERE createdAt >= ? ORDER BY createdAt DESC`,
      [timestamp],
    );

    return res.values ?? [];
  },
};
