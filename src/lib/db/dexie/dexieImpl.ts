import type { DB } from "../interface";
import { dexieDB } from ".";
import { get90DaysAgo } from "../../utils";

export const dexieImpl: DB = {
  async addUser(user) {
    return dexieDB.user.put({ ...user, id: 1 });
  },

  async getUser() {
    return dexieDB.user.get(1);
  },
  async addGeneralGoal(goal) {
    return dexieDB.generalGoal.put({ ...goal, id: 1 });
  },

  async getGeneralGoal() {
    return dexieDB.generalGoal.get(1);
  },
  async addMacrosGoal(macrosGoal) {
    return dexieDB.macroGoal.put({ ...macrosGoal, id: 1 });
  },

  async getMacrosGoal() {
    return dexieDB.macroGoal.get(1);
  },
  async addWeightLog(weightLog) {
    const timestamp = weightLog.createdAt ?? Date.now();
    return dexieDB.weightLog.put({ ...weightLog, createdAt: timestamp });
  },

  async getLatestWeightLog() {
    const latest = await dexieDB.weightLog
      .orderBy("date")
      .reverse()
      .limit(1)
      .toArray();
    return latest[0];
  },

  async getLast90DaysWeightLog() {
    const threshold = get90DaysAgo();

    return await dexieDB.weightLog
      .where("date")
      .aboveOrEqual(threshold)
      .sortBy("date");
  },
  async addFoodLog(foodLog) {
    const timestamp = foodLog.createdAt ?? Date.now();
    return dexieDB.foodLog.put({ ...foodLog, createdAt: timestamp });
  },

  async getTodayFoodLog() {
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);
    const timestamp = startOfDay.getTime();

    return await dexieDB.foodLog
      .where("createdAt")
      .aboveOrEqual(timestamp)
      .sortBy("createdAt");
  },
};
