import type {
  IFoodLog,
  IGeneralGoal,
  IMacroGoal,
  IUser,
  IWeightLog,
} from "./types";

export interface DB {
  addUser(user: IUser): Promise<number | void>;
  getUser(): Promise<IUser | undefined>;
  addGeneralGoal(goal: IGeneralGoal): Promise<number | void>;
  getGeneralGoal(): Promise<IGeneralGoal | undefined>;
  addMacrosGoal(macros: IMacroGoal): Promise<number | void>;
  getMacrosGoal(): Promise<IMacroGoal | undefined>;
  addWeightLog(weightLog: IWeightLog): Promise<number | void>;
  getLatestWeightLog(): Promise<IWeightLog | undefined>;
  getLast90DaysWeightLog(): Promise<IWeightLog[] | undefined>;
  addFoodLog(foodLog: IFoodLog): Promise<number | void>;
  getTodayFoodLog(): Promise<IFoodLog[] | undefined>;
}
