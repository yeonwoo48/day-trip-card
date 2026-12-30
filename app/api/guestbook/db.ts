import { createHmac } from 'node:crypto'
import { neon } from '@neondatabase/serverless'
import { WRITE_INTERVAL_SECONDS, type GuestbookEntry } from '@/lib/guestbook'

const LIST_LIMIT = 50

function databaseUrl() {
  const url = process.env.DATABASE_URL
  if (!url) throw new Error('DATABASE_URL is not set')
  return url
}

export async function listEntries(): Promise<GuestbookEntry[]> {
  const sql = neon(databaseUrl())
  const rows = await sql`
    SELECT id, message, created_at AS "createdAt" FROM guestbook ORDER BY id DESC LIMIT ${LIST_LIMIT}`
  return rows as GuestbookEntry[]
}

// 같은 곳에서 방금 글을 남겼으면 저장하지 않고 null을 돌려준다.
export async function addEntry(message: string, ip: string): Promise<GuestbookEntry | null> {
  const url = databaseUrl()
  const sql = neon(url)
  // IP는 그대로 저장하지 않는다. DB 주소를 비밀 값으로 써서 변환한다.
  const writer = createHmac('sha256', url).update(ip).digest('hex')

  const [, rows] = await sql.transaction([
    sql`DELETE FROM guestbook_writers WHERE written_at < now() - make_interval(secs => ${WRITE_INTERVAL_SECONDS})`,
    // 기록과 저장을 한 문장으로 묶어, 동시에 여러 번 보내도 1개만 남게 한다.
    sql`
      WITH allowed AS (
        INSERT INTO guestbook_writers (writer) VALUES (${writer}) ON CONFLICT DO NOTHING RETURNING writer
      )
      INSERT INTO guestbook (message) SELECT ${message}::text FROM allowed
      RETURNING id, message, created_at AS "createdAt"`,
  ])
  return (rows[0] as GuestbookEntry | undefined) ?? null
}
