export type TWeeklyGoal =
  | "lose_0.2"
  | "lose_0.5"
  | "lose_0.8"
  | "lose_1.0"
  | "maintain"
  | "gain_0.2"
  | "gain_0.5";

export type TActive = "sedentary" | "moderate" | "active";
export type TActivityType = "steps" | "exercise";
export type TMealType = "breakfast" | "lunch" | "dinner" | "snack";
export type TSex = "male" | "female";

export interface IUser {
  id?: number;
  name: string;
  dateOfBirth: string;
  weight: number;
  height: number;
  sex: TSex;
}

export interface IGeneralGoal {
  id?: number;
  startWeight: number;
  startDate: string;
  goalWeight: number;
  weeklyGoal: TWeeklyGoal;
  active: TActive;
}

export interface IWeightLog {
  id?: number;
  weight: number;
  date: string;
  createdAt?: number;
}

export interface IActivity {
  id?: number;
  type: TActivityType;
  createdAt: number;
  duration: number;
  activityType: string;
}

export interface IMacros {
  calories: number;
  carbohydrates: number;
  protein: number;
  fat: number;
}

export interface IMacroGoal extends IMacros {
  id?: number;
  createdAt?: number;
}

export interface IFoodLog extends IMacros {
  id?: number;
  createdAt?: number;
  foodName: string;
  mealType: TMealType;
  quantity: number;
}
