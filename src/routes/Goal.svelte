<script lang="ts">
  import { push } from "svelte-spa-router";
  import PageLayout from "../components/PageLayout.svelte";
  import type { IonInputCustomEvent, InputInputEventDetail } from "@ionic/core";
  import { onMount } from "svelte";
  import type {
    IGeneralGoal,
    IMacroGoal,
    IUser,
    IWeightLog,
    TWeeklyGoal,
  } from "../lib/db/types";
  import { ActiveType, GoalPicker } from "../lib/constants";
  import { useDB } from "../lib/db";
  import PickerModal from "../components/PickerModal.svelte";
  import { calculatePreciseMacros } from "../lib/utils";

  let originalGoal: IGeneralGoal | undefined = $state(undefined);
  let goal: Partial<IGeneralGoal> = $state({});
  let user: IUser | undefined = $state(undefined);
  let alertIsOpen = $state(true);

  let canSubmit = $derived(
    JSON.stringify(originalGoal) === JSON.stringify(goal),
  );

  const loadGoal = async () => {
    originalGoal = await useDB().getGeneralGoal();
    goal = { ...originalGoal };
  };

  onMount(async () => {
    await loadGoal();
    user = await useDB().getUser();
    // weightLog = await useDB().getLatestWeightLog();
    if (!goal.startWeight) {
      goal.startDate = new Date().toISOString().substring(0, 10);
      goal.startWeight = user?.weight;
    }
  });

  function handleWeeklyGoal(e: CustomEvent) {
    goal.weeklyGoal = e.detail.value;
  }
  function handleActiveType(e: CustomEvent) {
    goal.active = e.detail.value;
  }
  const handleSubmit = async (e: Event) => {
    e.preventDefault();

    if (goal) await useDB().addGeneralGoal(goal);
    const macros: IMacroGoal = calculatePreciseMacros(
      user?.weight,
      user?.height,
      user?.dateOfBirth,
      goal.active,
      goal.weeklyGoal,
      user?.sex,
    );
    console.log("macros");
    console.log(macros);
    await useDB().addMacrosGoal(macros);
    await loadGoal();
  };
</script>

<PageLayout title="General Goal" backTo="/profile">
  {#if user?.weight}
    <form onsubmit={handleSubmit}>
      <PickerModal
        title="Goal"
        onSelect={handleWeeklyGoal}
        options={GoalPicker}
        value={goal?.weeklyGoal ?? ""}
      ></PickerModal>

      <PickerModal
        title="Active"
        onSelect={handleActiveType}
        options={ActiveType}
        value={goal?.active ?? ""}
      ></PickerModal>

      <ion-item class="mb-3">
        <ion-input
          required
          name="startWeight"
          label-placement="stacked"
          label="Start Weight"
          placeholder="start weight"
          value={goal?.startWeight}
          onionInput={(e: IonInputCustomEvent<InputInputEventDetail>) => {
            if (e.detail.value === undefined) return;
            goal.startWeight = Number(e.detail.value) ?? 0;
          }}><ion-label slot="end" aria-label="units">kg</ion-label></ion-input
        >
      </ion-item>

      <ion-item class="mb-3">
        <ion-input
          required
          name="startDate"
          label-placement="stacked"
          label="Start Date"
          type="date"
          value={goal?.startDate}
          onionInput={(e: IonInputCustomEvent<InputInputEventDetail>) => {
            if (e.detail.value === undefined) return;
            goal.startDate = e.detail.value ?? "";
          }}
        ></ion-input>
      </ion-item>
      <ion-item class="mb-3">
        <ion-input
          required
          name="goalWeight"
          label-placement="stacked"
          label="Goal Weight"
          placeholder="goal weight"
          value={goal.goalWeight}
          onionInput={(e: IonInputCustomEvent<InputInputEventDetail>) => {
            if (e.detail.value === undefined) return;
            goal.goalWeight = Number(e.detail.value) ?? 0;
          }}><ion-label slot="end" aria-label="units">kg</ion-label></ion-input
        >
      </ion-item>
      <ion-button type="submit" disabled={canSubmit}>Submit</ion-button>
    </form>
  {:else}
    <ion-alert
      isOpen={alertIsOpen}
      trigger="fill-user-alert"
      header="Fill in User Data"
      message="Please first fill in user data"
      onionAlertDidDismiss={() => {
        push("/profile");
        alertIsOpen = false;
      }}
      buttons={["Fill"]}
    ></ion-alert>
  {/if}
</PageLayout>
