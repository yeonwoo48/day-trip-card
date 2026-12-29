'use client'

import { useEffect, useRef, useState } from 'react'
import { RUNNING_POTATO } from '@/lib/ascii'
import { cn } from '@/lib/utils'
import { AsciiArt } from './ascii-art'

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
      <AsciiArt art={RUNNING_POTATO} className={cn('run-in mx-auto w-fit', visible && 'run-in-start')} />
    </div>
  )
}
