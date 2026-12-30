<script lang="ts">

interface Props {
	date: Temporal.PlainDate;
}

const { date }: Props = $props();

const currentDay = $derived(date.equals(Temporal.Now.plainDateISO()));
</script>

<td class={{ currentDay }}>
  {date.toLocaleString("de-DE", { day: "numeric" })}
</td>

<style>
  td {
    text-align: right;
  }
  td.currentDay {
    background-color: var(--accent);
    color: var(--on-accent);
    font-weight: bold;
  }
</style>
