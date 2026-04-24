<script lang="ts">
  import { push } from "svelte-spa-router";
</script>

<ion-list inset="true">
  <ion-list-header class="p-4">
    <ion-label>Goals</ion-label>
  </ion-list-header>
  <!-- onclick={() => push("/goal")} -->

  <ion-item
    href="/profile"
    onclick={(e) => {
      e.preventDefault();
      push("/profile");
    }}
  >
    <!-- <ion-item> -->
    <ion-label>Profile</ion-label>
  </ion-item>
</ion-list>
