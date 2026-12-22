interface LocationCardProps {
  href: string
  locationLabel: string | null
}

function LocationCard({ href, locationLabel }: LocationCardProps) {
  return (
    <a
      className="grid aspect-square w-full max-w-64 grid-rows-[minmax(0,1fr)_auto] overflow-hidden rounded-card border border-inverse-text/25 bg-inverse-text/5 text-inverse-text transition-colors duration-quick hover:border-inverse-text/60 hover:bg-inverse-text/10 focus-visible:outline-inverse-text"
      href={href}
      rel="noopener noreferrer"
      target="_blank"
    >
      <span aria-hidden="true" className="relative block min-h-0 overflow-hidden bg-muted">
        {/* Decorative map illustration. The link opens the configured Google Maps location. */}
        <svg className="h-full w-full" preserveAspectRatio="xMidYMid slice" viewBox="0 0 280 150">
          <g className="fill-accent-secondary/25">
            <path d="M0 0h59l-8 25-51 9zM214 0h66v32l-42 10zM0 108l43-9 19 51H0zM216 104l64-18v64h-46z" />
          </g>
          <g className="stroke-accent-secondary/50" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="12">
            <path d="M-10 48 62 34 97-12M14 160l45-68 48-24 25-78M144 160l-8-49 34-48 41-18 26-55M204 161l-8-52 30-27 66-15" />
            <path d="m-8 91 63-13 41 17 46-9 37-36 40 7 68-17M57 124l42-12 38 15 60-18" />
          </g>
          <g className="stroke-surface" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="8">
            <path d="M-10 48 62 34 97-12M14 160l45-68 48-24 25-78M144 160l-8-49 34-48 41-18 26-55M204 161l-8-52 30-27 66-15" />
            <path d="m-8 91 63-13 41 17 46-9 37-36 40 7 68-17M57 124l42-12 38 15 60-18" />
          </g>
          <ellipse className="fill-ink/20" cx="140" cy="105" rx="17" ry="5" />
          <path className="fill-ink-accent stroke-surface" d="M140 43c-15 0-26 11-26 25 0 19 26 40 26 40s26-21 26-40c0-14-11-25-26-25Z" strokeWidth="3" />
          <circle className="fill-surface" cx="140" cy="68" r="8" />
        </svg>
        <span className="absolute bottom-2 right-2 rounded-pill bg-surface px-2 py-0.5 text-[0.625rem] font-medium text-ink-muted">Map illustration</span>
      </span>
      <span className="flex items-center justify-between gap-2 px-4 py-3">
        <span className="min-w-0">
          <span className="block font-display text-lg leading-tight">{locationLabel || 'Studio location'}</span>
          <span className="mt-1 block text-sm leading-label text-inverse-text/90">Open in Google Maps</span>
          <span className="sr-only"> (opens in a new tab)</span>
        </span>
        <svg aria-hidden="true" className="h-4 w-4 shrink-0 text-inverse-text/90" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8">
          <path d="M13 5h6v6M19 5l-9 9M19 14v5H5V5h5" />
        </svg>
      </span>
    </a>
  )
}

export default LocationCard
