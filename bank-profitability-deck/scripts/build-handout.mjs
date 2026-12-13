// Builds exports/speaker-notes-handout.pdf: one slide thumbnail + speaker + notes per block.
// Run after `npm run export:png` (needs exports/png/*.png).
import { load } from '@slidev/parser/fs'
import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { chromium } from 'playwright-chromium'

const root = resolve(import.meta.dirname, '..')
const data = await load(root, resolve(root, 'slides.md'))
const speakers = { 1: '{{SPEAKER_1}}', 2: '{{SPEAKER_2}}', 3: '{{SPEAKER_3}}' }
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

const blocks = data.slides.map((s, i) => {
  const fm = s.frontmatter || {}
  const who = fm.backup ? `Backup ${fm.backup}` : fm.speaker ? `Speaker ${fm.speaker}, ${speakers[fm.speaker]}` : ''
  const title = (s.title || (i === 15 ? 'Q&A' : '')).replace(/<[^>]+>/g, '')
  const note = (s.note || '').trim()
  const [spoken, ...asked] = note.split(/\n(?=If asked)/)
  const paras = t => t.split(/\n\s*\n/).map(p => `<p>${esc(p.trim())}</p>`).join('')
  const words = spoken.split(/\s+/).filter(Boolean).length
  const img = resolve(root, `exports/png/${i + 1}.png`)
  const src = existsSync(img) ? 'data:image/png;base64,' + readFileSync(img).toString('base64') : ''
  return `<section>
    <div class="meta"><span>${i + 1}</span><span>${esc(who)}</span><span class="w">${words} words, about ${Math.round(words / 2.4)} s</span></div>
    <div class="row"><img src="${src}"><div class="notes"><h2>${esc(title)}</h2>${paras(spoken)}${asked.length ? `<div class="qa">${paras(asked.join('\n'))}</div>` : ''}</div></div>
  </section>`
}).join('\n')

const html = `<!doctype html><html><head><meta charset="utf-8"><style>
@page { size: A4 landscape; margin: 14mm 14mm; }
body { font-family: Inter, 'DejaVu Sans', sans-serif; color: #14171A; margin: 0; }
header { margin-bottom: 8mm; } header h1 { font-size: 20pt; font-weight: 600; margin: 0 0 2mm; } header p { margin: 0; color: #6B7075; font-size: 10pt; }
section { break-inside: avoid; border-top: 0.5pt solid #E3E1DB; padding: 4mm 0 5mm; }
.meta { display: flex; gap: 6mm; font-size: 8.5pt; color: #6B7075; margin-bottom: 2.5mm; } .meta .w { margin-left: auto; }
.row { display: grid; grid-template-columns: 112mm 1fr; gap: 8mm; }
img { width: 112mm; border: 0.5pt solid #E3E1DB; }
h2 { font-size: 11pt; font-weight: 600; margin: 0 0 2mm; }
p { font-size: 10pt; line-height: 1.45; margin: 0 0 2mm; }
.qa { margin-top: 3mm; padding-left: 3mm; border-left: 1.5pt solid #0F5B78; } .qa p { color: #0F5B78; font-size: 9pt; }
</style></head><body>
<header><h1>Determinants of Bank Profitability in Kazakhstan, 2018-2025</h1><p>Speaker notes. Spoken part first; lines starting "If asked" are prepared answers for Q&amp;A, not part of the talk.</p></header>
${blocks}</body></html>`

writeFileSync(resolve(root, 'exports/handout.html'), html)
const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {})
const page = await browser.newPage()
await page.goto('file://' + resolve(root, 'exports/handout.html'))
await page.pdf({ path: resolve(root, 'exports/speaker-notes-handout.pdf'), format: 'A4', landscape: true, printBackground: true })
await browser.close()
console.log('wrote exports/speaker-notes-handout.pdf')
