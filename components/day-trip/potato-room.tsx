import { HAPPY_POTATO_SRC, POTATO_SRC } from './potato'

// 고른 개수에 따른 감자의 자리. 누움 → 벽에 기대 일어나는 중 → 일어나서 하트
const POTATO_AT = [
  'translate(82 172) rotate(-90)',
  'translate(82 172) rotate(-90)',
  'translate(58 62) rotate(-24)',
  'translate(74 32)',
]

// 고른 개수만큼 방이 열린다. 1개면 천장, 2개면 오른쪽 벽이 없어지고, 3개면 감자가 일어선다. (PRD R5)
export function PotatoRoom({ count }: { count: number }) {
  const wall = (shown: boolean) => `transition-opacity duration-300 motion-reduce:transition-none ${shown ? '' : 'opacity-0'}`

  return (
    <svg viewBox="0 0 300 180" aria-hidden="true" className="w-full max-w-[320px] text-foreground">
      <g stroke="currentColor" strokeWidth="4" strokeLinecap="round">
        <path d="M8 174H292" />
        <path d="M8 6V174" className={wall(count < 3)} />
        <path d="M292 6V174" className={wall(count < 2)} />
        <path d="M8 6H292" className={wall(count < 1)} />
      </g>

      <g transform={POTATO_AT[count]}>
        <image key={count} href={count === 3 ? HAPPY_POTATO_SRC : POTATO_SRC} width="152" height="141" className={count === 3 ? 'potato-hop' : undefined} />
      </g>

      <g fill="currentColor" className="font-bold">
        {count === 0 && (
          <>
            <text x="238" y="62" className="text-[22px]">z</text>
            <text x="256" y="40" className="text-[28px]">z</text>
          </>
        )}
        {count === 2 && <text x="226" y="62" className="text-[32px]">?</text>}
        {count === 3 && <text x="236" y="66" className="text-[36px]">!</text>}
      </g>
    </svg>
  )
}
