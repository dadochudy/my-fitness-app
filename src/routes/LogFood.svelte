<script lang="ts">
  import AiFoodForm from "../components/AiFoodForm.svelte";
  import ManualFoodForm from "../components/ManualFoodForm.svelte";
  import { MealType } from "../lib/constants";
  import type { TMealType } from "../lib/db/types";

  let mealType: TMealType = $state("breakfast");
</script>

<ion-header>
  <ion-toolbar class="px-4">
    <ion-buttons slot="start">
      <ion-back-button
        default-href={"/"}
        onclick={(e) => {
          e.preventDefault();
          history.back();
        }}
      ></ion-back-button>
    </ion-buttons>
    <ion-title>
      <ion-select
        class="w-44 mx-auto"
        aria-label="Fruit"
        interface="popover"
        placeholder="Select Meal"
        onionChange={(e: CustomEvent) => {
          mealType = e.detail.value;
        }}
      >
        {#each Object.entries(MealType) as [key, label]}
          <ion-select-option value={key}>{label}</ion-select-option>
        {/each}
      </ion-select>
    </ion-title>
  </ion-toolbar>
</ion-header>

<!-- <ion-content fullscreen="true" class="ion-padding"> -->
<ion-segment>
  <ion-segment-button value="manual-fill" content-id="manual-fill">
    <ion-label>Manual <ion-icon name="restaurant-outline"></ion-icon></ion-label
    >
  </ion-segment-button>
  <ion-segment-button value="fill-with-ai" content-id="fill-with-ai">
    <ion-label
      >AI <ion-icon name="chatbubble-ellipses-outline"></ion-icon></ion-label
    >
  </ion-segment-button>
</ion-segment>
<ion-segment-view>
  <ion-segment-content id="manual-fill"
    ><ManualFoodForm {mealType} /></ion-segment-content
  >
  <ion-segment-content id="fill-with-ai"
    ><AiFoodForm {mealType} /></ion-segment-content
  >
</ion-segment-view>
<!-- </ion-content> -->
