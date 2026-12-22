import { businessConfig } from '../../config/business'

interface BrandMarkProps {
  compact?: boolean
  compactOnNarrow?: boolean
  tone?: 'default' | 'inverse'
}

function BrandMark({ compact = false, compactOnNarrow = false, tone = 'default' }: BrandMarkProps) {
  const textColor = tone === 'inverse' ? 'text-inverse-text' : 'text-ink'
  const subtitleColor = tone === 'inverse' ? 'text-inverse-text/85' : 'text-ink-muted'

  return (
    <span className="inline-flex flex-col leading-none">
      <span className={`font-display text-xl font-medium tracking-[0.12em] sm:text-2xl ${textColor}`}>
        {businessConfig.brandText}
      </span>
      {!compact ? (
        <span className={`mt-1 text-[0.625rem] font-semibold uppercase tracking-[0.19em] ${compactOnNarrow ? 'max-[439px]:hidden' : ''} ${subtitleColor}`}>
          {businessConfig.category}
        </span>
      ) : null}
    </span>
  )
}

export default BrandMark
