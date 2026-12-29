import { BATCHIM_MIEUM, BIG_GAJA } from '@/lib/ascii'
import type { Course } from '@/lib/courses'
import { DECIDE_TEXT } from '@/lib/memes'
import { AsciiArt } from './ascii-art'
import { CourseCard } from './course-card'
import { RunningPotato } from './running-potato'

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

      <h1 id="decide-title" className="text-center text-3xl font-bold">
        {DECIDE_TEXT.title}
      </h1>

      <CourseCard course={course} region={region} withMapLinks />

      <p className="leading-relaxed text-pretty">{DECIDE_TEXT.notice}</p>

      <RunningPotato />

      <p className="text-center leading-relaxed text-pretty">{DECIDE_TEXT.meme}</p>

      <button type="button" className="btn btn-primary w-full text-lg" onClick={onRestart}>
        {DECIDE_TEXT.restart}
      </button>
    </section>
  )
}
