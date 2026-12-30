import { pickCandidates } from '@/lib/build-courses'
import { COMPANIONS, OPEN_REGIONS } from '@/lib/courses'
import { MOODS } from '@/lib/memes'
import { PLACES } from '@/lib/places'
import { validateCourses } from '@/lib/validate-courses'
import { askGemini } from './ask-gemini'

export const maxDuration = 20

const fail = (status: number) => Response.json({ error: 'unavailable' }, { status })

// AI는 여기서만 부른다. 어떤 이유로든 실패하면 휴대폰이 예비 코스로 바꾼다. (PRD 5장)
export async function POST(request: Request) {
  const body = await request.json().catch(() => null)
  const region = OPEN_REGIONS.find((value) => value === body?.region)
  const mood = MOODS.find((value) => value === body?.mood)
  const companion = COMPANIONS.find((value) => value === body?.companion)
  if (!region || !mood || !companion) return fail(400)

  const candidates = pickCandidates(PLACES, region, mood)
  if (!candidates) return fail(422)

  const apiKey = process.env.GEMINI_API_KEY
  if (!apiKey) {
    console.error('courses: GEMINI_API_KEY is not set')
    return fail(503)
  }

  try {
    const courses = validateCourses(await askGemini(apiKey, region, mood, companion, candidates), candidates)
    if (courses) return Response.json({ source: 'ai', courses })
    console.error('courses: answer did not pass validation')
  } catch (error) {
    console.error('courses:', error instanceof Error ? `${error.name}: ${error.message}` : 'unknown error')
  }
  return fail(502)
}
