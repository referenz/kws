#!/usr/bin/env bash
set -euo pipefail

BUILDDIR="dist/"
HTMLDIR="/data/www/referenz.io/KWs/"

if [[ -d "$BUILDDIR" && -d "$HTMLDIR" ]]; then
    rsync -av --delete "$BUILDDIR" "$HTMLDIR"
    echo "Deployment erfolgreich abgeschlossen."
else
    echo "Fehler: Quell- oder Zielverzeichnis existiert nicht." >&2
    echo "  Quelle: $BUILDDIR" >&2
    echo "  Ziel:   $HTMLDIR" >&2
    exit 1
fi