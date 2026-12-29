import type { Course } from '@/lib/courses'
import { COLLECT_TEXT } from '@/lib/memes'
import { CourseCard } from './course-card'

type Props = {
  courses: Course[]
  region: string
  onPick: (index: number) => void
}

export function CollectScreen({ courses, region, onPick }: Props) {
  return (
    <section className="flex flex-col gap-6" aria-labelledby="collect-title">
      <div className="flex flex-col gap-2 text-center">
        <h1 id="collect-title" className="text-2xl font-bold">
          {COLLECT_TEXT.title}
        </h1>
        <p className="whitespace-pre">{COLLECT_TEXT.line}</p>
      </div>

      <ul className="grid grid-cols-2 gap-2">
        {courses.map((course, i) => (
          <li key={course.id} className="flex">
            <button
              type="button"
              onClick={() => onPick(i)}
              aria-label={`${course.name} 고르기`}
              className="flex w-full cursor-pointer active:translate-y-px"
            >
              <CourseCard course={course} region={region} compact className="w-full" />
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}
