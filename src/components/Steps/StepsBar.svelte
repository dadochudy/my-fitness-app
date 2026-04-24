<script lang="ts">
  import { BarChart } from "layerchart";

  let renderContext: "svg" | "canvas" = "svg";
  const dateSeriesData = [
    {
      date: new Date("2026-04-07T22:00:00.000Z"),
      value: 8900,
      baseline: 100,
    },
    {
      date: new Date("2026-04-08T22:00:00.000Z"),
      value: 2800,
      baseline: 85,
    },
    {
      date: new Date("2026-04-09T22:00:00.000Z"),
      value: 4500,
      baseline: 65,
    },
    {
      date: new Date("2026-04-10T22:00:00.000Z"),
      value: 2700,
      baseline: 21,
    },
    {
      date: new Date("2026-04-11T22:00:00.000Z"),
      value: 5800,
      baseline: 67,
    },
    {
      date: new Date("2026-04-12T22:00:00.000Z"),
      value: 4700,
      baseline: 67,
    },
    {
      date: new Date("2026-04-13T22:00:00.000Z"),
      value: 890,
      baseline: 37,
    },
    {
      date: new Date("2026-04-14T22:00:00.000Z"),
      value: 3700,
      baseline: 67,
    },
    {
      date: new Date("2026-04-15T22:00:00.000Z"),
      value: 4000,
      baseline: 22,
    },
    {
      date: new Date("2026-04-16T22:00:00.000Z"),
      value: 4100,
      baseline: 64,
    },
  ];
</script>

<ion-card>
  <ion-card-header class="p-4">
    <ion-card-title>Steps</ion-card-title>
    <ion-card-subtitle>Last 30 days</ion-card-subtitle>
  </ion-card-header>
  <ion-card-content>
    <div class="h-75 p-4 border rounded">
      <BarChart data={dateSeriesData} x="date" y="value" />
    </div>
  </ion-card-content>
</ion-card>
