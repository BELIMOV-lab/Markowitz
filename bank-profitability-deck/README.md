# Determinants of Bank Profitability in Kazakhstan, 2018-2025: defence deck

Slidev deck for the 10-minute oral defence (15 content slides, a Q&A slide and 6 backup slides).

## Run

```bash
npm i
npx slidev            # dev server at http://localhost:3030, press P for presenter mode with notes
```

## Export

```bash
npx slidev export --output exports/deck.pdf                 # PDF
npx slidev export --format pptx --output exports/deck.pptx  # PPTX, slides as images, notes included
npm run export:png && npm run export:handout                # speaker-notes handout PDF
npm run export:all                                          # all of the above
```

Export uses `playwright-chromium`. If it has no browser, run `npx playwright install chromium`, or point to an
existing Chrome with `--executable-path /path/to/chrome` (and `CHROME_PATH=/path/to/chrome` for the handout script).

## Before the defence

- Replace `{{SPEAKER_1}}`, `{{SPEAKER_2}}`, `{{SPEAKER_3}}` in `utils/speakers.ts` (slides, footers) and in
  `scripts/build-handout.mjs` (handout), then re-export.
- Replace `[University], [defence date]` on slide 1 in `slides.md`.

## Layout of the project

| Path | What it is |
|---|---|
| `slides.md` | All slides and speaker notes (`<!-- ... -->` at the end of each slide) |
| `layouts/default.vue` | Page frame: speaker label, slide number, progress line, dark variant |
| `styles/` | Theme: palette, Inter / JetBrains Mono (bundled via @fontsource), tables, motion |
| `components/` | Hand-built SVG charts (d3-scale / d3-shape for scales and paths only) |
| `data/residuals.json` | Fitted values and residuals of the pooled OLS, computed from the dataset |
| `analysis/` | Dataset and the original Python script that produces every number in the deck |
| `exports/` | `deck.pdf`, `deck.pptx`, `speaker-notes-handout.pdf` |

## Where the numbers come from

All values are hard-coded from `analysis/bank_profitability_analysis.py` output (results.txt). The two-way fixed
effects and trend models on slide 14 and backup B4 were re-estimated from the same dataset with the same clustered
standard errors and match the figures given in the brief.

Notes: about 1,380 spoken words over slides 1-15, roughly 9.5 minutes at a calm pace. Lines that begin with
"If asked" in the notes of slides 10-14 are prepared answers for Q&A and are not part of the talk.
