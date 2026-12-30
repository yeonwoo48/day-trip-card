import { COURSE_COUNT, PLACES_PER_COURSE } from '@/lib/build-courses'
import type { Companion } from '@/lib/courses'
import type { Mood } from '@/lib/memes'
import type { Place } from '@/lib/places'

const MODEL = 'gemini-3.5-flash-lite'
// 휴대폰이 15초에서 끊으므로 그보다 먼저 멈춘다. (PRD R8)
const TIMEOUT_MS = 14_000

const MOOD_GUIDE: Record<Mood, string> = {
  move: '돌아다닐래: 걸어 다니며 새로운 것을 보거나 직접 해 보는 코스',
  rest: '쉬다 올래: 이동이 적고 자연 속에서 쉬어 가는 코스',
}
const COMPANION_GUIDE: Record<Companion, string> = {
  solo: '혼자: 혼자 해도 어색하지 않은 코스',
  together: '함께: 둘 이상일 때 더 재미있는 코스',
}

export class GeminiError extends Error {
  constructor(readonly status: number) {
    super(`Gemini ${status}`)
  }
}

function buildPrompt(region: string, mood: Mood, companion: Companion, candidates: readonly Place[]) {
  const list = candidates.map((place) => `${place.id} | ${place.area} | ${place.name}`).join('\n')
  return `당일치기 코스 ${COURSE_COUNT}개를 만들어 줘.

출발 지역: ${region}
기분: ${MOOD_GUIDE[mood]}
동행: ${COMPANION_GUIDE[companion]}

지킬 것:
- 아래 후보 안에서만 고른다. 새 장소를 만들지 않는다.
- 코스 하나는 같은 시·군의 장소 ${PLACES_PER_COURSE}곳이다. 후보에 적힌 순서가 돌기 좋은 순서이므로 그대로 따른다.
- 같은 장소를 두 번 쓰지 않는다.

코스 이름 짓기:
- 한국어로 짧게(공백 포함 8~16자) 짓는다. 장소 이름이 길면 "수목원", "등대"처럼 줄여 쓴다. 이모지와 따옴표는 넣지 않는다.
- 이름만 보고 어디인지 떠오르게, 그 코스의 장소 1~2곳이나 장소의 종류를 넣는다.
- "문화", "예술", "힐링", "자연", "감성", "탐방", "투어"처럼 어디에나 붙는 말은 쓰지 않는다. "코스"로 끝내지 않는다.
- 장소 이름만 나란히 적지 않는다. 무엇을 하는 하루인지 드러나게 "~에서 ~까지", "~ 보고 ~ 한 바퀴", "~에서 쉬어 가기"처럼 이어 쓴다.
- 이름에 장소를 2곳 넣으면 방문 순서대로 쓴다. "A에서 B까지"는 A가 B보다 먼저 가는 곳일 때만 쓴다.
- 4개의 이름은 서로 다른 모양으로 끝낸다.
- 후보에서 알 수 없는 사실(맛집, 야경, 바다 전망 등)은 넣지 않는다.
- 이런 느낌으로 짓는다(그대로 쓰지 않는다): 경복궁에서 인사동까지 / 등대 보고 시장 한 바퀴 / 호숫가에서 느긋하게

후보 (id | 시·군 | 이름):
${list}`
}

function answerSchema(candidates: readonly Place[]) {
  return {
    type: 'object',
    properties: {
      courses: {
        type: 'array',
        minItems: COURSE_COUNT,
        maxItems: COURSE_COUNT,
        items: {
          type: 'object',
          properties: {
            // 장소를 먼저 고른 뒤 이름을 짓게 한다.
            placeIds: {
              type: 'array',
              minItems: PLACES_PER_COURSE,
              maxItems: PLACES_PER_COURSE,
              items: { type: 'string', enum: candidates.map((place) => place.id) },
            },
            title: { type: 'string' },
          },
          required: ['placeIds', 'title'],
        },
      },
    },
    required: ['courses'],
  }
}

// Gemini의 답(JSON)을 그대로 돌려준다. 내용 검사는 validateCourses가 한다.
export async function askGemini(
  apiKey: string,
  region: string,
  mood: Mood,
  companion: Companion,
  candidates: readonly Place[],
): Promise<unknown> {
  const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
    body: JSON.stringify({
      contents: [{ role: 'user', parts: [{ text: buildPrompt(region, mood, companion, candidates) }] }],
      generationConfig: {
        responseMimeType: 'application/json',
        responseJsonSchema: answerSchema(candidates),
        thinkingConfig: { thinkingLevel: 'LOW' },
      },
    }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  })
  if (!response.ok) throw new GeminiError(response.status)

  const data = await response.json()
  const parts: { text?: string; thought?: boolean }[] = data?.candidates?.[0]?.content?.parts ?? []
  return JSON.parse(parts.filter((part) => !part.thought).map((part) => part.text ?? '').join(''))
}
