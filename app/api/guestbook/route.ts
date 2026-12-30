import { cleanMessage } from '@/lib/guestbook'
import { addEntry, listEntries } from './db'

// 이유는 짧은 코드로만 알린다. DB 주소나 오류 내용은 넣지 않는다.
const fail = (status: number, error: string) => Response.json({ error }, { status })

function logError(error: unknown) {
  console.error('guestbook:', error instanceof Error ? `${error.name}: ${error.message}` : 'unknown error')
}

export async function GET() {
  try {
    return Response.json({ entries: await listEntries() })
  } catch (error) {
    logError(error)
    return fail(503, 'unavailable')
  }
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null)
  const message = cleanMessage(body?.message)
  if (!message) return fail(400, 'bad-input')

  // Vercel이 채워 주는 값이라 보내는 사람이 바꿀 수 없다. 내 컴퓨터에서는 없을 수 있다.
  const ip = request.headers.get('x-real-ip') ?? 'local'
  try {
    const entry = await addEntry(message, ip)
    return entry ? Response.json({ entry }, { status: 201 }) : fail(429, 'too-fast')
  } catch (error) {
    logError(error)
    return fail(503, 'unavailable')
  }
}
