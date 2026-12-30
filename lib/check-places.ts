import { buildCourses } from './build-courses'
import { OPEN_REGIONS } from './courses'
import type { Mood } from './memes'
import type { Place } from './places'

const MOODS: Mood[] = ['move', 'rest']
const isCount = (value: unknown) => Number.isInteger(value) && (value as number) >= 0

// 장소 목록에서 잘못된 곳을 찾아 문장으로 돌려준다. 문제가 없으면 빈 배열이다.
export function checkPlaces(places: readonly Place[]): string[] {
  const problems: string[] = []
  const ids = new Set<string>()

  for (const place of places) {
    const label = place.id || place.name || '(이름 없음)'
    if (!place.id || !place.name || !place.area) problems.push(`${label}: id, 이름, 시·군 중 빠진 값이 있음`)
    if (ids.has(place.id)) problems.push(`${label}: id가 겹침`)
    ids.add(place.id)
    if (place.moods.length === 0) problems.push(`${label}: 기분이 없음`)
    if (!isCount(place.fee)) problems.push(`${label}: 입장료가 잘못됨`)
    if (!/^\d{4}-\d{2}-\d{2}$/.test(place.checkedAt)) problems.push(`${label}: 확인한 날이 없음`)
    if (place.regions.length === 0 || place.regions.some((region) => !OPEN_REGIONS.includes(region))) {
      problems.push(`${label}: 출발 지역이 잘못됨`)
    }
  }

  for (const region of OPEN_REGIONS) {
    for (const mood of MOODS) {
      if (!buildCourses(places, region, mood)) problems.push(`${region} + ${mood}: 코스 4개를 묶을 수 없음`)
    }
  }
  return problems
}
