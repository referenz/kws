<script lang="ts">
import Day from "./Day.svelte";

interface Props {
	first: Temporal.PlainDate;
	last: Temporal.PlainDate;
}

const { first, last }: Props = $props();

const weekDays = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"] as const;

const checkbox: Map<number, undefined | Temporal.PlainDate> = new Map(
	weekDays.map((_, i) => [i + 1, undefined]),
);

// svelte-ignore state_referenced_locally
let current = first;
// svelte-ignore state_referenced_locally
while (!current.subtract({ days: 1 }).equals(last)) {
	checkbox.set(current.dayOfWeek, current);
	current = current.add({ days: 1 });
}

const today = Temporal.Now.plainDateISO();
const isCurrentWeek =
	// svelte-ignore state_referenced_locally
	today.weekOfYear === first.weekOfYear && today.year === current.year;
</script>

<tr class={{ isCurrentWeek }}>
  <th>{first.weekOfYear}</th>
  {#each checkbox as [_, date]}
    {#if !date}
      <td class="empty-date"></td>
    {:else}
      <Day {date} {isCurrentWeek} />
    {/if}
  {/each}
</tr>

<style>
  tr.isCurrentWeek {
    background-color: yellow;
  }
</style>
