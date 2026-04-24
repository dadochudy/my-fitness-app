<script lang="ts">
  interface Props {
    title: string;
    value: string;
    options: Record<string, string>;
    onSelect: (e: CustomEvent) => void;
  }

  let { title, value, options, onSelect }: Props = $props();
  let modalOpen = $state(false);
</script>

<ion-item button onclick={() => (modalOpen = true)} class="mb-3">
  <ion-label>{title}</ion-label>
  <ion-note slot="end">{options[value] ?? "Select"}</ion-note>
</ion-item>

<ion-modal
  is-open={modalOpen}
  onDidDismiss={() => (modalOpen = false)}
  initial-breakpoint="0.35"
>
  <ion-header>
    <ion-toolbar>
      <ion-title>{title}</ion-title>
      <ion-buttons slot="end">
        <ion-button onclick={() => (modalOpen = false)}>Done</ion-button>
      </ion-buttons>
    </ion-toolbar>
  </ion-header>

  <ion-content>
    <ion-picker>
      <ion-picker-column {value} onionChange={(ev) => onSelect(ev)}>
        <ion-picker-column-option value="" disabled={true}
          >--</ion-picker-column-option
        >
        {#each Object.entries(options) as [key, label]}
          <ion-picker-column-option value={key}
            >{label}</ion-picker-column-option
          >
        {/each}
      </ion-picker-column>
    </ion-picker>
  </ion-content>
</ion-modal>
