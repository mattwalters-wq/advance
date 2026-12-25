import { readSharedPreview } from '@/lib/shared-preview-server'
import { renderSharedPreview } from '@/lib/shared-preview-image'
export const alt = 'Advance day sheet'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'
export const dynamic = 'force-dynamic'
export default async function Image({ params }: { params: { show_id: string } }) {
  return renderSharedPreview(await readSharedPreview('daysheet', params.show_id))
}
