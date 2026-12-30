import type { Course } from '@/lib/courses'
import { COLLECT_TEXT } from '@/lib/memes'
import { CourseCard } from './course-card'
import { Potato } from './potato'

type Props = {
  courses: Course[]
  onPick: (index: number) => void
}

export function CollectScreen({ courses, onPick }: Props) {
  return (
    <section className="flex flex-col gap-6 pb-8" aria-labelledby="collect-title">
      <div className="flex flex-col gap-3">
        <h1 id="collect-title" className="text-2xl leading-[33px] font-bold">
          {COLLECT_TEXT.title}
        </h1>
        <div className="flex items-center gap-3">
          <Potato pose="ready" className="w-16" />
          <p className="bubble">{COLLECT_TEXT.line}</p>
        </div>
      </div>

      <ul className="grid grid-cols-2 gap-2.5">
        {courses.map((course, i) => (
          <li key={i} className="flex">
            <button
              type="button"
              onClick={() => onPick(i)}
              aria-label={`${course.title} 고르기`}
              className="pressable flex w-full cursor-pointer rounded-2xl"
            >
              <CourseCard course={course} compact className="w-full" />
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}
