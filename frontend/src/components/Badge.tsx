import type { HTMLAttributes } from 'react'

type BadgeVariant = 'neutral' | 'rose'

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant
}

const variantClasses: Record<BadgeVariant, string> = {
  neutral: 'bg-surface text-ink-muted ring-1 ring-inset ring-border-soft',
  rose: 'bg-blush text-ink',
}

function Badge({ className = '', variant = 'neutral', ...props }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-pill px-3 py-1 text-xs font-medium leading-label ${variantClasses[variant]} ${className}`}
      {...props}
    />
  )
}

export default Badge
