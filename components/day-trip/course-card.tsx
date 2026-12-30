import { type Course, formatCost, mapSearchUrl } from '@/lib/courses'
import { cn } from '@/lib/utils'

type Props = {
  course: Course
  compact?: boolean
  withMapLinks?: boolean
  className?: string
}

export function CourseCard({ course, compact = false, withMapLinks = false, className }: Props) {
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
      <span className="flex flex-col gap-1">
        <Title className={cn('font-bold text-balance', compact ? 'text-[15px] leading-snug' : 'text-xl leading-snug')}>
          {course.title}
        </Title>
        {course.source === 'ai' && <span className={compact ? undefined : 'text-sm'}>AI가 묶은 코스</span>}
      </span>

      <List className={cn('flex flex-col', compact ? 'gap-0.5' : 'gap-2 border-y-2 border-foreground py-3')}>
        {course.places.map((place, i) => (
          <Item key={place} className="flex items-center justify-between gap-2">
            <span className={cn('min-w-0 font-bold', withMapLinks && 'leading-snug')}>
              {i + 1}. {place}
            </span>
            {withMapLinks && (
              <a
                href={mapSearchUrl(course.area, place)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${place} 네이버 지도에서 확인 (새 창)`}
                className="inline-flex min-h-11 shrink-0 items-center border-2 border-foreground px-2 text-base underline underline-offset-4"
              >
                지도에서 확인
              </a>
            )}
          </Item>
        ))}
      </List>

      <span className="flex flex-col">
        <span className="font-bold">1인 예상 비용</span>
        <span>{formatCost(course.cost)}</span>
      </span>
    </Root>
  )
}
