import FestivalSheetClient from './FestivalSheetClient'
import { sharedMetadata } from '@/lib/shared-preview-server'
export const dynamic = 'force-dynamic'
export async function generateMetadata({ params, searchParams }: { params: { tour_id: string }; searchParams: { venue?: string | string[] } }) {
  const venue = typeof searchParams.venue === 'string' ? searchParams.venue : null
  return sharedMetadata('festival', params.tour_id, venue)
}
export default function FestivalSheetPage() {
  return <FestivalSheetClient />
}
