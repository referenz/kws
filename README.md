# Kalenderwochen-Anzeige (KWs)

Kleine Web-App, die auf einen Blick zeigt, welche Kalenderwoche gerade ist: ein fortlaufender Monatskalender mit Kalenderwochen nach ISO 8601, jeweils zwölf Monate zurück und voraus.

- Der heutige Tag und die aktuelle Woche sind hervorgehoben
- Springt beim Öffnen und per Button zum heutigen Datum
- Helles und dunkles Farbschema je nach Systemeinstellung
- Läuft vollständig im Browser, ohne Backend

Gebaut mit [Svelte 5](https://svelte.dev), TypeScript und [Vite](https://vite.dev).

**Browser:** Die Kalenderansicht setzt native Unterstützung für die [Temporal-API](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Temporal) voraus. Browser ohne diese Unterstützung zeigen einen Hinweis an.

## Entwicklung

Voraussetzung sind Node.js und [pnpm](https://pnpm.io).

```sh
pnpm install
pnpm dev                 # Entwicklungsserver
pnpm check               # Typprüfung
pnpm biome check         # Linting und Formatierung
pnpm build               # Produktions-Build nach dist/
pnpm preview             # Build lokal ansehen
```

## Deployment

`./deploy.sh` kopiert `dist/` per `rsync --delete` in das Webverzeichnis und muss auf dem Webserver selbst laufen, nach `pnpm build`. Das Zielverzeichnis steht als `HTMLDIR` im Skript.

Die App wird unter dem Pfad `/KWs/` ausgeliefert. Für einen anderen Pfad `base` in `vite.config.ts` anpassen.
