import type { Mood } from './memes'

export type Place = {
  id: string
  name: string
  area: string // 시·군
  moods: Mood[] // move = 돌아다닐래, rest = 쉬다 올래
  fee: number // 1인 입장료와 체험비
  minutesFrom: Record<string, number> // 출발 지역의 기준역에서 대중교통 편도
  checkedAt: string // 마지막으로 확인한 날 (YYYY-MM-DD)
}

// 네이버 지도에서 직접 확인한 곳만 넣는다. (PRD 5장)
// 비어 있는 동안에는 화면에 예시 코스가 나온다. (lib/request-courses.ts)
export const PLACES: Place[] = []
