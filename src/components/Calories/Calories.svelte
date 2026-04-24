<script lang="ts">
  import { onMount } from "svelte";
  import InfoFlags from "../InfoFlags.svelte";
  import RadialProgress from "../RadialProgress.svelte";
  import { useDB } from "../../lib/db";
  import type { IMacroGoal } from "../../lib/db/types";
  import { data } from "../../lib/data-manager.svelte";

  let goal: IMacroGoal | number = $state(2200);
  let exercise = $state(0);
  let food = $state(100);

  let exercisePercentage = $derived((exercise / goal) * 100);
  let foodPercentage = $derived((food / (goal + exercise)) * 100);
  let remaining = $derived(goal + exercise - food);

  onMount(async () => {
    let macroGoal = await useDB().getMacrosGoal();
    goal = macroGoal?.calories || 2200;
    food = data.getCalories();
  });
</script>

<ion-card class="h-64">
  <ion-card-header class="p-4">
    <ion-card-title>Calories</ion-card-title>

    <ion-card-subtitle>Remaining = Goal - Food + Exercise</ion-card-subtitle>
  </ion-card-header>
  <ion-card-content>
    <div class="flex justify-around items-center">
      <div class="rings relative">
        <RadialProgress class="relative" value={foodPercentage}>
          <div class="absolute flex flex-col justify-center">
            <span class="font-bold text-xl text-center">{remaining}</span>
            <ion-label class="text-center">Remaining</ion-label>
          </div>
        </RadialProgress>
        <RadialProgress
          class="absolute top-0 left-0 flex select-none text-slate-500 items-center justify-center"
          value={exercisePercentage}
          color={"#FFFF00"}
          transparent
        >
          <!-- <div class="radial-progress transparent-bg size-30"
                style={`--value: ${exercisePercentage}; --progress-color: #FFFF00; --thickness: 0.3rem;`}>
            </div> -->
        </RadialProgress>
      </div>
      <div class="flex flex-col">
        <InfoFlags label="Base Goal" icon="flag-outline" value={goal}
        ></InfoFlags>
        <InfoFlags label="Food" icon="pizza" value={food}></InfoFlags>
        <InfoFlags label="Exercise" icon="flame" value={exercise}></InfoFlags>
      </div>
    </div>
  </ion-card-content>
</ion-card>

<style>
</style>
