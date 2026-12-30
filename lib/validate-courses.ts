import { COURSE_COUNT, PLACES_PER_COURSE } from './build-courses'
import type { Course } from './courses'
import type { Place } from './places'

const MAX_TITLE_LENGTH = 24

// AI가 돌려준 답을 검사하고, 통과하면 목록의 값으로 카드를 채운다.
// 하나라도 어긋나면 null이다. AI가 적은 다른 값은 쓰지 않는다. (PRD 5장)
export function validateCourses(answer: unknown, candidates: readonly Place[]): Course[] | null {
  const items = (answer as { courses?: unknown } | null)?.courses
  if (!Array.isArray(items) || items.length !== COURSE_COUNT) return null

  const byId = new Map(candidates.map((place) => [place.id, place]))
  const orderOf = new Map(candidates.map((place, i) => [place.id, i]))
  const used = new Set<string>()
  const courses: Course[] = []

  for (const item of items as ({ title?: unknown; placeIds?: unknown } | null)[]) {
    const title = typeof item?.title === 'string' ? item.title.trim() : ''
    if (!title || title.length > MAX_TITLE_LENGTH) return null
    if (!Array.isArray(item?.placeIds) || item.placeIds.length !== PLACES_PER_COURSE) return null

    const places: Place[] = []
    for (const id of item.placeIds) {
      const place = byId.get(id)
      if (!place || used.has(place.id)) return null
      used.add(place.id)
      places.push(place)
    }
    // 방문 순서는 AI에 맡기지 않고 목록의 순서를 쓴다.
    const [first, second, third] = places.sort((a, b) => orderOf.get(a.id)! - orderOf.get(b.id)!)
    if (second.area !== first.area || third.area !== first.area) return null

    courses.push({
      title,
      area: first.area,
      places: [first.name, second.name, third.name],
      cost: first.fee + second.fee + third.fee,
      source: 'ai',
    })
  }
  return courses
}
