import { buildCourses } from './build-courses'
import type { Course } from './courses'
import type { Mood } from './memes'
import { PLACES } from './places'

// 뽑기 1번에 1번만 부른다. 코스 4개를 묶을 수 없으면 null이다.
// 페이즈 5에서 AI 요청을 여기에 넣는다.
export async function requestCourses(region: string, mood: Mood): Promise<Course[] | null> {
  return buildCourses(PLACES, region, mood)
}
