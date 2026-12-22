import { useMemo, useState } from 'react'
import { serviceCategories, services, type ServiceFilter, type SalonService } from '../../config/services'
import { ButtonLink } from '../Button'
import Container from '../Container'
import SectionHeading from '../SectionHeading'
import ServiceCard from './ServiceCard'

interface ServicesSectionProps {
  items?: readonly SalonService[]
}

function ServicesSection({ items = services }: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceFilter>('All')
  const filteredServices = useMemo(
    () => activeCategory === 'All' ? items : items.filter((service) => service.category === activeCategory),
    [activeCategory, items],
  )

  return (
    <section aria-labelledby="services-title" className="scroll-mt-24 py-section-md lg:py-section-lg" id="services">
      <Container>
        <SectionHeading
          description="Explore illustrative services and sample pricing. A real salon can replace this content through the shared configuration."
          eyebrow="The service edit"
          headingId="services-title"
          title="Care, styled around you"
        />

        <div aria-label="Filter services by category" className="mt-8 flex flex-wrap gap-2" role="group">
          {serviceCategories.map((category) => {
            const selected = activeCategory === category
            return (
              <button
                aria-pressed={selected}
                className={`min-h-11 rounded-pill px-4 text-sm font-medium transition-colors duration-quick focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-focus ${selected ? 'bg-action text-action-text' : 'bg-surface text-ink ring-1 ring-inset ring-border-soft hover:bg-surface-alt'}`}
                key={category}
                onClick={() => setActiveCategory(category)}
                type="button"
              >
                {category}
              </button>
            )
          })}
        </div>

        <p aria-live="polite" className="sr-only">
          {filteredServices.length} services shown for {activeCategory}.
        </p>
        <div className="mt-7" id="service-list">
          {filteredServices.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
              {filteredServices.map((service) => <ServiceCard key={service.id} service={service} />)}
            </div>
          ) : (
            <p className="rounded-card bg-surface px-6 py-10 text-center text-ink-muted ring-1 ring-inset ring-border-soft">
              No services are currently listed in this category.
            </p>
          )}
        </div>

        <div className="mt-9 flex flex-col items-start justify-between gap-4 rounded-card bg-surface-alt p-5 sm:flex-row sm:items-center sm:p-6">
          <div>
            <h3 className="font-display text-heading-md text-ink">Looking for something specific?</h3>
            <p className="mt-2 text-sm leading-copy text-ink-muted">Ask the studio about a service or a suitable package.</p>
          </div>
          <ButtonLink className="w-full sm:w-auto" href="#appointment-enquiry" variant="outline">Enquire about services</ButtonLink>
        </div>

        <p className="mt-5 text-xs leading-copy text-ink-muted">
          All prices, durations, and descriptions are illustrative demo content and should be confirmed by a real business before publication.
        </p>
      </Container>
    </section>
  )
}

export default ServicesSection
