'use client'

import { useEffect, useRef, useState } from 'react'
import type { Companion, Course } from '@/lib/courses'
import type { Mood } from '@/lib/memes'
import { requestCourses } from '@/lib/request-courses'
import { PickScreen } from './pick-screen'
import { ShuffleScreen } from './shuffle-screen'
import { CardScreen } from './card-screen'
import { CollectScreen } from './collect-screen'
import { DecideScreen } from './decide-screen'
import { FailScreen } from './fail-screen'
import { POTATOES } from './potato'

const MIN_SHUFFLE_MS = 1000

type Screen = 'pick' | 'shuffle' | 'card' | 'collect' | 'decide' | 'fail'

export function DayTripApp() {
  const [screen, setScreen] = useState<Screen>('pick')
  const [region, setRegion] = useState('')
  const [mood, setMood] = useState<Mood | null>(null)
  const [companion, setCompanion] = useState<Companion | null>(null)
  const [courses, setCourses] = useState<Course[]>([])
  const [seenCount, setSeenCount] = useState(1)
  const [chosen, setChosen] = useState<Course | null>(null)
  // 뒤로 가기로 취소된 뽑기의 결과가 늦게 와도 무시하려고 센다.
  const drawId = useRef(0)

  const seenCourses = courses.slice(0, seenCount)

  const goTo = (next: Screen) => {
    setScreen(next)
    window.scrollTo({ top: 0 })
  }

  const startShuffle = async () => {
    if (!mood || !companion) return
    const id = ++drawId.current
    setSeenCount(1)
    setChosen(null)
    goTo('shuffle')

    // 답이 빨리 와도 섞는 화면을 최소 1초는 보여 준다. (PRD R6)
    const [drawn] = await Promise.all([
      requestCourses(region, mood, companion),
      new Promise((resolve) => window.setTimeout(resolve, MIN_SHUFFLE_MS)),
    ])
    if (id !== drawId.current) return

    setCourses(drawn ?? [])
    goTo(drawn ? 'card' : 'fail')
  }

  const reset = () => {
    drawId.current++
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

  // 화면이 바뀔 때 감자가 늦게 나타나지 않게 미리 받아 둔다.
  useEffect(() => {
    for (const { src } of Object.values(POTATOES)) new Image().src = src
  }, [])

  useEffect(() => {
    window.history.scrollRestoration = 'manual'
    window.addEventListener('popstate', reset)
    return () => window.removeEventListener('popstate', reset)
  }, [])

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-[430px] flex-col overflow-x-clip px-5 pt-6">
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
      {screen === 'shuffle' && <ShuffleScreen />}
      {screen === 'card' && (
        <CardScreen
          step={seenCount - 1}
          course={seenCourses[seenCount - 1]}
          onPick={() => {
            setChosen(seenCourses[seenCount - 1])
            goTo('decide')
          }}
          onNext={() => {
            if (seenCount >= courses.length) goTo('collect')
            else setSeenCount((n) => n + 1)
          }}
        />
      )}
      {screen === 'collect' && (
        <CollectScreen
          courses={seenCourses}
          onPick={(index) => {
            setChosen(seenCourses[index])
            goTo('decide')
          }}
        />
      )}
      {screen === 'decide' && chosen && (
        <DecideScreen course={chosen} onRestart={restart} />
      )}
      {screen === 'fail' && <FailScreen onRetry={startShuffle} onRestart={restart} />}
    </main>
  )
}
