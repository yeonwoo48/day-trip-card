import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'
import { cleanMessage, MAX_MESSAGE_LENGTH } from '@/lib/guestbook'
import { addEntry, listEntries } from './db'
import { GET, POST } from './route'

vi.mock('./db', () => ({ addEntry: vi.fn(), listEntries: vi.fn() }))

const ENTRY = { id: 1, message: '안녕', createdAt: '2026-12-30T00:00:00.000Z' }
const post = (body: unknown) =>
  POST(
    new Request('http://test/api/guestbook', {
      method: 'POST',
      headers: { 'x-real-ip': '1.2.3.4' },
      body: typeof body === 'string' ? body : JSON.stringify(body),
    }),
  )

beforeEach(() => {
  vi.spyOn(console, 'error').mockImplementation(() => {})
})
afterEach(() => {
  vi.resetAllMocks()
})

describe('/api/guestbook', () => {
  test('글 목록을 보낸다', async () => {
    vi.mocked(listEntries).mockResolvedValue([ENTRY])
    expect(await (await GET()).json()).toEqual({ entries: [ENTRY] })
  })

  test('글을 다듬어 저장한다', async () => {
    vi.mocked(addEntry).mockResolvedValue(ENTRY)
    const response = await post({ message: '  안녕 ' })
    expect(response.status).toBe(201)
    expect(await response.json()).toEqual({ entry: ENTRY })
    expect(addEntry).toHaveBeenCalledWith('안녕', '1.2.3.4')
  })

  test.each([['빈 글', { message: ' \n ' }], ['글자가 아님', { message: 1 }], ['null', null], ['JSON이 아님', 'x']])(
    '%s은 저장하지 않는다',
    async (_name, body) => {
      expect((await post(body)).status).toBe(400)
      expect(addEntry).not.toHaveBeenCalled()
    },
  )

  test('연속으로 남기면 429다', async () => {
    vi.mocked(addEntry).mockResolvedValue(null)
    expect((await post({ message: '안녕' })).status).toBe(429)
  })

  test('DB 오류의 내용은 밖으로 보내지 않는다', async () => {
    vi.mocked(addEntry).mockRejectedValue(new Error('secret'))
    vi.mocked(listEntries).mockRejectedValue(new Error('secret'))
    for (const response of [await GET(), await post({ message: '안녕' })]) {
      expect(response.status).toBe(503)
      expect(await response.json()).toEqual({ error: 'unavailable' })
    }
  })
})

describe('cleanMessage', () => {
  test.each([
    ['줄바꿈', 'a\r\n\r\n\r\n\r\nb', 'a\n\nb'],
    ['제어 문자', 'a\u0000b', 'ab'],
    ['깨진 글자', 'a\ud800b', 'ab'],
    ['합쳐진 이모지', '👨‍👩‍👧', '👨‍👩‍👧'],
    ['가장 긴 글', '가'.repeat(MAX_MESSAGE_LENGTH), '가'.repeat(MAX_MESSAGE_LENGTH)],
    ['너무 긴 글', '가'.repeat(MAX_MESSAGE_LENGTH + 1), null],
    ['보이지 않는 글자', '\u200b\u3164', null],
  ])('%s', (_name, input, expected) => {
    expect(cleanMessage(input)).toBe(expected)
  })
})
