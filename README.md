# shumtugle.github.io

Personal page. Everything it says lives in `page.txt`; nothing else needs touching.

The page asks one question and answers it with a list of wishes. A tap on a wish opens the thing that grants it.

## How to add a project

Put a block into `page.txt` where it should stand. Order in the file is order on the page.

```
===
TITLE: Name
ASK: What a person would say, in one short sentence.
FOR: day
META: android · v1.2.3
URL: https://…
UPDATED: 2026-10-15
BAND: #16275c #f5e6bd
SHOT: name.webp 540 1261
---
Two or three sentences: what it does.
```

- `===` on its own line separates blocks, `---` separates the header from the text. The first block is the head and the foot of the page.
- `ASK:` is the line in large type. Without it the title stands there.
- `SUB:` in the first block is the line under the question.
- `STAGE:` in the first block is a folder with a small game and the words on its button. The game plays by itself as the head of the page.
- `FOR:` is one of the groups named in the first block.
- `META:` only the part that looks like a version is shown.
- `URL:` is the project page, `SOURCE:` the code, `PLAY:` a version that runs in the browser.
- `LIVE: yes` when something runs on the project page: the button says so.
- `BAND:` is two colours, ground and text. Take them from the project's own look and keep the text easy to read.
- `SHOT:` is a picture in `shots/`, then its width and height. Up to 1000 px wide, WebP.

A minute after the commit the page is updated.

## Files

- `page.txt` is what you edit.
- `render.js` turns it into the page.
- `index.html` holds the styles, the behaviour and a copy of the list for readers without scripts. `node bake.js` refreshes that copy.
- `shots/` pictures, `fonts/` the typeface with its licence.
- `welcome/` is the game at the head of the page. `welcome/#show` is the same game playing by itself.
- `line.html` is an older small game.
