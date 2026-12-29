import { BATCHIM_MIEUM, BIG_GAJA, RUNNING_POTATO } from '@/lib/ascii'
import type { Course } from '@/lib/courses'
import { DECIDE_TEXT } from '@/lib/memes'
import { AsciiArt } from './ascii-art'
import { CourseCard } from './course-card'

type Props = {
  course: Course
  region: string
  onRestart: () => void
}

export function DecideScreen({ course, region, onRestart }: Props) {
  return (
    <section className="flex flex-col gap-6" aria-labelledby="decide-title">
      <div className="flex justify-center">
        <div className="flex flex-col">
          <AsciiArt art={BIG_GAJA} className="font-bold" />
          <AsciiArt art={BATCHIM_MIEUM} className="mieum-drop font-bold" />
        </div>
      </div>

      <div className="overflow-hidden">
        <AsciiArt art={RUNNING_POTATO} className="run-in mx-auto w-fit" />
      </div>

      <div className="flex flex-col gap-2 text-center">
        <h1 id="decide-title" className="text-3xl font-bold">
          {DECIDE_TEXT.title}
        </h1>
        <p className="leading-relaxed text-pretty">{DECIDE_TEXT.meme}</p>
      </div>

      <CourseCard course={course} region={region} withMapLinks />

      <p className="leading-relaxed text-pretty">{DECIDE_TEXT.notice}</p>

      <button type="button" className="btn btn-primary w-full text-lg" onClick={onRestart}>
        {DECIDE_TEXT.restart}
      </button>
    </section>
  )
}
