'use client'

import { useState } from 'react'
import { COURSES, shuffledCourseOrder } from '@/lib/courses'
import type { Mood } from '@/lib/memes'
import { PickScreen, type Companion } from './pick-screen'
import { ShuffleScreen } from './shuffle-screen'
import { CardScreen } from './card-screen'
import { CollectScreen } from './collect-screen'
import { DecideScreen } from './decide-screen'
import { FailScreen } from './fail-screen'

export type Screen = 'pick' | 'shuffle' | 'card' | 'collect' | 'decide' | 'fail'

export function DayTripApp({ initialScreen }: { initialScreen: Screen }) {
  const [screen, setScreen] = useState<Screen>(initialScreen)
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

  const restart = () => {
    setRegion('')
    setMood(null)
    setCompanion(null)
    setSeenCount(1)
    setChosen(null)
    goTo('pick')
  }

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
          onSubmit={startShuffle}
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
