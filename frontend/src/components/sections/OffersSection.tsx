import { offers, type SalonOffer } from '../../config/offers'
import { services } from '../../config/services'
import Badge from '../Badge'
import Container from '../Container'
import Reveal from '../Reveal'
import SectionHeading from '../SectionHeading'

interface OffersSectionProps {
  items?: readonly SalonOffer[]
}

const dateFormatter = new Intl.DateTimeFormat('en-IN', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
})

function formatValidityDate(value: string) {
  const date = new Date(`${value}T00:00:00Z`)
  return Number.isNaN(date.getTime()) ? null : dateFormatter.format(date)
}

function OffersSection({ items = offers }: OffersSectionProps) {
  if (items.length === 0) return null

  return (
    <section aria-labelledby="offers-title" className="theme-gradient-section-alt scroll-mt-24 py-section-md lg:py-section-lg" id="offers">
      <Container>
        <SectionHeading
          description="A sample of how a studio may share a considered extra. This offer is illustrative and inactive."
          eyebrow="A little something extra"
          headingId="offers-title"
          title="Thoughtful touches"
        />
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {items.map((offer, index) => {
            const validityDate = offer.validUntil ? formatValidityDate(offer.validUntil) : null
            const applicableServiceNames = offer.applicableServiceIds
              .map((serviceId) => services.find((service) => service.id === serviceId)?.name)
              .filter((name): name is string => Boolean(name))
            return (
              <Reveal cardMotion delay={index * 100} key={offer.id}>
                <article className="gradient-card h-full rounded-card bg-surface-alt p-5 ring-1 ring-inset ring-border-soft/70 sm:p-7">
                  <Badge variant="neutral">Illustrative demo offer</Badge>
                  <h3 className="mt-4 text-heading-md text-ink">{offer.title}</h3>
                  <p className="mt-3 leading-copy text-ink-muted">{offer.description}</p>
                  {validityDate ? <p className="mt-4 text-sm font-medium text-ink">Demo validity: {validityDate}</p> : null}
                  <p className="mt-5 text-xs font-semibold uppercase tracking-[0.12em] text-ink-accent">Applies to</p>
                  <p className="mt-1 text-sm text-ink-muted">{applicableServiceNames.join(', ') || 'No services specified'}</p>
                  <ul className="mt-4 space-y-2 border-t border-border-soft pt-4 text-sm leading-copy text-ink-muted">
                    {offer.terms.map((term) => <li key={term}>{term}</li>)}
                  </ul>
                </article>
              </Reveal>
            )
          })}
        </div>
      </Container>
    </section>
  )
}

export default OffersSection
