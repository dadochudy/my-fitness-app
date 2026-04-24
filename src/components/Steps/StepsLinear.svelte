<script lang="ts">
  import LinearProgress from "../LinearProgress.svelte";
  let GOAL = 10000;
  let current = 5000;

  let progressSteps = $derived((current / GOAL) * 100);
</script>

<ion-card>
  <ion-card-header class="p-4">
    <ion-card-title> Steps </ion-card-title>
  </ion-card-header>
  <ion-card-content>
    <div class="flex justify-baseline items-center mb-2">
      <ion-icon name="footsteps" class="size-8 text-brand"></ion-icon>
      <span class="text-xl">{current}</span>
    </div>
    <ion-label class="mb-2 block">Goal: {GOAL} steps</ion-label>
    <LinearProgress value={progressSteps}></LinearProgress>
  </ion-card-content>
</ion-card>
