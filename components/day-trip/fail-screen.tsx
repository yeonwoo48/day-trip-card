import { potato } from '@/lib/ascii'
import { FAIL_TEXT } from '@/lib/memes'
import { AsciiArt } from './ascii-art'

export function FailScreen({ onRetry, onRestart }: { onRetry: () => void; onRestart: () => void }) {
  return (
    <section className="flex flex-1 flex-col justify-center gap-6" aria-labelledby="fail-title">
      <div className="flex justify-center">
        <AsciiArt art={potato('doomed')} />
      </div>
      <div className="flex flex-col gap-2 text-center">
        <h1 id="fail-title" className="text-xl font-bold text-balance">
          {FAIL_TEXT.title}
        </h1>
        <p className="leading-relaxed">{FAIL_TEXT.meme}</p>
      </div>
      <div className="flex flex-col gap-3">
        <button type="button" className="btn btn-primary w-full text-lg" onClick={onRetry}>
          {FAIL_TEXT.retry}
        </button>
        <button type="button" className="btn w-full" onClick={onRestart}>
          {FAIL_TEXT.restart}
        </button>
      </div>
    </section>
  )
}
