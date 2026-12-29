import { DayTripApp } from '@/components/day-trip/day-trip-app'

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ screen?: string | string[] }>
}) {
  const { screen } = await searchParams
  return <DayTripApp initialScreen={screen === 'fail' ? 'fail' : 'pick'} />
}
