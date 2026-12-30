import type { Mood } from './memes'
import type { Place } from './places'

// 테스트에만 쓰는 가짜 장소. 화면에 연결하지 않는다.
function area(name: string, mood: Mood, count: number): Place[] {
  return Array.from({ length: count }, (_, i) => ({
    id: `${name}-${i + 1}`,
    name: `${name} 장소${i + 1}`,
    area: name,
    moods: [mood],
    fee: i * 1000,
    regions: ['서울', '인천', '경기'],
    checkedAt: '2026-12-30',
  }))
}

const areas = (mood: Mood, prefix: string) =>
  [1, 2, 3, 4, 5, 6].flatMap((n) => area(`${prefix}${n}시`, mood, 3))

export const TEST_PLACES: Place[] = [...areas('move', '가'), ...areas('rest', '나')]
