import { getDB } from "./connection";

export const sqliteDB = {
  async addWeightLog(log) {
    const db = getDB();
    await db.run(`INSERT INTO weight_logs (date, weight) VALUES (?, ?)`, [
      log.date,
      log.weight,
    ]);
  },

  //   async getWeightLogs() {
  //     const res = await db.query(
  //       `SELECT id, date, weight FROM weight_logs ORDER BY date`,
  //     );
  //     return res.values ?? [];
  //   },

  //   async saveGoal(goal) {
  //     await db.run(
  //       `INSERT OR REPLACE INTO goals
  //        (id, startWeight, goalWeight, startDate, weeklyGoal)
  //        VALUES (1, ?, ?, ?, ?)`,
  //       [goal.startWeight, goal.goalWeight, goal.startDate, goal.weeklyGoal],
  //     );
  //   },

  //   async getGoal() {
  //     const res = await db.query(`SELECT * FROM goals WHERE id = 1`);
  //     return res.values?.[0];
  //   },
};
