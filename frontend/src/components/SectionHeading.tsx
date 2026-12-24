import type { HTMLAttributes } from 'react'
import Reveal from './Reveal'

type HeadingLevel = 2 | 3
type HeadingAlignment = 'left' | 'center'

interface SectionHeadingProps extends HTMLAttributes<HTMLDivElement> {
  eyebrow?: string
  title: string
  description?: string
  headingId?: string
  level?: HeadingLevel
  align?: HeadingAlignment
  titleLang?: string
}

function SectionHeading({
  align = 'left',
  className = '',
  description,
  eyebrow,
  headingId,
  level = 2,
  titleLang,
  title,
  ...props
}: SectionHeadingProps) {
  const Heading = `h${level}` as const
  const alignment = align === 'center' ? 'mx-auto items-center text-center' : 'items-start text-left'
  return (
    <div {...props}>
      <Reveal className={`flex max-w-2xl flex-col gap-4 ${alignment} ${className}`}>
        <div>
          {eyebrow ? (
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-accent sm:text-sm">
              {eyebrow}
            </p>
          ) : null}
          <Heading className="mt-3 font-display text-heading-lg text-ink" id={headingId} lang={titleLang}>{title}</Heading>
          <span aria-hidden="true" className="section-title-accent" />
        </div>
        {description ? <p className="max-w-prose text-base leading-copy text-ink-muted">{description}</p> : null}
      </Reveal>
    </div>
  )
}

export default SectionHeading
