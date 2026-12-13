// "Dollar" palette: banknote paper, greenback greens, coin gold. Red only for losses / rejected.
export const C = {
  bg: '#F5F3EA',        // banknote paper
  ink: '#10261A',       // near-black green
  muted: '#5E6B60',
  rule: '#DCD8C8',
  petrol: '#1F6B3A',    // deep greenback (main accent)
  green: '#3E8E50',
  money: '#85BB65',     // classic "money green"
  pale: '#DDEBCF',
  gold: '#C99A2E',      // coin gold
  goldPale: '#F1E3BC',
  terra: '#C0392B',     // losses, "not supported"
  card: '#EAE6D6',
  darkBg: '#0F2A1C',
  darkInk: '#F5F3EA',
  darkAccent: '#85BB65',
  grey: '#A9AFA3',
}

function hex(h: string) {
  return [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
}
function toHex(c: number[]) {
  return '#' + c.map(v => Math.round(v).toString(16).padStart(2, '0')).join('')
}
export function mix(a: string, b: string, t: number) {
  const x = hex(a), y = hex(b)
  return toHex(x.map((v, i) => v + (y[i] - v) * Math.max(0, Math.min(1, t))))
}
/** sequential: paper -> money green -> deep green */
export const seq = (t: number) => (t < 0.5 ? mix('#F1F4E4', C.money, t * 2) : mix(C.money, '#174F2B', (t - 0.5) * 2))
/** diverging: red <- paper -> green, v in [-1, 1] */
export const div = (v: number) => (v >= 0 ? mix(C.bg, C.green, v) : mix(C.bg, C.terra, -v))
export function onFill(fill: string) {
  const [r, g, b] = hex(fill).map(v => {
    const s = v / 255
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 0.25 ? '#FFFFFF' : C.ink
}
