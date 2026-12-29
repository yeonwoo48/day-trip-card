import { cn } from '@/lib/utils'

export function AsciiArt({ art, className }: { art: string; className?: string }) {
  return (
    <pre aria-hidden="true" className={cn('ascii', className)}>
      {art}
    </pre>
  )
}
