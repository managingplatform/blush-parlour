import { businessConfig } from '../../config/business'
import { bridalPackages, type BridalPackage } from '../../config/packages'
import Badge from '../Badge'
import { ButtonLink } from '../Button'
import Container from '../Container'
import SectionHeading from '../SectionHeading'
import Reveal from '../Reveal'
import StudioImage from '../StudioImage'

interface BridalPackagesSectionProps {
  items?: readonly BridalPackage[]
}

function BridalPackagesSection({ items = bridalPackages }: BridalPackagesSectionProps) {
  return (
    <section aria-labelledby="bridal-packages-title" className="theme-gradient-section scroll-mt-24 bg-surface py-section-md lg:py-section-lg" id="bridal-packages">
      <Container>
        <SectionHeading
          description="Three fictional package examples show how inclusions and pricing can be presented clearly."
          eyebrow="Bridal Packages"
          headingId="bridal-packages-title"
          title={businessConfig.sectionHeadings.bridal}
        />

        <div className="mt-9 grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((bridalPackage, index) => (
            <Reveal cardMotion delay={index * 70} key={bridalPackage.id}>
              <article
                aria-labelledby={`package-${bridalPackage.id}`}
                className={`gradient-card flex h-full flex-col overflow-hidden rounded-card bg-canvas ${bridalPackage.featured ? 'ring-2 ring-accent-secondary/70' : 'ring-1 ring-inset ring-border-soft/70'}`}
              >
                {bridalPackage.image ? (
                  <StudioImage
                    aspect="landscape"
                    className="rounded-none"
                    image={bridalPackage.image}
                    sizes="(min-width: 768px) 30vw, 100vw"
                  />
                ) : null}
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  {bridalPackage.featured ? <p className="mb-3 font-display text-xl text-ink-accent">{businessConfig.sectionHeadings.bridalAccent}</p> : null}
                  {bridalPackage.featured ? <Badge className="self-start" variant="accent">Featured package</Badge> : null}
                  <h3 className={`${bridalPackage.featured ? 'mt-4' : ''} text-heading-md text-ink`} id={`package-${bridalPackage.id}`}>
                    {bridalPackage.name}
                  </h3>
                  <p className="mt-3 text-sm leading-copy text-ink-muted">{bridalPackage.description}</p>
                  <p className="mt-5 font-medium text-ink">{bridalPackage.priceLabel}</p>
                  {bridalPackage.duration ? <p className="mt-1 text-sm text-ink-muted">{bridalPackage.duration}</p> : null}
                  <div className="mt-6 border-t border-border-soft pt-5">
                    <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-accent">Included in this example</h4>
                    <ul className="mt-3 space-y-2 text-sm text-ink-muted">
                      {bridalPackage.includedServices.map((service) => (
                        <li className="flex gap-2" key={service}>
                          <span aria-hidden="true" className="text-ink-accent">•</span>
                          <span>{service}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <ButtonLink className="mt-auto w-full pt-3" href="#appointment-enquiry" variant={bridalPackage.featured ? 'primary' : 'outline'}>
                    Ask about this package
                  </ButtonLink>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={180}>
          <p className="mt-5 text-xs leading-copy text-ink-muted">
            Package details and prices are illustrative demo content, not a quotation or service guarantee.
          </p>
        </Reveal>
      </Container>
    </section>
  )
}

export default BridalPackagesSection
