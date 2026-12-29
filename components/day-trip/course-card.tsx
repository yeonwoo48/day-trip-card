import { type Course, formatCost, formatTravel } from '@/lib/courses'
import { cn } from '@/lib/utils'

type Props = {
  course: Course
  region: string
  compact?: boolean
  withMapLinks?: boolean
  className?: string
}

export function CourseCard({ course, region, compact = false, withMapLinks = false, className }: Props) {
  const Root = compact ? 'span' : 'article'
  const Title = compact ? 'span' : 'h2'
  const List = compact ? 'span' : 'ol'
  const Item = compact ? 'span' : 'li'

  return (
    <Root
      className={cn(
        'flex flex-col border-2 border-foreground bg-background text-left text-foreground',
        compact ? 'gap-2 p-2.5 text-[13px] leading-snug' : 'gap-4 p-4 text-base leading-relaxed',
        className,
      )}
    >
      <Title className={cn('font-bold text-balance', compact ? 'text-[15px] leading-snug' : 'text-xl leading-snug')}>
        {course.name}
      </Title>

      <List className={cn('flex flex-col', compact ? 'gap-0.5' : 'gap-2 border-y-2 border-foreground py-3')}>
        {course.places.map((place, i) => (
          <Item key={place} className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
            <span className="font-bold">
              {i + 1}. {place}
            </span>
            {withMapLinks && (
              <a
                href={`https://map.kakao.com/link/search/${encodeURIComponent(place)}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${place} 지도에서 확인 (새 창)`}
                className="inline-flex min-h-11 items-center border-2 border-foreground px-2 text-base underline underline-offset-4"
              >
                지도에서 확인
              </a>
            )}
          </Item>
        ))}
      </List>

      <span className="flex flex-col gap-1.5">
        <span className="flex flex-col">
          <span className="font-bold">이동시간</span>
          <span>{formatTravel(course.minutes, region)}</span>
        </span>
        <span className="flex flex-col">
          <span className="font-bold">1인 예상 비용</span>
          <span>{formatCost(course.cost)}</span>
        </span>
      </span>
    </Root>
  )
}
