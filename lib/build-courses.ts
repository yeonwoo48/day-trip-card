import type { Course } from './courses'
import type { Mood } from './memes'
import type { Place } from './places'

export const COURSE_COUNT = 4
export const PLACES_PER_COURSE = 3
// AI에 보낼 시·군 수. 코스보다 많아야 AI가 고를 수 있고, 뽑을 때마다 달라진다.
const CANDIDATE_AREAS = 5

export function shuffle<T>(items: readonly T[]): T[] {
  const result = [...items]
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}

// 기분이 맞고 그 출발 지역에서 갈 만한 장소만 남긴다.
export function findPlaces(places: readonly Place[], region: string, mood: Mood) {
  return places.filter((place) => place.moods.includes(mood) && place.regions.includes(region))
}

function groupByArea(places: readonly Place[]) {
  const byArea = new Map<string, Place[]>()
  for (const place of places) byArea.set(place.area, [...(byArea.get(place.area) ?? []), place])
  return byArea
}

// AI에 보낼 후보. 3곳이 안 되는 시·군이 생기지 않게 시·군 단위로 추린다.
// 코스 4개를 묶을 수 없으면 null이다.
export function pickCandidates(places: readonly Place[], region: string, mood: Mood): Place[] | null {
  const areas = [...groupByArea(findPlaces(places, region, mood)).values()].filter(
    (inArea) => inArea.length >= PLACES_PER_COURSE,
  )
  const picked = shuffle(areas).slice(0, CANDIDATE_AREAS)
  const courseCount = picked.reduce((sum, inArea) => sum + Math.floor(inArea.length / PLACES_PER_COURSE), 0)
  return courseCount < COURSE_COUNT ? null : picked.flat()
}

// 예비 코스. 같은 시·군의 장소를 3곳씩 겹치지 않게 무작위로 묶는다.
// 코스 4개를 만들 수 없으면 null이다. (PRD 5장, R9)
export function buildCourses(places: readonly Place[], region: string, mood: Mood): Course[] | null {
  const byArea = groupByArea(shuffle(findPlaces(places, region, mood)))
  const orderOf = new Map(places.map((place, i) => [place.id, i]))
  const groups: Place[][] = []
  for (const inArea of byArea.values()) {
    for (let i = 0; i + PLACES_PER_COURSE <= inArea.length; i += PLACES_PER_COURSE) {
      // 고르는 것은 무작위, 도는 순서는 목록의 순서다.
      const group = inArea.slice(i, i + PLACES_PER_COURSE)
      groups.push(group.sort((a, b) => orderOf.get(a.id)! - orderOf.get(b.id)!))
    }
  }
  if (groups.length < COURSE_COUNT) return null

  return shuffle(groups)
    .slice(0, COURSE_COUNT)
    .map(([first, second, third]) => ({
      title: `${first.area} 하루 코스`,
      area: first.area,
      places: [first.name, second.name, third.name],
      cost: first.fee + second.fee + third.fee,
      source: 'backup',
    }))
}
