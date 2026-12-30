import type { Pose } from '@/lib/memes'
import { cn } from '@/lib/utils'

export const POTATO_SRC = '/potato.webp' // 무표정
export const HAPPY_POTATO_SRC = '/potato-heart.webp' // 웃으며 두 팔로 하트

// 감자 사진은 2장이다. 나머지는 자세와 움직임으로 상황을 보여 준다. (docs/design.md)
const POSES: Record<Pose, string> = {
  happy: 'potato-hop',
  tilt: '-rotate-12',
  tired: 'translate-y-1 rotate-[24deg]',
  dizzy: 'potato-dizzy',
  ready: 'scale-105',
  run: 'rotate-6',
  fallen: 'rotate-90',
}
const HAPPY_POSES: Pose[] = ['happy', 'run']

// 장식이다. 화면 읽기 프로그램은 건너뛴다.
export function Potato({ pose, className }: { pose: Pose; className?: string }) {
  const happy = HAPPY_POSES.includes(pose)
  return (
    <img
      src={happy ? HAPPY_POTATO_SRC : POTATO_SRC}
      alt=""
      aria-hidden="true"
      width={happy ? 340 : 345}
      height={happy ? 314 : 321}
      draggable={false}
      className={cn('h-auto shrink-0', POSES[pose], className)}
    />
  )
}
