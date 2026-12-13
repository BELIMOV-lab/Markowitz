# Determinants of Bank Profitability in Kazakhstan, 2018-2025: defence deck

Slidev deck for the 10-minute oral defence: 15 slides. Speakers: Aida Miramanova (1-5), Samer Belimov (6-10), Aldiyar Nurushev (11-15).

## Run

```bash
npm i
npx slidev            # dev server at http://localhost:3030, press P for presenter mode with notes
```

## Export

```bash
npx slidev export --output exports/deck.pdf                 # PDF
npx slidev export --format pptx --output exports/deck.pptx  # PPTX, slides as images, notes included
npm run export:png && npm run export:docs                   # speaker script PDF + Russian summary PDF
npm run export:all                                          # all of the above
```

Export uses `playwright-chromium`. If it has no browser, run `npx playwright install chromium`, or point to an
existing Chrome with `--executable-path /path/to/chrome` (and `CHROME_PATH=/path/to/chrome` for the handout script).

## Bank logos

Logos live in `assets/logos/<slug>.png` (kaspi, halyk, bcc, otbasy, forte, jusan, eurasian, bereke, rbk) and are
picked up automatically; without a file the bank gets a coloured letter badge. To replace a logo with a sharper
version, drop a new file with the same name.

## Documents

- `docs/speaker-script.md` (and `exports/speaker-script.pdf`): what each speaker says, with timing and prepared answers.
- `docs/summary_ru.md` (and `exports/summary_ru.pdf`): short summary of the project with the theory, in Russian.

## Layout of the project

| Path | What it is |
|---|---|
| `slides.md` | All slides and speaker notes (`<!-- ... -->` at the end of each slide) |
| `layouts/default.vue` | Page frame: speaker label, slide number, progress line, dark variant |
| `utils/` | Palette, speaker names, bank brand colours and logo lookup |
| `styles/` | Theme: palette, Inter / JetBrains Mono (bundled via @fontsource), tables, motion |
| `components/` | Hand-built SVG charts (d3-scale / d3-shape for scales and paths only) |
| `data/residuals.json` | Fitted values and residuals of the pooled OLS, computed from the dataset |
| `analysis/` | Dataset and the original Python script that produces every number in the deck |
| `exports/` | `deck.pdf`, `deck.pptx`, `speaker-notes-handout.pdf` |

## Where the numbers come from

All values come from `analysis/bank_profitability_analysis.py` (results.txt). The year-effects check on slide 13 was
re-estimated from the same dataset with the same clustered standard errors.
