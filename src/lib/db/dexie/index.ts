import { Dexie, type EntityTable } from "dexie";

import type {
  IActivity,
  IFoodLog,
  IGeneralGoal,
  IMacroGoal,
  IUser,
  IWeightLog,
} from "../types";

const dexieDB = new Dexie("MyFitnessApp") as Dexie & {
  user: EntityTable<
    IUser,
    "id" // primary key "id" (for the typings only)
  >;
  generalGoal: EntityTable<IGeneralGoal, "id">;
  weightLog: EntityTable<IWeightLog, "id">;
  activities: EntityTable<IActivity, "id">;
  macroGoal: EntityTable<IMacroGoal, "id">;
  foodLog: EntityTable<IFoodLog, "id">;
};

// Schema declaration:
dexieDB.version(1).stores({
  user: "++id, name, weight", // primary key "id" (for the runtime!)
  generalGoal: "++id, startWeight, startDate, goalWeight, active",
  weightLog: "++id, weight, date",
  activities: "++id, type, createdAt,[type+createdAt]",
  macroGoal: "++id, createdAt, calories, carbohydrates, protein, fat",
  foodLog: "++id, createdAt",
});

export { dexieDB };
