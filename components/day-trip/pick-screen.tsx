'use client'

import { ChevronDown } from 'lucide-react'
import { OPEN_REGIONS, REGIONS, type Companion } from '@/lib/courses'
import { PICK_MEMES, type Mood } from '@/lib/memes'
import { PotatoRoom } from './potato-room'

type Props = {
  region: string
  mood: Mood | null
  companion: Companion | null
  onRegion: (value: string) => void
  onMood: (value: Mood) => void
  onCompanion: (value: Companion) => void
  onSubmit: () => void
}

const MOODS: { value: Mood; label: string }[] = [
  { value: 'move', label: '돌아다닐래' },
  { value: 'rest', label: '쉬다 올래' },
]

const COMPANIONS: { value: Companion; label: string }[] = [
  { value: 'solo', label: '혼자' },
  { value: 'together', label: '함께' },
]

export function PickScreen({ region, mood, companion, onRegion, onMood, onCompanion, onSubmit }: Props) {
  const pickedCount = [region, mood, companion].filter(Boolean).length
  const ready = pickedCount === 3
  const meme = mood ? PICK_MEMES[mood] : PICK_MEMES.none

  return (
    <section className="flex flex-1 flex-col gap-6" aria-labelledby="pick-title">
      <h1 id="pick-title" className="text-2xl leading-[33px] font-bold text-balance">
        오늘 하루, 어디로 갈까?
      </h1>

      <div className="scene gap-3">
        <PotatoRoom count={pickedCount} />
        <p
          className="flex min-h-[46px] items-center px-2 text-center text-[15px] leading-[23px] font-medium text-balance"
          aria-live="polite"
        >
          {meme}
        </p>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="region" className="text-[15px] font-semibold">
          출발 지역
        </label>
        <div className="relative">
          <select
            id="region"
            value={region}
            onChange={(e) => onRegion(e.target.value)}
            className="min-h-[52px] w-full cursor-pointer appearance-none rounded-[14px] border bg-surface px-4 pr-11 text-[17px] font-semibold text-foreground"
          >
            <option value="" disabled>
              지역 고르기
            </option>
            {REGIONS.map((r) => (
              <option key={r} value={r} disabled={!OPEN_REGIONS.includes(r)}>
                {OPEN_REGIONS.includes(r) ? r : `${r} (준비 중)`}
              </option>
            ))}
          </select>
          <ChevronDown aria-hidden="true" className="pointer-events-none absolute top-1/2 right-4 size-5 -translate-y-1/2 text-muted" />
        </div>
      </div>

      <ChoiceGroup legend="오늘의 기분" options={MOODS} value={mood} onChange={onMood} />
      <ChoiceGroup legend="동행" options={COMPANIONS} value={companion} onChange={onCompanion} />

      <div className="cta-bar">
        <button type="button" className="btn btn-primary w-full" disabled={!ready} onClick={onSubmit}>
          카드 뽑기
        </button>
      </div>
    </section>
  )
}

function ChoiceGroup<T extends string>({
  legend,
  options,
  value,
  onChange,
}: {
  legend: string
  options: { value: T; label: string }[]
  value: T | null
  onChange: (value: T) => void
}) {
  return (
    <fieldset className="flex flex-col gap-2">
      <legend className="mb-2 text-[15px] font-semibold">{legend}</legend>
      <div className="grid grid-cols-2 gap-2">
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            className="btn btn-choice w-full"
            aria-pressed={value === option.value}
            onClick={() => onChange(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>
    </fieldset>
  )
}
