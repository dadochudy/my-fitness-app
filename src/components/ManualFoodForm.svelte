<script lang="ts">
  import type { IonInputCustomEvent, InputInputEventDetail } from "@ionic/core";
  import { data } from "../lib/data-manager.svelte";
  import { useDB } from "../lib/db";
  import type { TMealType } from "../lib/db/types";
  import { push } from "svelte-spa-router";

  interface IFoodInitialData {
    foodName?: string;
    calories?: number;
    carbohydrates?: number;
    protein?: number;
    fat?: number;
    quantity?: number;
  }

  let {
    mealType,
    initialData = {},
  }: { mealType: TMealType; initialData?: IFoodInitialData } = $props();

  let foodName = $state("");
  let quantity = $state<number | null>(null);
  let calories = $state<number | null>(null);
  let carbs = $state<number | null>(null);
  let protein = $state<number | null>(null);
  let fat = $state<number | null>(null);

  $effect(() => {
    if (initialData && Object.keys(initialData).length > 0) {
      foodName = initialData.foodName ?? "";
      calories = initialData.calories ?? null;
      carbs = initialData.carbohydrates ?? null;
      protein = initialData.protein ?? null;
      fat = initialData.fat ?? null;
      quantity = initialData.quantity ?? 1;
    }
  });

  async function save() {
    console.log(
      foodName,
      mealType,
      calories ?? 0,
      carbs ?? 0,
      protein ?? 0,
      fat ?? 0,
    );
    await useDB().addFoodLog({
      foodName,
      mealType,
      quantity: quantity ?? 0,
      calories: calories ?? 0,
      carbohydrates: carbs ?? 0,
      protein: protein ?? 0,
      fat: fat ?? 0,
    });
    data.refreshFoodLog();
  }
</script>

<!-- <div class="mt-4"> -->
<form>
  <ion-list>
    <ion-item>
      <ion-label position="stacked">Food Name</ion-label>
      <ion-input
        value={foodName}
        placeholder="e.g. Scrambled Eggs"
        onionInput={(e: IonInputCustomEvent<InputInputEventDetail>) => {
          if (e.detail.value === undefined) return;
          foodName = e.detail.value ?? "";
        }}
      ></ion-input>
    </ion-item>
    <ion-item>
      <ion-label position="stacked">Calories</ion-label>
      <ion-input
        type="number"
        value={calories}
        onionInput={(e: IonInputCustomEvent<InputInputEventDetail>) => {
          if (e.detail.value === undefined) return;
          calories = Number(e.detail.value) ?? 0;
        }}
      ></ion-input>
    </ion-item>
    <ion-item>
      <ion-label position="stacked">Quantity</ion-label>
      <ion-input
        type="decimal"
        value={quantity}
        onionInput={(e: IonInputCustomEvent<InputInputEventDetail>) => {
          if (e.detail.value === undefined) return;
          quantity = Number(e.detail.value) ?? 0;
        }}><ion-label slot="end" aria-label="units">g</ion-label></ion-input
      >
    </ion-item>
    <ion-item class="mb-3">
      <ion-input
        required
        name="protein"
        label-placement="stacked"
        label="Proteins"
        placeholder="protein"
        value={protein}
        onionInput={(e: IonInputCustomEvent<InputInputEventDetail>) => {
          if (e.detail.value === undefined) return;
          protein = Number(e.detail.value ?? 0);
        }}><ion-label slot="end" aria-label="units">g</ion-label></ion-input
      >
    </ion-item>
    <ion-item class="mb-3">
      <ion-input
        required
        name="carbohydrates"
        label-placement="stacked"
        label="Carbohydrates"
        placeholder="Carbohydrates"
        value={carbs}
        onionInput={(e: IonInputCustomEvent<InputInputEventDetail>) => {
          if (e.detail.value === undefined) return;
          carbs = Number(e.detail.value ?? 0);
        }}><ion-label slot="end" aria-label="units">g</ion-label></ion-input
      >
    </ion-item>
    <ion-item class="mb-3">
      <ion-input
        required
        name="fat"
        label-placement="stacked"
        label="Fats"
        placeholder="Fat"
        value={fat}
        onionInput={(e: IonInputCustomEvent<InputInputEventDetail>) => {
          if (e.detail.value === undefined) return;
          fat = Number(e.detail.value ?? 0);
        }}><ion-label slot="end" aria-label="units">g</ion-label></ion-input
      >
    </ion-item>
  </ion-list>

  <ion-button
    expand="block"
    class="mt-6"
    onclick={save}
    disabled={!foodName || !calories || !mealType}
  >
    Log {mealType}
  </ion-button>
</form>
<!-- </div> -->
