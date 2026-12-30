import type { Course } from './courses'
import type { Mood } from './memes'
import type { Place } from './places'

export const COURSE_COUNT = 4
export const PLACES_PER_COURSE = 3
export const MAX_TRAVEL_MINUTES = 150

export function shuffle<T>(items: readonly T[]): T[] {
  const result = [...items]
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}

// 기분이 맞고 기준역에서 편도 150분 이내인 장소만 남긴다.
export function findPlaces(places: readonly Place[], region: string, mood: Mood) {
  return places.filter((place) => place.moods.includes(mood) && place.minutesFrom[region] <= MAX_TRAVEL_MINUTES)
}

// 예비 코스. 같은 시·군의 장소를 3곳씩 겹치지 않게 무작위로 묶는다.
// 코스 4개를 만들 수 없으면 null이다. (PRD 5장, R9)
export function buildCourses(places: readonly Place[], region: string, mood: Mood): Course[] | null {
  const byArea = new Map<string, Place[]>()
  for (const place of shuffle(findPlaces(places, region, mood))) {
    byArea.set(place.area, [...(byArea.get(place.area) ?? []), place])
  }

  const groups: Place[][] = []
  for (const inArea of byArea.values()) {
    for (let i = 0; i + PLACES_PER_COURSE <= inArea.length; i += PLACES_PER_COURSE) {
      groups.push(inArea.slice(i, i + PLACES_PER_COURSE))
    }
  }
  if (groups.length < COURSE_COUNT) return null

  return shuffle(groups)
    .slice(0, COURSE_COUNT)
    .map(([first, second, third]) => ({
      title: `${first.area} 하루 코스`,
      area: first.area,
      places: [first.name, second.name, third.name],
      travelMinutes: first.minutesFrom[region],
      cost: first.fee + second.fee + third.fee,
    }))
}
