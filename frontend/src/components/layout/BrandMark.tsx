import { businessConfig } from '../../config/business'

interface BrandMarkProps {
  compact?: boolean
  tone?: 'default' | 'inverse'
}

function BrandMark({ compact = false, tone = 'default' }: BrandMarkProps) {
  const textColor = tone === 'inverse' ? 'text-action-text' : 'text-ink'
  const subtitleColor = tone === 'inverse' ? 'text-action-text/70' : 'text-ink-muted'

  return (
    <span className="inline-flex flex-col leading-none">
      <span className={`font-display text-xl font-medium tracking-[0.12em] sm:text-2xl ${textColor}`}>
        {businessConfig.brandText}
      </span>
      {!compact ? (
        <span className={`mt-1 text-[0.625rem] font-semibold uppercase tracking-[0.19em] ${subtitleColor}`}>
          {businessConfig.category}
        </span>
      ) : null}
    </span>
  )
}

export default BrandMark
