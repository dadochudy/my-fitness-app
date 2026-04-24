import type { TActive, TMealType, TSex, TWeeklyGoal } from "./db/types";

export const GoalPicker: Record<TWeeklyGoal, string> = {
  "lose_0.2": "Lose 0.2%",
  "lose_0.5": "Lose 0.5%",
  "lose_0.8": "Lose 0.8%",
  "lose_1.0": "Lose 1%",
  maintain: "Maintain",
  "gain_0.2": "Gain 0.2%",
  "gain_0.5": "Gain 0.5%",
};

export const ActiveType: Record<TActive, string> = {
  sedentary: "Sedentary",
  moderate: "Moderate activity",
  active: "Active",
};
export const SexType: Record<TSex, string> = {
  male: "Male",
  female: "Female",
};

export const MealType: Record<TMealType, string> = {
  breakfast: "Breakfast",
  lunch: "Lunch",
  dinner: "Dinner",
  snack: "Snack",
};
