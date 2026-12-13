export const C = {
  bg: '#F7F6F2',
  ink: '#14171A',
  muted: '#6B7075',
  rule: '#E3E1DB',
  petrol: '#0F5B78',
  terra: '#C8553D',
  card: '#ECEAE3',
  darkBg: '#14171A',
  darkInk: '#F7F6F2',
  darkAccent: '#7FB7C9',
  grey: '#A9ACA8',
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
/** sequential: off-white -> petrol */
export const seq = (t: number) => mix(C.bg, C.petrol, t)
/** diverging: terracotta <- off-white -> petrol, v in [-1, 1] */
export const div = (v: number) => (v >= 0 ? mix(C.bg, C.petrol, v) : mix(C.bg, C.terra, -v))
/** readable text colour on a filled cell */
export function onFill(fill: string) {
  const [r, g, b] = hex(fill).map(v => {
    const s = v / 255
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 0.22 ? C.darkInk : C.ink
}
