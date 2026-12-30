import { FAIL_TEXT } from '@/lib/memes'
import { Potato } from './potato'

export function FailScreen({ onRetry, onRestart }: { onRetry: () => void; onRestart: () => void }) {
  return (
    <section className="flex flex-1 flex-col justify-center gap-6 pb-6" aria-labelledby="fail-title">
      <div className="scene">
        <Potato pose="fallen" className="w-40" />
      </div>
      <div className="flex flex-col gap-2 text-center">
        <h1 id="fail-title" className="text-2xl leading-[33px] font-bold text-balance">
          {FAIL_TEXT.title}
        </h1>
        <p className="text-[15px] leading-[23px] font-medium text-muted">{FAIL_TEXT.meme}</p>
      </div>
      <div className="flex flex-col gap-3">
        <button type="button" className="btn btn-primary w-full" onClick={onRetry}>
          {FAIL_TEXT.retry}
        </button>
        <button type="button" className="btn w-full" onClick={onRestart}>
          {FAIL_TEXT.restart}
        </button>
      </div>
    </section>
  )
}
