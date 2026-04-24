<script lang="ts">
  import { onMount } from "svelte";
  import type { IUser } from "../lib/db/types";
  import { useDB } from "../lib/db";
  import type { IonInputCustomEvent, InputInputEventDetail } from "@ionic/core";
  import { push } from "svelte-spa-router";
  import PageLayout from "../components/PageLayout.svelte";
  import PickerModal from "../components/PickerModal.svelte";
  import { SexType } from "../lib/constants";

  let originalUser: IUser | undefined = $state(undefined);
  let user: Partial<IUser> = $state({});

  let canSubmit = $derived(
    JSON.stringify(originalUser) === JSON.stringify(user),
  );

  const loadUser = async () => {
    originalUser = await useDB().getUser();
    user = { ...originalUser };
  };

  onMount(async () => {
    await loadUser();
  });

  function isUserComplete(user: Partial<IUser>): user is IUser {
    return (
      !!user.name &&
      !!user.dateOfBirth &&
      user.weight !== undefined &&
      user.height !== undefined
    );
  }

  const handleSubmit = async (e: Event) => {
    e.preventDefault();

    const formData = new FormData(e.target as HTMLFormElement);
    // console.log(formData.entries());
    // console.log(formData.get("name"));
    // console.log(JSON.stringify(user));

    if (isUserComplete(user)) await useDB().addUser(user);

    await loadUser();
  };

  function handleSexType(e: CustomEvent) {
    user.sex = e.detail.value;
  }
</script>

<PageLayout title="Profile" backTo="/">
  <form onsubmit={handleSubmit}>
    <ion-item class="mb-3">
      <ion-input
        required
        name="name"
        label-placement="stacked"
        label="Name"
        placeholder="Name"
        value={user?.name}
        onionInput={(e: IonInputCustomEvent<InputInputEventDetail>) => {
          if (e.detail.value === undefined) return;
          user.name = e.detail.value ?? "";
        }}
      ></ion-input>
    </ion-item>
    <PickerModal
      title="Sex"
      onSelect={handleSexType}
      value={user?.sex ?? ""}
      options={SexType}
    ></PickerModal>
    <ion-item class="mb-3">
      <ion-input
        required
        name="dateOfBirth"
        label-placement="stacked"
        label="Date of Birth"
        type="date"
        value={user?.dateOfBirth}
        onionInput={(e: IonInputCustomEvent<InputInputEventDetail>) => {
          if (e.detail.value === undefined) return;
          user.dateOfBirth = e.detail.value ?? "";
        }}
      ></ion-input>
    </ion-item>
    <ion-item class="mb-3">
      <ion-input
        required
        name="weight"
        label-placement="stacked"
        label="Weight"
        placeholder="80"
        type="decimal"
        value={user?.weight}
        onionInput={(e: IonInputCustomEvent<InputInputEventDetail>) => {
          if (e.detail.value === undefined) return;
          user.weight = Number(e.detail.value ?? 0);
        }}><ion-label slot="end" aria-label="units">kg</ion-label></ion-input
      >
    </ion-item>
    <ion-item class="mb-3">
      <ion-input
        required
        name="height"
        label-placement="stacked"
        label="Height"
        placeholder="180"
        type="number"
        value={user?.height}
        onionInput={(e: IonInputCustomEvent<InputInputEventDetail>) => {
          if (e.detail.value === undefined) return;
          user.height = Number(e.detail.value ?? 0);
        }}><ion-label slot="end" aria-label="units">cm</ion-label></ion-input
      >
    </ion-item>
    <ion-button type="submit" disabled={canSubmit}>Submit</ion-button>
  </form>

  <ion-list inset="true">
    <ion-list-header class="p-4">
      <ion-label>Goals</ion-label>
    </ion-list-header>
    <!-- onclick={() => push("/goal")} -->

    <ion-item
      href="/goal"
      onclick={(e) => {
        e.preventDefault();
        push("/goal");
      }}
    >
      <!-- <ion-item> -->
      <ion-label>General Goal</ion-label>
    </ion-item>

    <!-- href="/macro-goals" -->
    <ion-item
      href="/macro-goals"
      onclick={(e) => {
        e.preventDefault();
        push("/macro-goals");
      }}
    >
      <ion-label>Calories, Carbs, Protein and Fat Goals</ion-label>
    </ion-item>
  </ion-list>
</PageLayout>
