// import { $state } from "svelte";
import { useDB } from "./db";
import {
  type IFoodLog,
  type IGeneralGoal,
  type IWeightLog,
  type TMealType,
} from "./db/types";

class DataManager {
  // --- Reactive State ---
  weightLogs = $state<IWeightLog[] | undefined>(undefined);
  //   exerciseLogs = $state([]);
  foodLogs = $state<IFoodLog[] | undefined>(undefined);
  generalGoal = $state<IGeneralGoal | undefined>(undefined);
  diary = $state<Record<TMealType, IFoodLog[]>>();

  // --- Modal ---
  isWeightModalOpen = $state(false);
  // --- Loading States ---
  isSyncing = $state(false);

  private initialized = false;

  async init() {
    if (this.initialized) return;
    this.initialized = true;
    await this.refreshAll();
  }
  openWeightModal() {
    this.isWeightModalOpen = true;
  }
  closeWeightModal() {
    this.isWeightModalOpen = false;
  }

  // --- Methods ---
  async refreshAll() {
    this.isSyncing = true;
    const db = useDB();

    // Run everything in parallel for speed
    const [w, /*e, */ f, g] = await Promise.all([
      db.getLast90DaysWeightLog(),
      //   db.getExerciseLogs(),
      db.getTodayFoodLog(),
      db.getGeneralGoal(),
    ]);

    this.weightLogs = w;
    // this.exerciseLogs = e;
    this.foodLogs = f;
    this.generalGoal = g;
    this.isSyncing = false;
  }

  // Individual refreshes for specific actions (optional)
  async refreshWeight() {
    this.weightLogs = await useDB().getLast90DaysWeightLog();
  }

  async refreshFoodLog() {
    this.foodLogs = await useDB().getTodayFoodLog();
  }

  getDiary(): Record<TMealType, IFoodLog[]> | object {
    if (this.foodLogs?.length === 0 || this.foodLogs === undefined) return {};

    const obj: Record<TMealType, IFoodLog[]> = {
      breakfast: [],
      lunch: [],
      dinner: [],
      snack: [],
    };

    for (const key of this.foodLogs) {
      obj[key.mealType] = [...obj[key.mealType], key];
    }
    return obj;
  }

  getCalories() {
    if (this.foodLogs?.length === 0 || this.foodLogs === undefined) return 0;

    let calories = this.foodLogs.reduce((acc, log) => {
      acc += log.calories;
      return acc;
    }, 0);
    return calories;
  }

  getMacros() {
    const defaultMacros = { protein: 0, carbohydrates: 0, fat: 0 };
    if (this.foodLogs?.length === 0 || this.foodLogs === undefined)
      return defaultMacros;

    let macros = this.foodLogs.reduce((acc, log) => {
      acc.protein += log.protein;
      acc.carbohydrates += log.carbohydrates;
      acc.fat += log.fat;
      return acc;
    }, defaultMacros);
    return macros;
  }
}

// Create the single instance
export const data = new DataManager();
