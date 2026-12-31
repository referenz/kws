import "./app.css";
import { mount } from "svelte";
import App from "./App.svelte";

const target = document.getElementById("app");
if (!target) {
	throw new Error("Element #app nicht gefunden");
}

const app =
	typeof Temporal === "undefined" ? undefined : mount(App, { target });

if (!app) {
	const notice = document.createElement("p");
	notice.className = "browser-notice";
	notice.textContent =
		"Dieser Browser unterstützt die für den Kalender benötigte Temporal-API nicht. Bitte aktualisieren Sie Ihren Browser oder verwenden Sie einen aktuellen Browser.";
	target.append(notice);
}

export default app;
