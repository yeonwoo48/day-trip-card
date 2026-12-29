'use client'

import { useEffect, useState } from 'react'
import type { Course } from '@/lib/courses'
import { CARD_STEPS } from '@/lib/memes'
import { CourseCard } from './course-card'

const FLIP_MS = 400

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

type Props = {
  step: number
  course: Course
  region: string
  onPick: () => void
  onNext: () => void
}

export function CardScreen({ step, course, region, onPick, onNext }: Props) {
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
    <section className="flex flex-col gap-6" aria-label={`${step + 1}번째 카드`}>
      <p className="text-center text-lg font-bold">
        감자 인내심 <span className="font-mono">{info.patience}</span>
      </p>

      <div aria-live="polite">
        <CourseCard key={step} course={course} region={region} className="card-flip" />
      </div>

      <p className="flex flex-col items-center gap-1 text-center">
        <span aria-hidden="true" className="ascii">
          {info.face}
        </span>
        <span className="leading-relaxed">{info.line}</span>
      </p>

      <div className="flex flex-col gap-3">
        <button type="button" className="btn btn-primary w-full text-lg" disabled={locked} onClick={onPick}>
          여기로 갈래
        </button>
        <button type="button" className="btn w-full" disabled={locked} onClick={handleNext}>
          {info.next}
        </button>
      </div>
    </section>
  )
}
