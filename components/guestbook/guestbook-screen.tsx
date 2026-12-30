'use client'

import Link from 'next/link'
import { useEffect, useState, type FormEvent } from 'react'
import { Potato } from '@/components/day-trip/potato'
import { cleanMessage, MAX_MESSAGE_LENGTH, WRITE_INTERVAL_SECONDS, type GuestbookEntry } from '@/lib/guestbook'

const TIMEOUT_MS = 15_000

const dateFormat = new Intl.DateTimeFormat('ko-KR', {
  timeZone: 'Asia/Seoul',
  month: 'long',
  day: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
})

async function fetchEntries(): Promise<GuestbookEntry[] | null> {
  try {
    const response = await fetch('/api/guestbook', { signal: AbortSignal.timeout(TIMEOUT_MS) })
    return response.ok ? (await response.json()).entries : null
  } catch {
    return null
  }
}

export function GuestbookScreen() {
  const [entries, setEntries] = useState<GuestbookEntry[]>([])
  const [listState, setListState] = useState<'loading' | 'ready' | 'failed'>('loading')
  const [message, setMessage] = useState('')
  const [sending, setSending] = useState(false)
  const [notice, setNotice] = useState('')

  const load = async () => {
    setListState('loading')
    const loaded = await fetchEntries()
    // 불러오는 동안 남긴 글이 사라지지 않게 합친다.
    if (loaded) setEntries((prev) => [...prev.filter((p) => !loaded.some((e) => e.id === p.id)), ...loaded])
    setListState(loaded ? 'ready' : 'failed')
  }

  useEffect(() => {
    load()
  }, [])

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    if (sending || !cleanMessage(message)) return
    setSending(true)
    setNotice('')
    try {
      const response = await fetch('/api/guestbook', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message }),
        signal: AbortSignal.timeout(TIMEOUT_MS),
      })
      if (response.ok) {
        const { entry } = await response.json()
        setEntries((prev) => [entry, ...prev.filter((e) => e.id !== entry.id)])
        setMessage('')
        setNotice('글을 남겼어요.')
      } else if (response.status === 429) {
        setNotice(`방금 글이 올라왔어요. ${WRITE_INTERVAL_SECONDS}초 뒤에 다시 남겨 주세요.`)
      } else {
        setNotice('글을 남기지 못했어요. 잠시 뒤에 다시 시도해 주세요.')
      }
    } catch {
      setNotice('글이 올라갔는지 확인하지 못했어요. 새로고침해서 확인해 주세요.')
    } finally {
      setSending(false)
    }
  }

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-[430px] flex-col gap-6 px-5 pt-6 pb-6">
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-2xl leading-[33px] font-bold">방명록</h1>
        <Potato pose="run" className="w-16" />
      </div>

      <form className="flex flex-col gap-2" onSubmit={submit}>
        <label htmlFor="message" className="text-[15px] font-semibold">
          한마디 남기기
        </label>
        <textarea
          id="message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          maxLength={MAX_MESSAGE_LENGTH}
          rows={3}
          aria-describedby="message-help"
          className="w-full resize-none rounded-[14px] border bg-surface px-4 py-3 text-[17px] text-foreground"
        />
        <div id="message-help" className="flex justify-between gap-3 text-[13px] leading-[19px] text-muted">
          <p>이름 없이 모두에게 보여요. 연락처 같은 개인정보는 적지 마세요.</p>
          <p className="shrink-0">
            {message.length}/{MAX_MESSAGE_LENGTH}
          </p>
        </div>
        <button type="submit" className="btn btn-primary mt-2 w-full" disabled={sending || !cleanMessage(message)}>
          {sending ? '남기는 중' : '글 남기기'}
        </button>
        <p role="status" className="min-h-[23px] text-center text-[15px] leading-[23px] font-medium">
          {notice}
        </p>
      </form>

      <section className="flex flex-col gap-3" aria-labelledby="entries-title">
        <h2 id="entries-title" className="text-[15px] font-semibold">
          최근 글
        </h2>
        {listState === 'loading' && <p className="text-[15px] text-muted">불러오는 중이에요.</p>}
        {listState === 'failed' && (
          <div className="flex flex-col gap-3">
            <p className="text-[15px] text-muted">글을 불러오지 못했어요.</p>
            <button type="button" className="btn w-full" onClick={load}>
              다시 불러오기
            </button>
          </div>
        )}
        {listState === 'ready' && entries.length === 0 && (
          <p className="text-[15px] text-muted">아직 글이 없어요. 첫 글을 남겨 주세요.</p>
        )}
        <ul className="flex flex-col gap-3">
          {entries.map((entry) => (
            <li key={entry.id} className="flex flex-col gap-1 rounded-2xl border bg-surface p-4">
              <p className="text-[15px] leading-[23px] whitespace-pre-wrap">{entry.message}</p>
              <time dateTime={entry.createdAt} className="text-[13px] leading-[19px] text-muted">
                {dateFormat.format(new Date(entry.createdAt))}
              </time>
            </li>
          ))}
        </ul>
      </section>

      <Link href="/" className="btn mt-auto w-full">
        코스 뽑으러 가기
      </Link>
    </main>
  )
}
