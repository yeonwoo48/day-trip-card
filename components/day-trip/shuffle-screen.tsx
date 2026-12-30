'use client'

import { useEffect, useState } from 'react'
import { potato } from '@/lib/ascii'
import { SHUFFLE_TEXT } from '@/lib/memes'
import { AsciiArt } from './ascii-art'

const CARD_CLASSES = ['shuffle-a', 'shuffle-b', 'shuffle-c', 'shuffle-d']

// 코스를 기다리는 화면. 언제 넘어갈지는 DayTripApp이 정한다.
export function ShuffleScreen() {
  const [memeIndex, setMemeIndex] = useState(0)

  useEffect(() => {
    const timers = SHUFFLE_TEXT.memes.map(({ after }, i) => window.setTimeout(() => setMemeIndex(i), after))
    return () => timers.forEach((timer) => window.clearTimeout(timer))
  }, [])

  return (
    <section className="flex flex-1 flex-col justify-center gap-8" aria-live="polite" aria-busy="true">
      <div className="relative w-full" style={{ aspectRatio: '4 / 1.6' }}>
        {CARD_CLASSES.map((cls) => (
          <div
            key={cls}
            aria-hidden="true"
            className={`shuffle-card ${cls} absolute top-0 flex h-full w-[calc(25%-6px)] border-2 border-foreground bg-foreground p-1.5`}
          >
            <div className="flex-1 border-2 border-background" />
          </div>
        ))}
      </div>

      <div className="flex justify-center">
        <AsciiArt art={potato('dizzy')} />
      </div>

      <div className="flex flex-col gap-2 text-center">
        <h1 className="text-xl font-bold">{SHUFFLE_TEXT.title}</h1>
        <p className="leading-relaxed">{SHUFFLE_TEXT.memes[memeIndex].line}</p>
      </div>
    </section>
  )
}
