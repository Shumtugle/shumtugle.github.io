# shumtugle.github.io

Personal page. Content lives in `page.txt`, nothing else needs touching.

## How to add a project

Open `page.txt`, scroll to the bottom, add:

```
===
TITLE: Name
META: android · kind · v1.2.3
URL: https://…
FIBER: 13
UPDATED: 2026-10-15
---
One or two sentences. A blank line starts a new paragraph.
```

1. `===` on its own line separates blocks.
2. The first block is the About section — same grammar, no `TITLE:`.
3. `---` on its own line separates the header from the text.
4. Everything except `TITLE:` can be left out.
5. `LINK: Label | https://…` in the first block adds a link next to GitHub.

Optional fields:

- `META:` — words joined by `·`. A part that looks like a version (`v2.9.9`, `1.04`) becomes the version badge; the rest is the kind line (`android` is left out, nearly everything is).
- `URL:` — the project page. A GitHub address is labelled *Source*.
- `SOURCE:` — a second link to the code, when `URL:` is a page.
- `LINE:` — one sentence for the row in *Everything*. Without it, the first sentence of the text.
- `DAILY:` — a number: the project goes into *In daily use* as a large card, in that order (1 first). Keep it to the few apps actually in use.
- `FIBER:` — the fibre number, given once and kept. It sets the colour by the fibre code: 1–12 plain, 13–24 the same colours with a black tracer. Without it the number follows the block's position.
- `UPDATED:` — `YYYY-MM-DD` of the last release. Shows how long ago; within two weeks a live dot. *Everything* is sorted by it, freshest first.
- `KIND: tool` or `KIND: toy` — which tab the row sits under. Without it, a `game` or `music` in `META:` makes it a toy.
- `STATUS: retired` — the project leaves *Everything* and waits under *Earlier*.

Every live project has a row in *Everything*, the daily ones too. The large card shows only the first paragraph of the text; the full story belongs on the project's own page.

Block order is the order on the page. Reordering no longer recolours anything: a card that has `FIBER:` keeps its colour wherever it stands.

A minute after the commit the page is updated. If it still looks old, that is the CDN cache, not a failed upload.

## Files

- `index.html` — layout and styles. Rarely changes.
- `line.html` — the small game, on a page of its own.
- `page.txt` — everything you actually edit.
