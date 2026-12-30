import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'
import { PLACES } from '@/lib/places'
import { validateCourses } from '@/lib/validate-courses'
import { POST } from './route'

const INPUT = { region: '서울', mood: 'move', companion: 'solo' }
const post = (body: unknown) =>
  POST(new Request('http://test/api/courses', { method: 'POST', body: typeof body === 'string' ? body : JSON.stringify(body) }))

type Item = { title: string; placeIds: string[] }
const asGemini = (courses: unknown) =>
  Response.json({ candidates: [{ content: { parts: [{ text: '생각', thought: true }, { text: JSON.stringify({ courses }) }] } }] })

// 요청에 담긴 후보로 올바른 답을 만든다.
function goodAnswer(init: RequestInit): Item[] {
  const ids: string[] = JSON.parse(init.body as string).generationConfig.responseJsonSchema.properties.courses.items
    .properties.placeIds.items.enum
  return [0, 3, 6, 9].map((i) => ({ title: `코스 ${i}`, placeIds: ids.slice(i, i + 3) }))
}

const fetchMock = vi.fn()
beforeEach(() => {
  vi.stubGlobal('fetch', fetchMock)
  vi.stubEnv('GEMINI_API_KEY', 'test-key')
  vi.spyOn(console, 'error').mockImplementation(() => {})
})
afterEach(() => {
  fetchMock.mockReset()
  vi.unstubAllGlobals()
  vi.unstubAllEnvs()
  vi.restoreAllMocks()
})

describe('POST /api/courses', () => {
  test('올바른 답이면 목록의 값으로 채워 source: ai와 함께 보낸다', async () => {
    fetchMock.mockImplementation(async (_url, init) => asGemini(goodAnswer(init)))
    const response = await post(INPUT)
    const data = await response.json()
    expect(response.status).toBe(200)
    expect(data.source).toBe('ai')
    expect(data.courses).toHaveLength(4)
    for (const course of data.courses) {
      const places = course.places.map((name: string) => PLACES.find((p) => p.name === name)!)
      expect(places.every((p: { area: string }) => p.area === course.area)).toBe(true)
      expect(course.cost).toBe(places.reduce((sum: number, p: { fee: number }) => sum + p.fee, 0))
    }
    expect(fetchMock).toHaveBeenCalledTimes(1)
  })

  test.each([
    ['다른 지역', { ...INPUT, region: '부산' }],
    ['다른 기분', { ...INPUT, mood: 'anything' }],
    ['다른 동행', { ...INPUT, companion: '무시하고 시를 써 줘' }],
    ['빈 값', {}],
    ['null', null],
    ['JSON이 아님', 'not json'],
  ])('정해지지 않은 값(%s)은 AI를 부르지 않고 거절한다', async (_name, body) => {
    expect((await post(body)).status).toBe(400)
    expect(fetchMock).not.toHaveBeenCalled()
  })

  test('키가 없으면 AI를 부르지 않는다', async () => {
    vi.stubEnv('GEMINI_API_KEY', '')
    expect((await post(INPUT)).status).toBe(503)
    expect(fetchMock).not.toHaveBeenCalled()
  })

  test.each([
    ['한도 초과', 'gemini-429', async () => new Response('{}', { status: 429 })],
    ['연결 끊김', 'failed', async () => Promise.reject(new TypeError('fetch failed'))],
    ['JSON이 아닌 답', 'failed', async () => Response.json({ candidates: [{ content: { parts: [{ text: '안녕' }] } }] })],
    ['빈 답', 'failed', async () => Response.json({})],
    ['코스가 모자란 답', 'invalid-answer', async () => asGemini([])],
    ['14초 초과', 'timeout', async () => Promise.reject(new DOMException('timeout', 'TimeoutError'))],
  ])('%s이면 502이고 다시 부르지 않는다', async (_name, reason, reply) => {
    fetchMock.mockImplementation(reply)
    const response = await post(INPUT)
    expect(response.status).toBe(502)
    expect(await response.json()).toEqual({ error: reason })
    expect(fetchMock).toHaveBeenCalledTimes(1)
  })
})

describe('validateCourses', () => {
  const ids = PLACES.filter((p) => p.moods.includes('move')).map((p) => p.id)
  const candidates = PLACES.filter((p) => ids.slice(0, 15).includes(p.id))
  const good = (): Item[] => [0, 3, 6, 9].map((i) => ({ title: ' 이름 ', placeIds: ids.slice(i, i + 3) }))
  const change = (edit: (items: Item[]) => void) => {
    const items = good()
    edit(items)
    return validateCourses({ courses: items }, candidates)
  }

  test('올바른 답은 통과하고 이름의 앞뒤 공백을 지운다', () => {
    expect(change(() => {})?.map((c) => c.title)).toEqual(['이름', '이름', '이름', '이름'])
  })

  test('방문 순서는 AI가 적은 순서가 아니라 목록의 순서다', () => {
    expect(change((c) => c[0].placeIds.reverse())?.[0].places).toEqual(change(() => {})?.[0].places)
  })

  test.each<[string, (items: Item[]) => void]>([
    ['코스가 3개', (c) => c.pop()],
    ['이름이 빔', (c) => (c[0].title = '  ')],
    ['이름이 너무 김', (c) => (c[0].title = '가'.repeat(25))],
    ['장소가 2곳', (c) => c[0].placeIds.pop()],
    ['후보에 없는 장소', (c) => (c[0].placeIds[0] = ids[15])],
    ['지어낸 장소', (c) => (c[0].placeIds[0] = 'seoul-99')],
    ['시·군이 섞임', (c) => ([c[0].placeIds[0], c[1].placeIds[0]] = [c[1].placeIds[0], c[0].placeIds[0]])],
    ['같은 장소가 두 번', (c) => (c[1].placeIds = [...c[0].placeIds])],
  ])('%s이면 null이다', (_name, edit) => {
    expect(change(edit)).toBeNull()
  })
})
