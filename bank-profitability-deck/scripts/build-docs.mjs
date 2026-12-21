// Builds the speaker script (docs/speaker-script.md + exports/speaker-script.pdf)
// and the Russian summary PDF (exports/summary_ru.pdf).
// Run after `npm run export:png` so the script PDF can show slide thumbnails.
import { load } from '@slidev/parser/fs'
import MarkdownIt from 'markdown-it'
import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { chromium } from 'playwright-chromium'
import katex from 'katex'

const root = resolve(import.meta.dirname, '..')
const data = await load(root, resolve(root, 'slides.md'))
const names = { 1: 'Aida Miramanova', 2: 'Samer Belimov', 3: 'Aldiyar Nurushev' }
const parts = { 1: 'Context, question, literature, data', 2: 'Variables, data patterns, methods', 3: 'Results, meaning, conclusions' }
const words = t => t.split(/\s+/).filter(Boolean).length
const sec = w => Math.round(w / 2.3)
const mmss = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`

const slides = data.slides.map((s, i) => ({
  no: i + 1,
  speaker: s.frontmatter?.speaker,
  title: (s.title || 'Title slide').replace(/<[^>]+>/g, '').trim() || 'Title slide',
  note: (s.note || '').trim(),
}))
slides[0].title = 'Title slide'

const qa = `## If the teacher asks (prepared answers, not part of the talk)

**Are 9 clusters enough?** Few clusters can make standard errors too small. That is why we take p-values from a t-distribution with 8 degrees of freedom, which is conservative. A wild cluster bootstrap would be the next step.

**Why fixed effects and not random effects?** The F-test rejects pooled OLS, F(8, 58) = 16.32. Random effects need bank effects to be unrelated to our variables, which is unlikely: a bank's business model is linked to its size and capital.

**Is SIZE just a time trend? Assets tripled.** We checked. With year effects SIZE becomes 2.38 (p = 0.037); with a linear trend 2.37 (p = 0.035). The caveat: within a bank, size and the year correlate at 0.87.

**Could profit cause capital, not the other way round?** Yes, profitable banks keep their earnings and their equity grows. So we speak of associations, not causes. Lagged variables or dynamic GMM, as in Athanasoglou et al. (2005), would be the next step.

**Why are bad loans not significant?** Most legacy bad loans were provisioned or written off around the 2019 asset quality review, so they no longer hit current profit. Jusan had over 38% bad loans in 2019-20 and still earned 2.3-2.8%. Yespergenova et al. (2023) found the same.

**Why are GDP and the base rate not significant?** They change only from year to year, and we have just eight years, so there is very little information.

**Why ROA and not ROE?** ROE equals ROA times assets over equity, so it depends mechanically on capital, which is one of our explanatory variables.

