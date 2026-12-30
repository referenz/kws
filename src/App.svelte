<script lang="ts">
import { onMount } from "svelte";
import Month from "./components/Month.svelte";

const now = Temporal.Now.plainDateISO();

const min = -12;
const max = 12;

const dates: Temporal.PlainDate[] = [];
for (let i = min; i <= max; i++) {
	const currDate = now.add({ months: i });
	dates.push(currDate);
}

const todayLong = now.toLocaleString("de-DE", {
	weekday: "long",
	day: "numeric",
	month: "long",
	year: "numeric",
});

function scrollToToday(behavior: ScrollBehavior) {
	const today = document.querySelector(".currentDay");
	today?.scrollIntoView({ block: "center", behavior });
}

function handleTodayClick() {
	const reduceMotion = window.matchMedia(
		"(prefers-reduced-motion: reduce)",
	).matches;
	scrollToToday(reduceMotion ? "instant" : "smooth");
}

onMount(() => {
	scrollToToday("instant");
});
</script>

<header>
  <div>
    <h1>KW {now.weekOfYear}</h1>
    <p>{todayLong}</p>
  </div>
  <button type="button" onclick={handleTodayClick}>Heute</button>
</header>

<main>
  {#each dates as date}
    <Month year={date.year} month={date.month} />
  {/each}
</main>

<footer><a href="https://github.com/referenz/kws">Quellcode auf GitHub</a></footer>

<style>
  header {
    position: sticky;
    top: 0;
    z-index: 1;

    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;

    padding: 0.75rem max(1rem, calc((100% - 80rem) / 2));
    background-color: var(--bg);
    border-bottom: 1px solid var(--border);
  }

  h1 {
    margin: 0;
    font-size: 2.25rem;
    color: var(--accent);
  }

  p {
    margin: 0.25rem 0 0;
    color: var(--muted);
  }

  button {
    background-color: var(--accent);
    color: var(--on-accent);
    font: inherit;
    padding: 0.5em 1em;

    border: none;
    border-radius: 15px;
    cursor: pointer;
    transition: background-color 0.2s;
  }

  button:hover,
  button:active {
    background-color: var(--accent-hover);
  }

  main {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 22rem), 1fr));
    gap: 1.5rem;

    max-width: 82rem;
    margin: 0 auto;
    padding: 1.5rem 1rem;
  }

  footer {
    padding: 1rem 1rem 2rem;
    text-align: center;
    font-size: 0.875rem;
  }
</style>
