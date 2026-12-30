import { buildCourses, shuffle } from './build-courses'
import { SAMPLE_COURSES, type Course } from './courses'
import type { Mood } from './memes'
import { PLACES } from './places'

// 뽑기 1번에 1번만 부른다. 코스 4개를 묶을 수 없으면 null이다.
// 페이즈 5에서 AI 요청을 여기에 넣는다.
export async function requestCourses(region: string, mood: Mood): Promise<Course[] | null> {
  // 확인한 장소가 들어오기 전까지만 예시 코스를 보여 준다.
  if (PLACES.length === 0) return shuffle(SAMPLE_COURSES)
  return buildCourses(PLACES, region, mood)
}
