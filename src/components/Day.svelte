<script lang="ts">

interface Props {
	date: Temporal.PlainDate;
	isCurrentWeek: boolean;
}

const { date, isCurrentWeek }: Props = $props();

const currentDay =
	// svelte-ignore state_referenced_locally
	isCurrentWeek && (date.day === Temporal.Now.plainDateISO().day);
</script>

<td class={{ currentDay }}>
  {date.toLocaleString("de-DE", { day: "numeric" })}
</td>

<style>
  td {
    text-align: right;
  }
  td.currentDay {
    color: red;
  }
</style>
