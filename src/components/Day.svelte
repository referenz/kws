<script lang="ts">

interface Props {
	date: Temporal.PlainDate;
}

const { date }: Props = $props();

const currentDay = $derived(date.equals(Temporal.Now.plainDateISO()));
const weekend = $derived(date.dayOfWeek >= 6);
</script>

<td class={{ currentDay, weekend }} aria-current={currentDay ? "date" : undefined}>
  {date.toLocaleString("de-DE", { day: "numeric" })}
</td>

<style>
  td.weekend {
    color: var(--muted);
  }

  td.currentDay {
    background-color: var(--accent);
    color: var(--on-accent);
    font-weight: bold;
    border-radius: 6px;
  }
</style>
