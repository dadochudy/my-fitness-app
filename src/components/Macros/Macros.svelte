<script lang="ts">
  import { onMount } from "svelte";
  import type { TActive } from "../../lib/db/types";
  import RadialProgress from "../RadialProgress.svelte";
  import PageLayout from "../PageLayout.svelte";
  import { useDB } from "../../lib/db";
  import { data } from "../../lib/data-manager.svelte";

  let goalProteinGrams = $state(900);
  let goalFatGrams = $state(1700);
  let goalCarbsGrams = $state(1700);
  // i will get this from FoodLog
  let eatenProtein = $state(100);
  let eatenFat = $state(20);
  let eatenCarbs = $state(30);

  let proteinProgress = $derived(
    Math.min(100, (eatenProtein / goalProteinGrams) * 100),
  );

  let fatProgress = $derived(Math.min(100, (eatenFat / goalFatGrams) * 100));

  let carbsProgress = $derived(
    Math.min(100, (eatenCarbs / goalCarbsGrams) * 100),
  );

  onMount(async () => {
    let macroGoal = await useDB().getMacrosGoal();
    goalProteinGrams = macroGoal?.protein ?? 100;
    goalFatGrams = macroGoal?.fat ?? 20;
    goalCarbsGrams = macroGoal?.carbohydrates ?? 30;
    const eatenMacros = data.getMacros();
    eatenProtein = eatenMacros.protein;
    eatenCarbs = eatenMacros.carbohydrates;
    eatenFat = eatenMacros.fat;
  });
</script>

<ion-card class="h-64">
  <ion-card-header class="p-4">
    <ion-card-title>Macros</ion-card-title>
    <ion-card-subtitle>Protein, Carbs & Fat</ion-card-subtitle>
  </ion-card-header>
  <ion-card-content>
    <div class="flex justify-around items-center">
      <div class="flex flex-col justify-between items-center w-32">
        <ion-label>Protein</ion-label>
        <RadialProgress value={proteinProgress} size={90} color="#5C80BC">
          <div class="absolute flex flex-col justify-center">
            <span class="font-bold text-xl text-center"
              >{Math.round(proteinProgress)}%</span
            >
          </div>
        </RadialProgress>
      </div>
      <div class="flex flex-col justify-center items-center w-32">
        <ion-label>Carbs</ion-label>
        <RadialProgress value={carbsProgress} size={90} color="#F0544F">
          <div class="absolute flex flex-col justify-center">
            <span class="font-bold text-xl text-center"
              >{Math.round(carbsProgress)}%</span
            >
          </div>
        </RadialProgress>
      </div>
      <div class="flex flex-col justify-center items-center w-32">
        <ion-label>Fat</ion-label>
        <RadialProgress value={fatProgress} size={90} color="#E8C547">
          <div class="absolute flex flex-col justify-center">
            <span class="font-bold text-xl text-center"
              >{Math.round(fatProgress)}%</span
            >
          </div>
        </RadialProgress>
      </div>
    </div>
  </ion-card-content>
</ion-card>
