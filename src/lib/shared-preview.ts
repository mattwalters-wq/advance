export type SharedPreview = { artist: string; event: string; dates: string; title: string; description: string }
function clean(value: unknown, fallback: string) {
  if (typeof value !== 'string') return fallback
  const line = value.split(/\r?\n/)[0].trim()
  // Venue fields sometimes include access notes or contact details. Never include those in previews.
  const safe = line.split(/\s+[-–—|]\s*(?:access|parking|contact|via|turn|from|address|entry|load.?in)\b/i)[0].trim()
  if (!safe || /@|https?:|\b(?:private|confidential|unannounced|secret)\b/i.test(safe) || /\b\d+\s+[\w\s]+\b(?:street|road|avenue|lane|drive|court|crescent)\b/i.test(safe)) return fallback
  return safe.slice(0, 100)
}
function dateLabel(value: unknown) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return ''
  const date = new Date(value + 'T00:00:00Z')
  if (!Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== value) return ''
  return date.toLocaleDateString('en-AU', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
}
export function makeSharedPreview(kind: 'festival' | 'daysheet', data: any): SharedPreview {
  const label = kind === 'festival' ? 'Festival sheet' : 'Day sheet'
  const fallback = { artist: 'Advance', event: label, dates: '', title: label + ' | Advance', description: 'Open the shared ' + label.toLowerCase() + '.' }
  const tour = data?.tour
  const shows = kind === 'festival' ? (Array.isArray(data?.shows) ? data.shows : []) : (data?.show ? [data.show] : [])
  if (!tour || !shows.length || !tour.artists?.name) return fallback
  const artist = clean(tour.artists.name, 'Advance')
  const event = kind === 'festival'
    ? clean(tour.name, 'Festival sheet')
    : clean(shows[0].venue, 'Day sheet')
  const values = [...new Set<string>(shows.map((show: any) => show?.date).filter((date: unknown): date is string => Boolean(dateLabel(date))))].sort()
  const first = dateLabel(values[0])
  const last = dateLabel(values[values.length - 1])
  const dates = first && last !== first ? first + ' – ' + last : first
  // A private/address-like label should not disclose the artist or date either.
  if (event === label || artist === 'Advance' || (kind === 'daysheet' && shows[0].type && shows[0].type !== 'show')) return fallback
  const title = artist + ' | ' + event
  return { artist, event, dates, title, description: [dates, label + ' · Advance'].filter(Boolean).join(' · ') }
}
