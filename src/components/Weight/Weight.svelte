<script lang="ts">
  import { Axis, Chart, Spline, Svg } from "layerchart";
  import { scaleTime } from "d3-scale";
  import { timeFormat } from "d3-time-format";
  import { subDays } from "date-fns";
  import { data } from "../../lib/data-manager.svelte";
  //   import { timeDay } from "d3-time";

  const today = new Date();

  let dateSeriesData = $derived.by(() => {
    let raw = [];

    if (data.generalGoal?.startDate && data.generalGoal?.startWeight) {
      raw.push({
        weight: data.generalGoal.startWeight,
        date: data.generalGoal.startDate,
      });
    }
    if (data.weightLogs) raw = [...raw, ...data.weightLogs];

    return raw
      .filter((d) => d.date && d.weight)
      .map((d) => ({
        date: new Date(d.date),
        value: Number(d.weight),
      }))
      .toSorted((a, b) => a.date.getTime() - b.date.getTime());
  });
</script>

<ion-card>
  <ion-card-header class="p-4">
    <ion-card-title>Weight</ion-card-title>
    <ion-card-subtitle>Last 90 days</ion-card-subtitle>
    <ion-button
      id="add-weight-modal"
      class="absolute right-0 top-0 text-2xl"
      fill="clear">+</ion-button
    >
  </ion-card-header>
  <ion-card-content>
    <div class="h-75 p-4 border rounded">
      <Chart
        data={dateSeriesData}
        x="date"
        xScale={scaleTime([subDays(today, 89), today])}
        y="value"
        yDomain={[
          (data.generalGoal?.startWeight ?? 70) - 20,
          (data.generalGoal?.startWeight ?? 70) + 20,
        ]}
        yNice
        padding={{ left: 16, bottom: 24 }}
      >
        <Svg>
          <Axis
            placement="left"
            grid
            rule
            // classes={{
            //   rule: "stroke-danger",
            //   tick: "stroke-danger/50",
            //   tickLabel: "fill-danger font-semibold text-white",
            // }}
          />
          <Axis
            placement="bottom"
            // ticks={{ interval: timeDay.every(15) }}
            // format={(d) => formatDate(d, PeriodType.Day, { variant: "short" })}
            format={timeFormat("%-m/%-d")}
            rule
            // rule={{ class: "stroke-white" }}
            // classes={{
            //   rule: "stroke-danger",
            //   tick: "stroke-danger/50",
            //   tickLabel: "fill-danger font-semibold text-white",
            // }}
            classes={{
              tickLabel: "text-base",
            }}
          />
          <Spline class="stroke-3 stroke-white" />
        </Svg>
      </Chart>
    </div>
  </ion-card-content>
</ion-card>
