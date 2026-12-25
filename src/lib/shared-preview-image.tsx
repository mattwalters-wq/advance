import { ImageResponse } from 'next/og'
import type { SharedPreview } from './shared-preview'
export function renderSharedPreview(preview: SharedPreview) {
  return new ImageResponse(
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%', height: '100%', background: '#f3f4f0', color: '#13241c', padding: 68, fontFamily: 'sans-serif' }}>
      <div style={{ display: 'flex', fontSize: 30, color: '#1f6f54', fontWeight: 700 }}>Advance</div>
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', flex: 1, gap: 22 }}>
        <div style={{ display: 'flex', fontSize: preview.artist.length > 45 ? 44 : 70, fontWeight: 700 }}>{preview.artist}</div>
        <div style={{ display: 'flex', width: 120, height: 6, background: '#1f6f54' }} />
        <div style={{ display: 'flex', fontSize: preview.event.length > 50 ? 32 : 48 }}>{preview.event}</div>
        {preview.dates && <div style={{ display: 'flex', fontSize: 30, color: '#4c5e54' }}>{preview.dates}</div>}
      </div>
      <div style={{ display: 'flex', fontSize: 18, color: '#1f6f54' }}>Open shared itinerary · GETADVANCE.CO</div>
    </div>,
    { width: 1200, height: 630, headers: { 'Cache-Control': 'private, no-store' } }
  )
}
