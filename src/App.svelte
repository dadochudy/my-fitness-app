<script lang="ts">
  import Dashboard from "./routes/Dashboard.svelte";
  import Diary from "./routes/Diary.svelte";
  import Progress from "./routes/Progress.svelte";
  // import NotFound from './routes/NotFound.svelte'
  import Router, { push, router } from "svelte-spa-router";
  import NavButton from "./components/NavButton.svelte";
  import QuickAddModal from "./components/QuickAddModal.svelte";
  import Cardio from "./routes/Cardio.svelte";
  import { useDB } from "./lib/db";
  import { onMount } from "svelte";
  import type { IUser } from "./lib/db/types";
  import Profile from "./routes/Profile.svelte";
  import Goal from "./routes/Goal.svelte";
  import MacroGoals from "./routes/MacroGoals.svelte";
  import More from "./routes/More.svelte";
  import WeightModal from "./components/WeightModal.svelte";
  import { data } from "./lib/data-manager.svelte";
  import LogFood from "./routes/LogFood.svelte";

  export const routes = {
    "/": Dashboard,
    "/profile": Profile,
    "/diary": Diary,
    "/progress": Progress,
    "/more": More,
    "/cardio": Cardio,
    "/goal": Goal,
    "/macro-goals": MacroGoals,
    "/log-food": LogFood,
  };

  let user: IUser | undefined = undefined;

  onMount(async () => {
    data.init();
    user = await useDB().getUser();
    if (!user) {
      push("/profile");
    }
  });
</script>

<!-- <ion-header>
  <ion-toolbar class="px-4">
    <ion-buttons slot="start">
      <ion-avatar onclick={() => push("/profile")} class="size-9">
        <img
          alt="Silhouette of a person's head"
          src="https://ionicframework.com/docs/img/demos/avatar.svg"
        />
      </ion-avatar>
    </ion-buttons>

    <ion-title>My Fitness App</ion-title>
  </ion-toolbar>
</ion-header> -->

<!-- <main class="ion-padding overflow-y-scroll"> -->
<!-- <ion-content fullscreen="true" class="ion-padding">
  <Router {routes} />
  </ion-content> -->
<!-- </main> -->
<Router {routes} />
<WeightModal></WeightModal>
<QuickAddModal></QuickAddModal>

<ion-footer class="absolute w-full h-auto bottom-0" style="position:absolute">
  <ion-toolbar>
    <ion-tabs>
      <ion-tab-bar slot="bottom">
        <ion-tab-button tab="home" selected={router.location === "/"}>
          <NavButton path="/" label="Home" icon="home-outline"></NavButton>
        </ion-tab-button>
        <ion-tab-button tab="diary" selected={router.location === "/diary"}>
          <NavButton path="/diary" label="Diary" icon="book-outline"
          ></NavButton>
        </ion-tab-button>
        <ion-tab-button tab="fabPlaceholder">
          <!-- <NavButton path="/" label="" icon=""></NavButton> -->
          <ion-fab
            // slot="fixed"
            // vertical="bottom"
            // horizontal="middle"
            edge="true"
          >
            <ion-fab-button id="open-modal" expand="block">
              <ion-icon name="add"></ion-icon>
            </ion-fab-button>
          </ion-fab>
        </ion-tab-button>

        <ion-tab-button
          tab="progress"
          selected={router.location === "/progress"}
        >
          <NavButton path="/progress" label="Progress" icon="bar-chart-outline"
          ></NavButton>
        </ion-tab-button>
        <ion-tab-button tab="more" selected={router.location === "/more"}>
          <NavButton
            path="/more"
            label="More"
            icon="ellipsis-horizontal-outline"
          ></NavButton>
        </ion-tab-button>
      </ion-tab-bar>
    </ion-tabs>
    <!-- <nav class="flex items-center justify-center w-auto h-14">
      <NavButton path="/" label="Home" icon="home-outline"></NavButton>
      <NavButton path="/diary" label="Diary" icon="book-outline"></NavButton>
      <NavButton path="/" label="" icon=""></NavButton>

      <ion-fab slot="fixed" vertical="bottom" horizontal="middle" edge="true">
        <ion-fab-button id="open-modal" expand="block">
          <ion-icon name="add"></ion-icon>
        </ion-fab-button>
      </ion-fab>

      <NavButton path="/progress" label="Progress" icon="bar-chart-outline"
      ></NavButton>
      <NavButton path="/more" label="More" icon="ellipsis-horizontal-outline"
      ></NavButton>
    </nav> -->
  </ion-toolbar>
</ion-footer>
