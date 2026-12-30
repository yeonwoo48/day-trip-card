'use client'

import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'
import { Potato } from './potato'

// 작은 휴대폰에서는 카드 아래에 있어 처음에 안 보인다. 스크롤해서 보일 때 한 번 뛰어나온다.
export function RunningPotato() {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setVisible(true)
        observer.disconnect()
      },
      { threshold: 0.5 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className="overflow-hidden">
      <div className={cn('run-in mx-auto flex w-fit items-center', visible && 'run-in-start')}>
        <svg viewBox="0 0 40 60" aria-hidden="true" className="h-15 w-10" stroke="currentColor" strokeWidth="4" strokeLinecap="round">
          <path d="M14 10H34M4 30H30M14 50H34" />
        </svg>
        <Potato pose="run" className="m-3 w-36" />
      </div>
    </div>
  )
}
