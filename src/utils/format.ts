export const asset = (path: string) => import.meta.env.BASE_URL + path
const euro = new Intl.NumberFormat('en-IE', { style: 'currency', currency: 'EUR', maximumFractionDigits: 2 })
export const money = (cents: number) => euro.format(cents / 100)
export const demoId = (prefix: string) => prefix + '-' + crypto.getRandomValues(new Uint32Array(2)).reduce((id, value) => id + value.toString(36).padStart(7, '0').toUpperCase(), '')
export function localDate() {
  const d = new Date()
  return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-')
}
