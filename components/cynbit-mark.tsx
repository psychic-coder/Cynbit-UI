import { cn } from '@/lib/utils'

export function CynbitMark({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 32 32" className={cn('size-8 shrink-0', className)}>
      <rect width="32" height="32" rx="8" className="fill-primary" />
      <path
        d="M21.36 11.5A7 7 0 1 0 21.36 20.5"
        fill="none"
        strokeWidth="3.5"
        strokeLinecap="round"
        className="stroke-background"
      />
      <circle cx="24" cy="8" r="2.5" className="fill-gold" />
    </svg>
  )
}
