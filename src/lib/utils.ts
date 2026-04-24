import type { IMacros, TActive, TWeeklyGoal } from "./db/types";

export function calculatePreciseMacros(
  weight: number,
  height: number,
  dob: string, // "YYYY-MM-DD"
  activity: TActive,
  goal: TWeeklyGoal,
  gender: "male" | "female" = "male",
): IMacros {
  // 1. Calculate Age
  const birthDate = new Date(dob);
  const today = new Date();
  let age = today.getFullYear() - birthDate.getFullYear();
  const m = today.getMonth() - birthDate.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }

  // 2. Calculate BMR (Mifflin-St Jeor)
  const genderOffset = gender === "male" ? 5 : -161;
  const bmr = 10 * weight + 6.25 * height - 5 * age + genderOffset;

  // 3. Apply Activity Multiplier (TDEE)
  const multipliers = {
    sedentary: 1.2, // Little/no exercise
    moderate: 1.55, // 3-5 days/week exercise
    active: 1.725, // 6-7 days/week hard exercise
  };
  const tdee = bmr * multipliers[activity];

  // 4. Goal Adjustment
  // We use your WeeklyGoal logic to add/subtract from TDEE
  const goalMap: Record<TWeeklyGoal, number> = {
    "lose_0.2": -250,
    "lose_0.5": -500,
    "lose_0.8": -800,
    "lose_1.0": -1000,
    maintain: 0,
    "gain_0.2": 250,
    "gain_0.5": 500,
  };

  const calories = tdee + goalMap[goal];

  // 5. Macro Split (30% P / 40% C / 30% F)
  return {
    calories: Math.round(calories),
    protein: Math.round((calories * 0.3) / 4),
    carbohydrates: Math.round((calories * 0.4) / 4),
    fat: Math.round((calories * 0.3) / 9),
  };
}

export const get90DaysAgo = () => {
  const d = new Date();
  d.setDate(d.getDate() - 90);
  return d.toISOString().split("T")[0]; // Returns "YYYY-MM-DD"
};
