<script lang="ts">
  import { onMount } from "svelte";
  import Calories from "../components/Calories/Calories.svelte";
  import Macros from "../components/Macros/Macros.svelte";
  import Swiper from "swiper";
  import Weight from "../components/Weight/Weight.svelte";
  import { Pagination } from "swiper/modules";
  import "swiper/css";
  import "swiper/css/pagination";
  import StepsLinear from "../components/Steps/StepsLinear.svelte";
  import ExerciseInfo from "../components/Exercise/ExerciseInfo.svelte";
  import StepsBar from "../components/Steps/StepsBar.svelte";
  import PageLayout from "../components/PageLayout.svelte";

  onMount(async () => {
    const swiper = new Swiper(".swiper", {
      modules: [Pagination],
      spaceBetween: 16,
      pagination: {
        el: ".swiper-pagination",
      },
      width: 368,
    });
  });
  // 1. Create a reactive state for the window width
  let width = $state(0);

  // 2. Derive a boolean to simplify your template logic
  let isMobile = $derived(width < 768);
</script>

<svelte:window bind:innerWidth={width} />
<PageLayout>
  {#if isMobile}
    <div class="swiper mb-3">
      <div class="swiper-wrapper">
        <div class="swiper-slide">
          <Calories></Calories>
        </div>
        <div class="swiper-slide">
          <Macros></Macros>
        </div>
      </div>
      <div class="swiper-pagination"></div>
    </div>
  {:else}
    <div class="grid grid-cols-[auto_auto] gap-[1em] mb-3">
      <Calories></Calories>
      <Macros></Macros>
    </div>
  {/if}
  <!-- <div class="flex justify-between items-center mb-3"> -->
  <div class="grid grid-cols-[auto_auto] gap-[1em] mb-3">
    <StepsLinear></StepsLinear>
    <ExerciseInfo></ExerciseInfo>
  </div>
  {#if isMobile}
    <div class="swiper mb-3">
      <div class="swiper-wrapper">
        <div class="swiper-slide">
          <Weight></Weight>
        </div>
        <div class="swiper-slide">
          <StepsBar></StepsBar>
        </div>
      </div>
      <div class="swiper-pagination"></div>
    </div>
  {:else}
    <div class="grid grid-cols-[auto_auto] gap-[1em] mb-3">
      <Weight></Weight>
      <StepsBar></StepsBar>
    </div>
  {/if}
</PageLayout>

<style>
</style>
