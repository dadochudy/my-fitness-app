<!-- src/components/PageLayout.svelte -->
<script lang="ts">
  import { push } from "svelte-spa-router";

  const {
    title = "MyFitnessApp",
    showAvatar = true,
    backTo = null,
    children,
  } = $props();
</script>

<ion-header>
  <ion-toolbar class="px-4">
    {#if backTo}
      <ion-buttons slot="start">
        <ion-back-button
          default-href={backTo}
          onclick={(e) => {
            e.preventDefault();
            push(backTo);
          }}
        ></ion-back-button>
      </ion-buttons>
    {:else if showAvatar}
      <ion-buttons slot="start">
        <ion-avatar onclick={() => push("/profile")} class="size-9">
          <img
            alt="avatar"
            src="https://ionicframework.com/docs/img/demos/avatar.svg"
          />
        </ion-avatar>
      </ion-buttons>
    {/if}

    <ion-title class="mx-auto">{title}</ion-title>
  </ion-toolbar>
</ion-header>

<ion-content fullscreen="true" class="ion-padding">
  {@render children?.()}
</ion-content>
