import type { HTMLAttributes } from 'react'

type HeadingLevel = 2 | 3
type HeadingAlignment = 'left' | 'center'

interface SectionHeadingProps extends HTMLAttributes<HTMLDivElement> {
  eyebrow?: string
  title: string
  description?: string
  headingId?: string
  level?: HeadingLevel
  align?: HeadingAlignment
}

function SectionHeading({
  align = 'left',
  className = '',
  description,
  eyebrow,
  headingId,
  level = 2,
  title,
  ...props
}: SectionHeadingProps) {
  const Heading = `h${level}` as const
  const alignment = align === 'center' ? 'mx-auto items-center text-center' : 'items-start text-left'

  return (
    <div className={`flex max-w-2xl flex-col gap-4 ${alignment} ${className}`} {...props}>
      {eyebrow ? (
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-accent sm:text-sm">
          {eyebrow}
        </p>
      ) : null}
      <Heading className="text-heading-lg text-ink" id={headingId}>{title}</Heading>
      {description ? <p className="max-w-prose text-base leading-copy text-ink-muted">{description}</p> : null}
    </div>
  )
}

export default SectionHeading
