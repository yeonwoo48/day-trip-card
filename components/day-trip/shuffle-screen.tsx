'use client'

import { useEffect } from 'react'
import { potato } from '@/lib/ascii'
import { SHUFFLE_TEXT } from '@/lib/memes'
import { AsciiArt } from './ascii-art'

const SHUFFLE_MS = 3000
const CARD_CLASSES = ['shuffle-a', 'shuffle-b', 'shuffle-c', 'shuffle-d']

export function ShuffleScreen({ onDone }: { onDone: () => void }) {
  useEffect(() => {
    const timer = window.setTimeout(onDone, SHUFFLE_MS)
    return () => window.clearTimeout(timer)
  }, [onDone])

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
        <p className="leading-relaxed">{SHUFFLE_TEXT.meme}</p>
      </div>
    </section>
  )
}
