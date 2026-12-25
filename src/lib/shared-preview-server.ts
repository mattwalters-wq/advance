import type { Metadata } from 'next'
import { createClient } from '@supabase/supabase-js'
import { makeSharedPreview } from './shared-preview'
type Kind = 'festival' | 'daysheet'
export async function readSharedPreview(kind: Kind, id: string, venue: string | null = null) {
  const fallback = makeSharedPreview(kind, null)
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)) return fallback
  if (venue && venue.length > 500) return fallback
  try {
    // Same anonymous RPC and route filter as the existing shared pages; no service-role bypass.
    const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, { auth: { persistSession: false, autoRefreshToken: false }, global: { fetch: (input, init) => fetch(input, { ...init, cache: 'no-store' }) } })
    const { data, error } = kind === 'festival'
      ? await supabase.rpc('public_festival', { p_tour_id: id, p_venue: venue })
      : await supabase.rpc('public_daysheet', { p_show_id: id })
    if (error) return fallback
    return makeSharedPreview(kind, data)
  } catch {
    // A missing/failed sheet must not fall back to the marketing preview or reveal data.
    return fallback
  }
}
export async function sharedMetadata(kind: Kind, id: string, venue: string | null = null): Promise<Metadata> {
  const preview = await readSharedPreview(kind, id, venue)
  const neutral = preview.title === makeSharedPreview(kind, null).title
  const image = '/api/shared-preview/' + kind + '/' + (neutral ? 'invalid' : encodeURIComponent(id)) + (!neutral && venue ? '?venue=' + encodeURIComponent(venue) : '')
  return {
    title: preview.title,
    description: preview.description,
    robots: { index: false, follow: false },
    openGraph: { title: preview.title, description: preview.description, siteName: 'Advance', type: 'website', images: [{ url: image, width: 1200, height: 630, alt: preview.title }] },
    twitter: { title: preview.title, description: preview.description, card: 'summary_large_image', images: [image] },
  }
}
