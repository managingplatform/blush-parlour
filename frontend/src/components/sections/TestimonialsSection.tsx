import { testimonials } from '../../config/testimonials'
import { businessConfig } from '../../config/business'
import Container from '../Container'
import Reveal from '../Reveal'
import SectionHeading from '../SectionHeading'

function TestimonialsSection() {
  if (testimonials.length === 0) return null

  return (
    <section aria-labelledby="testimonials-heading" className="theme-gradient-section-alt scroll-mt-24 bg-canvas py-section-sm sm:py-section-md lg:py-section-lg" id="testimonials">
      <Container>
        <div className="flex flex-col gap-8 sm:gap-10">
          <SectionHeading
            align="center"
            description="Fictional sample feedback for layout demonstration only; these are not real client reviews."
            eyebrow="Client Reviews"
            headingId="testimonials-heading"
            title={businessConfig.sectionHeadings.reviews}
          />
          <ul className="grid gap-5 md:grid-cols-3 md:gap-6">
            {testimonials.map((testimonial, index) => (
              <li key={testimonial.id}>
                <Reveal cardMotion className="h-full" delay={index * 60}>
                <article className="gradient-card flex h-full flex-col rounded-card border border-border-soft bg-surface p-5 sm:p-7 lg:p-8">
                <blockquote className="flex-1 text-base leading-copy text-ink">“{testimonial.quote}”</blockquote>
                <div className="mt-5 border-t border-border-soft pt-4 sm:mt-6 sm:pt-5">
                  <p className="font-semibold text-ink">{testimonial.name}</p>
                  <p className="mt-1 text-sm text-ink-muted">{testimonial.service}</p>
                  {testimonial.date ? <p className="mt-1 text-xs text-ink-muted">{testimonial.date}</p> : null}
                  {testimonial.rating ? <p className="mt-1 text-xs text-ink-muted">{testimonial.rating} out of 5</p> : null}
                </div>
                </article>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  )
}

export default TestimonialsSection
