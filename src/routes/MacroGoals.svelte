<script lang="ts">
  import { onMount } from "svelte";
  import PageLayout from "../components/PageLayout.svelte";
  import type { IMacroGoal } from "../lib/db/types";
  import { useDB } from "../lib/db";
  import type { IonInputCustomEvent, InputInputEventDetail } from "@ionic/core";

  let originalMacroGoal: IMacroGoal | {} = $state({});
  let macroGoal: IMacroGoal | {} = $state({});

  let canSubmit = $derived(
    JSON.stringify(originalMacroGoal) === JSON.stringify(macroGoal),
  );
  const loadGoal = async () => {
    originalMacroGoal = await useDB().getMacrosGoal();
    macroGoal = { ...originalMacroGoal };
  };

  onMount(async () => {
    await loadGoal();
  });

  const handleSubmit = async () => {
    await useDB().addMacrosGoal(macroGoal);
    await loadGoal();
  };
</script>

<PageLayout title="General Goal" backTo="/profile">
  <form onsubmit={handleSubmit}>
    <ion-item class="mb-3">
      <ion-input
        required
        name="calories"
        label-placement="stacked"
        label="Calories"
        placeholder="Calories"
        value={macroGoal?.calories}
        onionInput={(e: IonInputCustomEvent<InputInputEventDetail>) => {
          if (e.detail.value === undefined) return;
          macroGoal.calories = e.detail.value ?? "";
        }}><ion-label slot="end" aria-label="units">kcal</ion-label></ion-input
      >
    </ion-item>
    <ion-item class="mb-3">
      <ion-input
        required
        name="protein"
        label-placement="stacked"
        label="Proteins"
        placeholder="protein"
        value={macroGoal?.protein}
        onionInput={(e: IonInputCustomEvent<InputInputEventDetail>) => {
          if (e.detail.value === undefined) return;
          macroGoal.protein = e.detail.value ?? "";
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
        value={macroGoal?.carbohydrates}
        onionInput={(e: IonInputCustomEvent<InputInputEventDetail>) => {
          if (e.detail.value === undefined) return;
          macroGoal.carbohydrates = e.detail.value ?? "";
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
        value={macroGoal?.fat}
        onionInput={(e: IonInputCustomEvent<InputInputEventDetail>) => {
          if (e.detail.value === undefined) return;
          macroGoal.fat = e.detail.value ?? "";
        }}><ion-label slot="end" aria-label="units">g</ion-label></ion-input
      >
    </ion-item>
    <ion-button type="submit" disabled={canSubmit}>Submit</ion-button>
  </form>
</PageLayout>
