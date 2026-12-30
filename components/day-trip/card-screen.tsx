'use client'

import { useEffect, useState } from 'react'
import type { Course } from '@/lib/courses'
import { CARD_STEPS } from '@/lib/memes'
import { CourseCard } from './course-card'
import { Potato } from './potato'

const FLIP_MS = 400

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

type Props = {
  step: number
  course: Course
  onPick: () => void
  onNext: () => void
}

export function CardScreen({ step, course, onPick, onNext }: Props) {
  const [locked, setLocked] = useState(true)
  const info = CARD_STEPS[step]

  useEffect(() => {
    const timer = window.setTimeout(() => setLocked(false), prefersReducedMotion() ? 0 : FLIP_MS)
    return () => window.clearTimeout(timer)
  }, [step])

  const handleNext = () => {
    if (step < CARD_STEPS.length - 1) setLocked(true)
    onNext()
  }

  return (
    <section className="flex flex-1 flex-col gap-5" aria-label={`${step + 1}번째 카드`}>
      <p className="flex items-center justify-between text-[15px] font-semibold">
        감자 인내심 <span className="font-mono text-lg font-bold">{info.patience}</span>
      </p>

      <div aria-live="polite">
        <CourseCard key={step} course={course} flip />
      </div>

      <div className="flex items-center justify-center gap-3">
        <Potato key={step} pose={info.pose} className={info.pose === 'swing' ? 'w-24' : 'w-20'} />
        <p className="bubble">{info.line}</p>
      </div>

      <div className="cta-bar">
        <button type="button" className="btn btn-primary btn-hold w-full" disabled={locked} onClick={onPick}>
          여기로 갈래
        </button>
        <button type="button" className="btn w-full" disabled={locked} onClick={handleNext}>
          {info.next}
        </button>
      </div>
    </section>
  )
}
