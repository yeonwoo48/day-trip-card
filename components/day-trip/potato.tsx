import type { Pose } from '@/lib/memes'
import { cn } from '@/lib/utils'

// 감자 사진 5장. 배경만 지우고 그대로 쓴다. (docs/design.md)
export const POTATOES = {
  plain: { src: '/potato.webp', width: 345, height: 321 }, // 무표정
  heart: { src: '/potato-heart.webp', width: 340, height: 314 }, // 두 팔로 하트
  v: { src: '/potato-v.webp', width: 410, height: 406 }, // 브이
  bat: { src: '/potato-bat.webp', width: 342, height: 279 }, // 화난 얼굴로 방망이
  dizzy: { src: '/potato-dizzy.webp', width: 302, height: 340 }, // 어질어질
}

// 상황마다 쓰는 사진과 자세
const POSES: Record<Pose, { photo: keyof typeof POTATOES; motion?: string }> = {
  first: { photo: 'v', motion: 'potato-hop' },
  swing: { photo: 'bat', motion: 'potato-hop' },
  tilt: { photo: 'plain', motion: '-rotate-12' },
  tired: { photo: 'plain', motion: 'translate-y-1 rotate-[24deg]' },
  dizzy: { photo: 'dizzy', motion: 'potato-dizzy' },
  guard: { photo: 'bat' },
  run: { photo: 'heart', motion: 'rotate-6' },
  fallen: { photo: 'plain', motion: 'rotate-90' },
}

// 장식이다. 화면 읽기 프로그램은 건너뛴다.
export function Potato({ pose, className }: { pose: Pose; className?: string }) {
  const { photo, motion } = POSES[pose]
  return (
    <img
      {...POTATOES[photo]}
      alt=""
      aria-hidden="true"
      draggable={false}
      className={cn('h-auto shrink-0', motion, className)}
    />
  )
}
