import { trustHighlights } from '../../config/trust'
import Container from '../Container'
import SectionHeading from '../SectionHeading'

function TrustHighlightsSection() {
  if (trustHighlights.length === 0) return null

  return (
    <section aria-labelledby="trust-heading" className="scroll-mt-24 bg-surface-alt py-section-sm sm:py-section-md lg:py-section-lg" id="trust">
      <Container>
        <div className="flex flex-col gap-6 sm:gap-8">
          <SectionHeading
            align="center"
            eyebrow="Your next steps"
            headingId="trust-heading"
            title="A simple enquiry journey"
          />
          <ol className="grid divide-y divide-border-soft sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {trustHighlights.map((highlight, index) => (
              <li className="flex gap-4 border-border-soft py-4 first:border-t-0 sm:border-t-0 sm:px-6 sm:py-3 sm:first:pl-0 sm:last:pr-0" key={highlight.id}>
                <span aria-hidden="true" className="shrink-0 font-display text-xl leading-tight text-ink-accent">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="text-base font-semibold text-ink">{highlight.title}</h3>
                  <p className="mt-1 text-sm leading-copy text-ink-muted">{highlight.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  )
}

export default TrustHighlightsSection
