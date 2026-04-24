<script lang="ts">
  import type { IonInputCustomEvent, InputInputEventDetail } from "@ionic/core";
  import { format } from "date-fns";

  import { useDB } from "../lib/db";
  import { data } from "../lib/data-manager.svelte";

  let modalElement = $state<HTMLIonModalElement>();
  let weight = $state(0);
  let date = $state(format(new Date(), "yyyy-MM-dd"));

  const cancel = () => {
    if (modalElement) {
      modalElement.dismiss(null, "cancel");

      data.closeWeightModal();
      weight = 0;
      date = "";
    }
  };

  const confirm = async () => {
    if (weight > 0) {
      await useDB().addWeightLog({ weight, date });
    }
    await data.refreshWeight();
    data.closeWeightModal();
    modalElement?.dismiss({ confirmed: true }, "confirm");
  };
</script>

<ion-modal
  bind:this={modalElement}
  trigger="add-weight-modal"
  isOpen={data.isWeightModalOpen}
>
  <ion-header>
    <ion-toolbar>
      <ion-buttons slot="start">
        <ion-button onclick={cancel}>Cancel</ion-button>
      </ion-buttons>
      <ion-title>Add Weight</ion-title>
      <ion-buttons slot="end">
        <ion-button onclick={confirm} strong="true">Confirm</ion-button>
      </ion-buttons>
    </ion-toolbar>
  </ion-header>
  <ion-content class="ion-padding">
    <ion-item class="mb-3">
      <ion-input
        label="Weight"
        label-placement="stacked"
        type="decimal"
        placeholder="85"
        value={weight}
        onionInput={(e: IonInputCustomEvent<InputInputEventDetail>) => {
          weight = Number(e.detail.value);
        }}><ion-label slot="end" aria-label="units">kg</ion-label></ion-input
      >
    </ion-item>
    <ion-item class="mb-3">
      <ion-input
        required
        name="date"
        label-placement="stacked"
        label="Date"
        type="date"
        value={date}
        onionInput={(e: IonInputCustomEvent<InputInputEventDetail>) => {
          if (e.detail.value === undefined) return;
          date = e.detail.value ?? "";
        }}
      ></ion-input>
    </ion-item>
  </ion-content>
</ion-modal>
