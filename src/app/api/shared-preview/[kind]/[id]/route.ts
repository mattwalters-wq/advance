import { readSharedPreview } from '@/lib/shared-preview-server'
import { renderSharedPreview } from '@/lib/shared-preview-image'
export const dynamic = 'force-dynamic'
export async function GET(request: Request, { params }: { params: { kind: string; id: string } }) {
  if (params.kind !== 'festival' && params.kind !== 'daysheet') return new Response('Not found', { status: 404 })
  const venue = params.kind === 'festival' ? new URL(request.url).searchParams.get('venue') : null
  return renderSharedPreview(await readSharedPreview(params.kind, params.id, venue))
}