**How did you compute everything?** In Python with numpy, pandas and scipy; we wrote the formulas ourselves (b = (X'X)^-1 X'y, clustered errors, F-test). The pooled coefficients were checked in Excel with LINEST.
`

let md = `# Speaker script: Determinants of Bank Profitability in Kazakhstan, 2018-2025\n\n`
md += `Total talk: about 10 minutes, 15 slides. Speak calmly, about 140 words per minute. Times below are estimates.\n\n`
for (const k of [1, 2, 3]) {
  const mine = slides.filter(s => s.speaker === k)
  const tot = mine.reduce((a, s) => a + sec(words(s.note)), 0)
  md += `## Speaker ${k}: ${names[k]} (slides ${mine[0].no}-${mine.at(-1).no}, about ${mmss(tot)})\n\n_${parts[k]}_\n\n`
  for (const s of mine) md += `### Slide ${s.no}. ${s.title}  _(~${sec(words(s.note))} s)_\n\n${s.note}\n\n`
}
md += qa
writeFileSync(resolve(root, 'docs/speaker-script.md'), md)

const mdit = new MarkdownIt({ html: false, typographer: false })
const css = `@page { size: A4; margin: 16mm 16mm; }
body { font-family: Inter, 'DejaVu Sans', sans-serif; color: #10261A; font-size: 10.5pt; line-height: 1.5; }
h1 { font-size: 19pt; margin: 0 0 4mm; color: #1F6B3A; } h2 { font-size: 14pt; margin: 8mm 0 2mm; color: #1F6B3A; border-bottom: 1.5pt solid #85BB65; padding-bottom: 1mm; }
h3 { font-size: 11.5pt; margin: 5mm 0 1.5mm; } p { margin: 0 0 2.4mm; }
table { border-collapse: collapse; width: 100%; font-size: 9pt; margin: 2mm 0 4mm; } th { text-align: left; background: #DDEBCF; }
th, td { border-bottom: 0.5pt solid #DCD8C8; padding: 1.6mm 2mm; vertical-align: top; } code { font-family: 'DejaVu Sans Mono', monospace; font-size: 9pt; }
.slide { display: grid; grid-template-columns: 62mm 1fr; gap: 6mm; break-inside: avoid; margin: 4mm 0; }
.slide img { width: 62mm; border: 0.5pt solid #DCD8C8; }`

// speaker script PDF with thumbnails
let html = mdit.render(md.split('## If the teacher asks')[0].replace(/### Slide (\d+)\. .*\n\n[\s\S]*?(?=\n### |\n## |$)/g, m => m))
html = html.replace(/<h3>Slide (\d+)\.([\s\S]*?)<\/h3>([\s\S]*?)(?=<h3>|<h2>|$)/g, (_, n, t, body) => {
  const img = resolve(root, `exports/png/${n}.png`)
  const src = existsSync(img) ? 'data:image/png;base64,' + readFileSync(img).toString('base64') : ''
  return `<div class="slide"><img src="${src}"><div><h3>Slide ${n}.${t}</h3>${body}</div></div>`
})
html += mdit.render('## If the teacher asks' + md.split('## If the teacher asks')[1])

const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {})
const page = await browser.newPage()
async function pdf(body, out) {
  await page.setContent(`<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>${body}</body></html>`, { waitUntil: 'load' })
  await page.pdf({ path: resolve(root, out), format: 'A4', printBackground: true })
  console.log('wrote', out)
}
await pdf(html, 'exports/speaker-script.pdf')
await pdf(mdit.render(readFileSync(resolve(root, 'docs/summary_ru.md'), 'utf8')), 'exports/summary_ru.pdf')
// guide with KaTeX math: $$...$$ (display) and $...$ (inline)
const kdir = resolve(root, 'node_modules/katex/dist')
const kcss = readFileSync(resolve(kdir, 'katex.min.css'), 'utf8').replace(/url\(fonts\/([^)]+?\.woff2)\)/g, (_, f) =>
  `url(data:font/woff2;base64,${readFileSync(resolve(kdir, 'fonts', f)).toString('base64')})`)
function withMath(src) {
  // inline local images (paths relative to docs/) as data URIs
  src = src.replace(/!\[([^\]]*)\]\(([^)]+\.png)\)/g, (m, alt, path) => {
    const f = resolve(root, 'docs', path)
    return existsSync(f) ? `![${alt}](data:image/png;base64,${readFileSync(f).toString('base64')})` : ''
  })
  const store = []
  const put = (tex, display) => { store.push(katex.renderToString(tex.trim(), { displayMode: display, throwOnError: true, strict: false })); return `KXMATH${store.length - 1}KX` }
  src = src.replace(/\$\$([\s\S]+?)\$\$/g, (_, t) => '\n\n' + put(t, true) + '\n\n')
  src = src.replace(/\$([^\$\n]+?)\$/g, (_, t) => put(t, false))
  return mdit.render(src).replace(/<p>KXMATH(\d+)KX<\/p>/g, (_, i) => `<div class="eq">${store[i]}</div>`).replace(/KXMATH(\d+)KX/g, (_, i) => store[i])
}
const mathCss = `<style>${kcss} .eq{margin:3mm 0;overflow-x:auto} .katex{font-size:1.08em} .katex-display{margin:0} img{max-width:100%;display:block;margin:2mm auto 4mm} p:has(> img[alt^="Слайд"]) img{border:0.5pt solid #DCD8C8}</style>`
for (const name of ['guide_part2_samer_ru', 'slides_7-10_ru', 'econ_7-10_ru', 'exam_theory_ru'])
  await pdf(mathCss + withMath(readFileSync(resolve(root, `docs/${name}.md`), 'utf8')), `exports/${name}.pdf`)
// exam prep: answer key starts on a new page
{
  const name = 'exam_prep_ru'
  await pdf(mathCss + `<style>h2:nth-of-type(2),h2:nth-of-type(3){page-break-before:always}</style>` + withMath(readFileSync(resolve(root, `docs/${name}.md`), 'utf8')), `exports/${name}.pdf`)
}
// one-page cheat sheet, compact layout
await pdf(mathCss + `<style>@page{margin:10mm 11mm} body{font-size:8.6pt;line-height:1.32} h1{font-size:14pt;margin:0 0 2mm} h2{font-size:10.5pt;margin:3.2mm 0 1mm;padding-bottom:.6mm} p{margin:0 0 1.6mm} table{font-size:8pt;margin:.8mm 0 1.6mm} th,td{padding:.9mm 1.4mm} th:nth-child(1){width:40%} th:nth-child(2){width:24%} .katex{font-size:1em}</style>` + withMath(readFileSync(resolve(root, 'docs/cheatsheet_7-10_ru.md'), 'utf8')), 'exports/cheatsheet_7-10_ru.pdf')
// exam cheat sheet: two columns, compact
await pdf(mathCss + `<style>@page{margin:8mm 9mm} body{font-size:7.5pt;line-height:1.2;column-count:2;column-gap:6mm} h1{font-size:13pt;margin:0 0 1.5mm;column-span:all} h2{font-size:9pt;margin:1.8mm 0 .7mm;padding-bottom:.5mm;break-after:avoid} p{margin:0 0 1.2mm} ul{margin:0 0 1mm;padding-left:4mm} li{margin:0 0 .2mm} table{font-size:7.6pt;margin:.6mm 0 1.2mm;break-inside:avoid} th,td{padding:.6mm 1.1mm} .katex{font-size:1em} .eq{margin:1mm 0}</style>` + withMath(readFileSync(resolve(root, 'docs/exam_cheatsheet_ru.md'), 'utf8')), 'exports/exam_cheatsheet_ru.pdf')
await browser.close()
