<script lang="ts">
import Week from "./Week.svelte";

interface Props {
	year: number;
	month: number;
}

const { year, month }: Props = $props();

const weekDays = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"];

function getFirstOfMonth(): Temporal.PlainDate {
	return new Temporal.PlainDate(year, month, 1);
}

function getLastOfMonth(): Temporal.PlainDate {
	return new Temporal.PlainDate(year, month, 1)
		.add({ months: 1 })
		.subtract({ days: 1 });
}

function getMonthName(): string {
	const date = getFirstOfMonth();
	return date.toLocaleString("de-DE", { month: "long" });
}

function getNextSunday(dateString: Temporal.PlainDate) {
	const date = Temporal.PlainDate.from(dateString);
	const dayOfWeek = date.dayOfWeek;
	const daysUntilNextSunday = (7 - dayOfWeek) % 7;
	const nextSunday = date.add({ days: daysUntilNextSunday });
	return nextSunday;
}

function getPreviousMonday(dateString: Temporal.PlainDate): Temporal.PlainDate {
	const date = Temporal.PlainDate.from(dateString);
	const dayOfWeek = date.dayOfWeek;
	const daysUntilPreviousMonday = (dayOfWeek - 1 + 7) % 7; // Der Montag ist Wochentag 1
	const previousMonday = date.subtract({ days: daysUntilPreviousMonday });
	return previousMonday;
}

const weeks = $derived.by(() => {
	const firstOfMonth = getFirstOfMonth();
	const lastOfMonth = getLastOfMonth();
	const result: [Temporal.PlainDate, Temporal.PlainDate][] = [
		[firstOfMonth, getNextSunday(firstOfMonth)],
	];

	let current = firstOfMonth;
	do {
		current = current.add({ weeks: 1 });
		result.push([getPreviousMonday(current), getNextSunday(current)]);
	} while (
		Temporal.PlainDate.compare(
			getNextSunday(current).add({ weeks: 1 }),
			lastOfMonth,
		) < 0
	);

	result.push([getPreviousMonday(lastOfMonth), lastOfMonth]);
	return result;
});
</script>

<section>
  <table>
    <caption>{getMonthName()} {year}</caption>
    <thead>
      <tr>
        <th scope="col">KW</th>
        {#each weekDays as weekDay, i}
          <th scope="col" class={{ weekend: i >= 5 }}>{weekDay}</th>
        {/each}
      </tr>
    </thead>
    <tbody>
      {#each weeks as [first, last]}
        <Week {first} {last} />
      {/each}
    </tbody>
  </table>
</section>

<style>
  section {
    padding: 1rem;
    border: 1px solid var(--border);
    border-radius: 12px;
  }

  table {
    width: 100%;
    table-layout: fixed;
  }

  th.weekend {
    color: var(--muted);
  }
</style>
