<script lang="ts">
  import { push } from "svelte-spa-router";

  let burnCal = 400;
  let time = "01:05";
</script>

<ion-card>
  <ion-card-header class="p-4 relative">
    <ion-card-title>Exercise</ion-card-title>
    <ion-button
      id="open-action-sheet"
      class="absolute right-0 top-0 text-2xl"
      fill="clear">+</ion-button
    >
  </ion-card-header>
  <ion-card-content>
    <div class="flex justify-baseline items-center mb-2">
      <ion-icon name="flame" class="size-8 text-brand"></ion-icon>
      <span class="text-xl">{burnCal} cal</span>
    </div>
    <div class="flex justify-baseline items-center mb-2">
      <ion-icon name="time-outline" class="size-8 text-brand"></ion-icon>
      <span class="text-xl">{time} hr</span>
    </div>
  </ion-card-content>
</ion-card>

<ion-action-sheet
  trigger="open-action-sheet"
  header="Add Exercise"
  buttons={[
    {
      text: "Cardio",
      handler: () => push("/cardio"),
    },
    {
      text: "Strength",
      handler: () => push("/strength"),
    },
    {
      text: "Workout Routines",
      handler: () => push("/workout"),
    },
    {
      text: "Cancel",
      role: "cancel",
      data: {
        action: "cancel",
      },
    },
  ]}
></ion-action-sheet>
