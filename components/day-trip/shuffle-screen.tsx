'use client'

import { useEffect, useState } from 'react'
import { SHUFFLE_TEXT } from '@/lib/memes'
import { Potato } from './potato'

const CARD_CLASSES = ['shuffle-a', 'shuffle-b', 'shuffle-c', 'shuffle-d']

// 코스를 기다리는 화면. 언제 넘어갈지는 DayTripApp이 정한다.
export function ShuffleScreen() {
  const [memeIndex, setMemeIndex] = useState(0)

  useEffect(() => {
    const timers = SHUFFLE_TEXT.memes.map(({ after }, i) => window.setTimeout(() => setMemeIndex(i), after))
    return () => timers.forEach((timer) => window.clearTimeout(timer))
  }, [])

  return (
    <section className="flex flex-1 flex-col justify-center gap-8 pb-6" aria-live="polite" aria-busy="true">
      <div className="relative w-full" style={{ aspectRatio: '4 / 1.6' }}>
        {CARD_CLASSES.map((cls) => (
          <div
            key={cls}
            aria-hidden="true"
            className={`card-back shuffle-card ${cls} absolute top-0 h-full w-[calc(25%-6px)]`}
          >
            ?
          </div>
        ))}
      </div>

      <div className="flex justify-center">
        <Potato pose="dizzy" className="w-40" />
      </div>

      <div className="flex flex-col gap-2 text-center">
        <h1 className="text-2xl leading-[33px] font-bold">{SHUFFLE_TEXT.title}</h1>
        <p className="text-[15px] leading-[23px] font-medium text-muted">{SHUFFLE_TEXT.memes[memeIndex].line}</p>
      </div>
    </section>
  )
}
