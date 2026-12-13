// Brand-colour badges. To use real logos, drop files into assets/logos/ named by slug
// (kaspi.png, halyk.svg, ...). They are picked up automatically on the next build.
export interface Bank { name: string; slug: string; mark: string; color: string; ink?: string }
export const BANKS: Record<string, Bank> = {
  'Kaspi Bank': { name: 'Kaspi Bank', slug: 'kaspi', mark: 'K', color: '#E5322D' },
  'Halyk Bank': { name: 'Halyk Bank', slug: 'halyk', mark: 'H', color: '#00805A' },
  'ForteBank': { name: 'ForteBank', slug: 'forte', mark: 'F', color: '#9B1C5A' },
  'Jusan Bank': { name: 'Jusan Bank', slug: 'jusan', mark: 'J', color: '#F08A1C' },
  'Otbasy Bank': { name: 'Otbasy Bank', slug: 'otbasy', mark: 'O', color: '#0090C8' },
  'Bank RBK': { name: 'Bank RBK', slug: 'rbk', mark: 'R', color: '#1D3C8F' },
  'Bank CenterCredit': { name: 'Bank CenterCredit', slug: 'bcc', mark: 'C', color: '#1A73B8' },
  'Eurasian Bank': { name: 'Eurasian Bank', slug: 'eurasian', mark: 'E', color: '#7A2C8C' },
  'Bereke Bank': { name: 'Bereke Bank', slug: 'bereke', mark: 'B', color: '#1AA37A' },
}
const files = import.meta.glob('../assets/logos/*.{png,svg,jpg,jpeg,webp}', { eager: true, import: 'default' }) as Record<string, string>
export function logoFor(slug: string): string | undefined {
  const k = Object.keys(files).find(f => f.split('/').pop()!.split('.')[0].toLowerCase() === slug)
  return k ? files[k] : undefined
}
