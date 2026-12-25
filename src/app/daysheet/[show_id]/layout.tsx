import { sharedMetadata } from '@/lib/shared-preview-server'
export const dynamic = 'force-dynamic'
export async function generateMetadata({ params }: { params: { show_id: string } }) {
  return sharedMetadata('daysheet', params.show_id)
}
export default function DaySheetLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
