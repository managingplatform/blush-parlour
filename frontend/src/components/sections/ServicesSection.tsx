import { useState } from 'react'
import { businessConfig } from '../../config/business'
import { services, type SalonService, type ServiceCategory } from '../../config/services'
import Button, { ButtonLink } from '../Button'
import Container from '../Container'
import Reveal from '../Reveal'
import SectionHeading from '../SectionHeading'
import ServiceCard from './ServiceCard'

interface ServicesSectionProps {
  items?: readonly SalonService[]
}

function ServicesSection({ items = services }: ServicesSectionProps) {
  const featuredServices = items.filter((service) => service.featured && service.available).slice(0, 3)
  const [activeCategory, setActiveCategory] = useState<ServiceCategory | 'All'>('All')
  const categories: Array<ServiceCategory | 'All'> = ['All', ...new Set(featuredServices.map((service) => service.category))]
  const visibleServices = activeCategory === 'All'
    ? featuredServices
    : featuredServices.filter((service) => service.category === activeCategory)

  return (
    <section aria-labelledby="services-title" className="theme-gradient-section-alt scroll-mt-24 py-section-md lg:py-section-lg" id="services">
      <Container>
        <SectionHeading
          description="Explore illustrative services and sample pricing. A real salon can replace this content through the shared configuration."
          eyebrow="Our Services"
          headingId="services-title"
          title={businessConfig.sectionHeadings.services}
        />

        {categories.length > 1 ? (
          <Reveal className="mt-8" delay={90}>
            <div aria-label="Filter services by category" className="flex flex-wrap gap-2" role="group">
              {categories.map((category) => (
                <Button
                  aria-pressed={activeCategory === category}
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  size="sm"
                  variant={activeCategory === category ? 'secondary' : 'outline'}
                >
                  {category}
                </Button>
              ))}
            </div>
          </Reveal>
        ) : null}
        <p aria-live="polite" className="sr-only">{visibleServices.length} services shown for {activeCategory}.</p>
        <div className="mt-8" id="service-list">
          {visibleServices.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
              {visibleServices.map((service, index) => (
                <Reveal cardMotion delay={index * 70} key={service.id}>
                  <ServiceCard service={service} />
                </Reveal>
              ))}
            </div>
          ) : (
            <Reveal>
              <p className="rounded-card bg-surface px-6 py-10 text-center text-ink-muted ring-1 ring-inset ring-border-soft">
                No featured services are listed in this category yet.
              </p>
            </Reveal>
          )}
        </div>

        <Reveal delay={120}>
          <div className="gradient-card mt-9 flex flex-col items-start justify-between gap-4 rounded-card bg-surface-alt p-5 ring-1 ring-inset ring-border-soft/70 sm:flex-row sm:items-center sm:p-6">
            <div>
              <h3 className="font-display text-heading-md text-ink">Looking for something specific?</h3>
              <p className="mt-2 text-sm leading-copy text-ink-muted">Ask the studio about other services or a suitable package.</p>
            </div>
            <ButtonLink className="w-full sm:w-auto" href="#appointment-enquiry" variant="outline">Enquire about services</ButtonLink>
          </div>
        </Reveal>

        <Reveal delay={170}>
          <p className="mt-5 text-xs leading-copy text-ink-muted">
            All prices, durations, and descriptions are illustrative demo content and should be confirmed by a real business before publication.
          </p>
        </Reveal>
      </Container>
    </section>
  )
}

export default ServicesSection
