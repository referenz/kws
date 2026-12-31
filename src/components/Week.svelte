<script lang="ts">
import Day from "./Day.svelte";

interface Props {
	first: Temporal.PlainDate;
	last: Temporal.PlainDate;
}

const { first, last }: Props = $props();

// Ein Eintrag je Wochentag (Mo–So); undefined, wenn der Tag nicht zum Monat gehört
const days = $derived.by(() => {
	const result: (Temporal.PlainDate | undefined)[] = Array(7).fill(undefined);
	let current = first;
	while (Temporal.PlainDate.compare(current, last) <= 0) {
		result[current.dayOfWeek - 1] = current;
		current = current.add({ days: 1 });
	}
	return result;
});

const today = Temporal.Now.plainDateISO();
// yearOfWeek ist das ISO-Wochenjahr und stimmt daher auch am Jahreswechsel
const isCurrentWeek = $derived(
	today.weekOfYear === first.weekOfYear &&
		today.yearOfWeek === first.yearOfWeek,
);
</script>

<tr class={{ isCurrentWeek }}>
  <th scope="row">{first.weekOfYear}</th>
  {#each days as date}
    {#if !date}
      <td class="empty-date"></td>
    {:else}
      <Day {date} />
    {/if}
  {/each}
</tr>

<style>
  /* Blasse Wochenendtage wären auf dem grünen Hintergrund schlecht lesbar */
  tr.isCurrentWeek {
    --muted: var(--text);
  }

  tr.isCurrentWeek,
  tr.isCurrentWeek th {
    background-color: var(--accent-soft);
  }

  tr.isCurrentWeek th {
    color: var(--accent);
  }
</style>
