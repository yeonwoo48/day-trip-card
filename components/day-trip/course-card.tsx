import { type Course, formatCost, mapSearchUrl } from '@/lib/courses'
import { cn } from '@/lib/utils'

type Props = {
  course: Course
  compact?: boolean
  withMapLinks?: boolean
  flip?: boolean
  className?: string
}

export function CourseCard({ course, compact = false, withMapLinks = false, flip = false, className }: Props) {
  const Root = compact ? 'span' : 'article'
  const Title = compact ? 'span' : 'h2'
  const List = compact ? 'span' : 'ol'
  const Item = compact ? 'span' : 'li'
  const [amount, note] = formatCost(course.cost).split(' (')

  return (
    <Root
      className={cn(
        'course-card flex flex-col text-left',
        compact ? 'gap-3 rounded-2xl p-3 text-[13px] leading-[19px]' : 'gap-4 rounded-3xl p-5',
        flip && 'card-flip',
        className,
      )}
    >
      <span className="flex flex-col items-start gap-1.5">
        <Title className={cn('font-bold text-balance', compact ? 'text-base leading-snug' : 'text-[22px] leading-[31px]')}>
          {course.title}
        </Title>
        {course.source === 'ai' && (
          <span className={cn('rounded-lg bg-accent-soft text-[13px] leading-[19px] font-semibold', compact ? 'px-1.5' : 'px-2 py-0.5')}>
            AI가 묶은 코스
          </span>
        )}
      </span>

      <List className={cn('flex flex-col', compact ? 'gap-1' : withMapLinks ? 'gap-2' : 'gap-3')}>
        {course.places.map((place, i) => (
          <Item key={place} className={cn('flex gap-2', compact ? 'items-start' : withMapLinks ? 'items-center' : 'items-center gap-3')}>
            <span
              className={cn(
                'flex shrink-0 items-center justify-center font-bold',
                compact ? 'text-muted' : 'size-7 rounded-full bg-accent text-[15px]',
              )}
            >
              {i + 1}
            </span>
            <span className={cn('min-w-0 flex-1 leading-snug font-semibold', withMapLinks && 'text-base max-[359px]:text-[15px]')}>{place}</span>
            {withMapLinks && (
              <a
                href={mapSearchUrl(course.area, place)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${place} 네이버 지도에서 확인 (새 창)`}
                className="btn btn-map shrink-0 max-[359px]:px-2 max-[359px]:text-[13px]"
              >
                지도에서 확인
              </a>
            )}
          </Item>
        ))}
      </List>

      <span className={cn('mt-auto flex flex-col border-t', compact ? 'pt-2.5' : 'pt-4')}>
        <span className="text-[13px] leading-[19px] text-muted">1인 예상 비용</span>
        <span className={compact ? 'font-semibold' : 'text-[15px] leading-[23px] font-semibold'}>
          {amount} <span className="inline-block">({note}</span>
        </span>
      </span>

      {flip && (
        <span aria-hidden="true" className="card-back">
          ?
        </span>
      )}
    </Root>
  )
}
