<script lang="ts">
  import { push } from "svelte-spa-router";
  import { data } from "../lib/data-manager.svelte";
</script>

<ion-modal trigger="open-modal" initial-breakpoint="0.25">
  <ion-content>
    <div class="flex justify-around mb-3">
      <ion-button fill="clear" onclick={() => push("/log-food")}
        >Log Food <ion-icon name="add"></ion-icon></ion-button
      >

      <ion-button>
        <ion-icon name="barcode-outline"></ion-icon>
        <ion-label>Barcode Scan</ion-label>
      </ion-button>
    </div>

    <ion-list>
      <ion-item>
        <ion-button>water</ion-button>
      </ion-item>
      <ion-item>
        <ion-button
          id="add-weight-modal"
          fill="clear"
          onclick={data.openWeightModal}>Log Weight</ion-button
        >
      </ion-item>
    </ion-list>
  </ion-content>
</ion-modal>
