import type { SalonService } from '../../config/services'
import Badge from '../Badge'
import StudioImage from '../StudioImage'

const currencyFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})

function getPriceLabel(service: SalonService) {
  if (service.pricingType === 'consultation') return 'Consultation required'
  if (service.price === undefined) return 'Price on enquiry'

  const price = currencyFormatter.format(service.price)
  return service.pricingType === 'startingAt' ? `Starting from ${price}` : price
}

function formatDuration(minutes: number) {
  const hours = Math.floor(minutes / 60)
  const remainder = minutes % 60
  if (hours === 0) return `${remainder} min`
  if (remainder === 0) return `${hours} hr`
  return `${hours} hr ${remainder} min`
}

function ServiceCard({ service }: { service: SalonService }) {
  const headingId = `service-${service.id}`

  return (
    <article
      aria-labelledby={headingId}
      className="gradient-card flex h-full flex-col overflow-hidden rounded-card bg-surface ring-1 ring-inset ring-border-soft/70"
    >
      {service.image ? (
        <StudioImage
          aspect="landscape"
          className="rounded-none"
          image={service.image}
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
        />
      ) : null}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-accent">{service.category}</p>
          {service.featured ? <Badge variant="accent">Featured</Badge> : null}
        </div>
        <h3 className="mt-3 text-heading-md text-ink" id={headingId}>{service.name}</h3>
        <p className="mt-3 text-sm leading-copy text-ink-muted">{service.description}</p>
        <div className="mt-auto flex flex-wrap items-end justify-between gap-3 pt-6">
          <p className="font-medium text-ink">{getPriceLabel(service)}</p>
          {service.durationMinutes ? (
            <p className="text-sm text-ink-muted">{formatDuration(service.durationMinutes)}</p>
          ) : null}
        </div>
        {!service.available ? (
          <p className="mt-3 text-sm font-medium text-ink-accent">Temporarily unavailable</p>
        ) : null}
      </div>
    </article>
  )
}

export default ServiceCard
