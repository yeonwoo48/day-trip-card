import { buildCourses, COURSE_COUNT, shuffle } from './build-courses'
import type { Companion, Course } from './courses'
import type { Mood } from './memes'
import { PLACES } from './places'

const TIMEOUT_MS = 15_000

async function requestAiCourses(region: string, mood: Mood, companion: Companion): Promise<Course[] | null> {
  try {
    const response = await fetch('/api/courses', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ region, mood, companion }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    })
    if (!response.ok) return null
    const data = await response.json()
    return data?.source === 'ai' && data.courses?.length === COURSE_COUNT ? shuffle<Course>(data.courses) : null
  } catch {
    return null // 15초 초과, 연결 끊김
  }
}

// 뽑기 1번에 1번만 부른다. AI가 실패하면 알리지 않고 예비 코스로 바꾼다. (PRD R7, R8)
// 예비 코스도 묶을 수 없으면 null이다.
export async function requestCourses(region: string, mood: Mood, companion: Companion): Promise<Course[] | null> {
  return (await requestAiCourses(region, mood, companion)) ?? buildCourses(PLACES, region, mood)
}
