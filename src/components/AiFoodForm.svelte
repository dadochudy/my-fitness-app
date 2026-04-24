<script lang="ts">
  import type { IonInputCustomEvent, InputInputEventDetail } from "@ionic/core";
  import { parseFoodPrompt } from "../lib/ai-service";
  import type { TMealType } from "../lib/db/types";
  import ManualFoodForm from "./ManualFoodForm.svelte"; // Reuse the layout!

  let { mealType }: { mealType: TMealType } = $props();
  let prompt = $state("");
  let isLoading = $state(false);

  // This state will be used to show the "Edit/Confirm" form after AI finishes
  let aiResult = $state<any>(null);

  async function handleAnalyze() {
    isLoading = true;
    try {
      aiResult = await parseFoodPrompt(prompt);
    } finally {
      isLoading = false;
    }
  }
</script>

<div>
  <ion-item>
    <ion-label position="stacked">Describe your meal</ion-label>
    <ion-textarea
      value={prompt}
      onionInput={(e: IonInputCustomEvent<InputInputEventDetail>) => {
        if (e.detail.value === undefined) return;
        prompt = e.detail.value ?? "";
      }}
      placeholder="I had two slices of avocado toast and a coffee with splash of milk"
      rows={4}
    ></ion-textarea>
    {#if aiResult?.error}
      {aiResult.error.code} - {aiResult.error.message}
    {/if}
  </ion-item>

  <ion-button
    expand="block"
    fill="outline"
    onclick={handleAnalyze}
    disabled={isLoading}
  >
    {#if isLoading}
      <ion-spinner name="crescent"></ion-spinner>
    {:else}
      Analyze with AI ✨
    {/if}
  </ion-button>

  {#if aiResult && !aiResult?.error}
    <div class="mt-8 pt-4 border-t">
      <p class="text-sm font-bold px-4">Verify AI Results:</p>
      <ManualFoodForm {mealType} initialData={aiResult} />
    </div>
  {/if}
</div>
