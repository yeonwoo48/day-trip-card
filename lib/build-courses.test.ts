import { describe, expect, test } from 'vitest'
import { buildCourses } from './build-courses'
import { checkPlaces } from './check-places'
import { PLACES } from './places'
import { TEST_PLACES } from './places.fixture'

const REGIONS = ['서울', '인천', '경기']
const byName = new Map(TEST_PLACES.map((p) => [p.name, p]))

describe('buildCourses', () => {
  for (const region of REGIONS) {
    for (const mood of ['move', 'rest'] as const) {
      test(`${region} + ${mood}: 500번 묶어도 규칙을 지킨다`, () => {
        for (let n = 0; n < 500; n++) {
          const courses = buildCourses(TEST_PLACES, region, mood)!
          expect(courses).toHaveLength(4)
          const names = courses.flatMap((c) => c.places)
          expect(new Set(names).size).toBe(12)
          for (const course of courses) {
            const places = course.places.map((name) => byName.get(name)!)
            expect(places.every((p) => p.area === course.area && p.moods.includes(mood))).toBe(true)
            expect(course.title).toBe(`${course.area} 하루 코스`)
            expect(course.travelMinutes).toBe(places[0].minutesFrom[region])
            expect(course.cost).toBe(places[0].fee + places[1].fee + places[2].fee)
          }
        }
      })
    }
  }

  test('뽑을 때마다 다른 시·군이 나온다', () => {
    const picks = Array.from({ length: 50 }, () =>
      buildCourses(TEST_PLACES, '서울', 'move')!.map((c) => c.area).sort().join(),
    )
    expect(new Set(picks).size).toBeGreaterThan(1)
  })

  test('장소가 모자라면 null이다', () => {
    const fourAreas = TEST_PLACES.filter((p) => p.moods.includes('move')).slice(0, 12)
    expect(buildCourses(fourAreas, '서울', 'move')).not.toBeNull()
    expect(buildCourses(fourAreas.slice(1), '서울', 'move')).toBeNull()
    expect(buildCourses([], '서울', 'move')).toBeNull()
  })

  test('편도 150분까지만 쓰고, 이동시간이 없는 지역은 뺀다', () => {
    const at = (minutes: number) =>
      TEST_PLACES.slice(0, 12).map((p) => ({ ...p, minutesFrom: { 서울: minutes } as Record<string, number> }))
    expect(buildCourses(at(150), '서울', 'move')).not.toBeNull()
    expect(buildCourses(at(151), '서울', 'move')).toBeNull()
    expect(buildCourses(at(60), '인천', 'move')).toBeNull()
  })
})

describe('checkPlaces', () => {
  test('올바른 목록에는 문제가 없다', () => {
    expect(checkPlaces(TEST_PLACES)).toEqual([])
  })

  test('빠진 값, 겹치는 id, 모자란 장소를 찾는다', () => {
    const [first, ...rest] = TEST_PLACES
    expect(checkPlaces([{ ...first, checkedAt: '' }, ...rest])).toEqual([`${first.id}: 확인한 날이 없음`])
    expect(checkPlaces([{ ...first, fee: NaN }, ...rest])).toContain(`${first.id}: 입장료가 잘못됨`)
    expect(checkPlaces([...TEST_PLACES, first])).toContain(`${first.id}: id가 겹침`)
    expect(checkPlaces(TEST_PLACES.slice(0, 9))).toContain('서울 + move: 코스 4개를 묶을 수 없음')
  })

  test.skipIf(PLACES.length === 0)('실제 장소 목록(lib/places.ts)에 문제가 없다', () => {
    expect(checkPlaces(PLACES)).toEqual([])
  })
})
