import { BATCHIM_MIEUM, BIG_GAJA } from '@/lib/ascii'
import type { Course } from '@/lib/courses'
import { DECIDE_TEXT } from '@/lib/memes'
import { AsciiArt } from './ascii-art'
import { CourseCard } from './course-card'
import { RunningPotato } from './running-potato'

type Props = {
  course: Course
  onRestart: () => void
}

export function DecideScreen({ course, onRestart }: Props) {
  return (
    <section className="flex flex-col gap-4 pb-8" aria-labelledby="decide-title">
      {/* ㅁ이 떨어지고 나면 그 자리에 제목이 나타난다. */}
      <div className="scene overflow-hidden">
        <div className="relative">
          <AsciiArt art={BIG_GAJA} className="font-bold" />
          <AsciiArt art={BATCHIM_MIEUM} className="mieum-drop absolute font-bold" />
          <h1
            id="decide-title"
            className="after-mieum flex h-[calc(var(--ascii-size)*3.6)] items-end justify-center text-2xl leading-[33px] font-bold"
          >
            {DECIDE_TEXT.title}
          </h1>
        </div>
      </div>

      <CourseCard course={course} withMapLinks />

      <p className="text-center text-[15px] leading-[23px] font-medium text-pretty">{DECIDE_TEXT.notice}</p>

      <RunningPotato />

      <p className="text-center text-[15px] leading-[23px] font-medium text-pretty">{DECIDE_TEXT.meme}</p>

      <button type="button" className="btn w-full" onClick={onRestart}>
        {DECIDE_TEXT.restart}
      </button>
    </section>
  )
}
