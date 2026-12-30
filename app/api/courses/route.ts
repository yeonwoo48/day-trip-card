import { pickCandidates } from '@/lib/build-courses'
import { COMPANIONS, OPEN_REGIONS } from '@/lib/courses'
import { MOODS } from '@/lib/memes'
import { PLACES } from '@/lib/places'
import { validateCourses } from '@/lib/validate-courses'
import { askGemini, GeminiError } from './ask-gemini'

export const maxDuration = 20

// 이유는 짧은 코드로만 알린다. 키나 Gemini의 답은 넣지 않는다.
const fail = (status: number, error: string) => Response.json({ error }, { status })

// AI는 여기서만 부른다. 어떤 이유로든 실패하면 휴대폰이 예비 코스로 바꾼다. (PRD 5장)
export async function POST(request: Request) {
  const body = await request.json().catch(() => null)
  const region = OPEN_REGIONS.find((value) => value === body?.region)
  const mood = MOODS.find((value) => value === body?.mood)
  const companion = COMPANIONS.find((value) => value === body?.companion)
  if (!region || !mood || !companion) return fail(400, 'bad-input')

  const candidates = pickCandidates(PLACES, region, mood)
  if (!candidates) return fail(422, 'not-enough-places')

  const apiKey = process.env.GEMINI_API_KEY
  if (!apiKey) {
    console.error('courses: GEMINI_API_KEY is not set')
    return fail(503, 'no-key')
  }

  try {
    const courses = validateCourses(await askGemini(apiKey, region, mood, companion, candidates), candidates)
    if (courses) return Response.json({ source: 'ai', courses })
    console.error('courses: answer did not pass validation')
    return fail(502, 'invalid-answer')
  } catch (error) {
    if (error instanceof GeminiError) {
      console.error('courses:', error.message)
      return fail(502, `gemini-${error.status}`)
    }
    console.error('courses:', error instanceof Error ? `${error.name}: ${error.message}` : 'unknown error')
    return fail(502, error instanceof Error && error.name === 'TimeoutError' ? 'timeout' : 'failed')
  }
}
