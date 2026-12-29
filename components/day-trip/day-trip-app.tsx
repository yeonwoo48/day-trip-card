'use client'

import { useEffect, useState } from 'react'
import { COURSES, shuffledCourseOrder } from '@/lib/courses'
import type { Mood } from '@/lib/memes'
import { PickScreen, type Companion } from './pick-screen'
import { ShuffleScreen } from './shuffle-screen'
import { CardScreen } from './card-screen'
import { CollectScreen } from './collect-screen'
import { DecideScreen } from './decide-screen'
import { FailScreen } from './fail-screen'

type Screen = 'pick' | 'shuffle' | 'card' | 'collect' | 'decide' | 'fail'

export function DayTripApp() {
  const [screen, setScreen] = useState<Screen>('pick')
  const [region, setRegion] = useState('')
  const [mood, setMood] = useState<Mood | null>(null)
  const [companion, setCompanion] = useState<Companion | null>(null)
  const [order, setOrder] = useState<number[]>(() => COURSES.map((_, i) => i))
  const [seenCount, setSeenCount] = useState(1)
  const [chosen, setChosen] = useState<number | null>(null)

  const regionLabel = region || '서울'
  const seenCourses = order.slice(0, seenCount).map((i) => COURSES[i])

  const goTo = (next: Screen) => {
    setScreen(next)
    window.scrollTo({ top: 0 })
  }

  const startShuffle = () => {
    setOrder(shuffledCourseOrder())
    setSeenCount(1)
    setChosen(null)
    goTo('shuffle')
  }

  const reset = () => {
    setRegion('')
    setMood(null)
    setCompanion(null)
    setSeenCount(1)
    setChosen(null)
    goTo('pick')
  }

  // 뽑을 때 방문 기록을 1칸 쌓아, 화면 2~4에서 뒤로 가기를 누르면
  // 서비스 밖으로 나가지 않고 화면 1로 가게 한다. (PRD R28)
  const submitPick = () => {
    window.history.pushState(null, '')
    startShuffle()
  }

  // 쌓아 둔 기록까지 되돌린다. 초기화는 popstate에서 한다.
  const restart = () => window.history.back()

  useEffect(() => {
    window.history.scrollRestoration = 'manual'
    window.addEventListener('popstate', reset)
    return () => window.removeEventListener('popstate', reset)
  }, [])

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-[430px] flex-col overflow-x-hidden px-4 py-8">
      {screen === 'pick' && (
        <PickScreen
          region={region}
          mood={mood}
          companion={companion}
          onRegion={setRegion}
          onMood={setMood}
          onCompanion={setCompanion}
          onSubmit={submitPick}
        />
      )}
      {screen === 'shuffle' && <ShuffleScreen onDone={() => goTo('card')} />}
      {screen === 'card' && (
        <CardScreen
          step={seenCount - 1}
          course={seenCourses[seenCount - 1]}
          region={regionLabel}
          onPick={() => {
            setChosen(order[seenCount - 1])
            goTo('decide')
          }}
          onNext={() => {
            if (seenCount >= COURSES.length) goTo('collect')
            else setSeenCount((n) => n + 1)
          }}
        />
      )}
      {screen === 'collect' && (
        <CollectScreen
          courses={seenCourses}
          region={regionLabel}
          onPick={(index) => {
            setChosen(order[index])
            goTo('decide')
          }}
        />
      )}
      {screen === 'decide' && chosen !== null && (
        <DecideScreen course={COURSES[chosen]} region={regionLabel} onRestart={restart} />
      )}
      {screen === 'fail' && <FailScreen onRetry={startShuffle} onRestart={restart} />}
    </main>
  )
}
