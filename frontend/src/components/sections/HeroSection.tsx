import { businessConfig } from '../../config/business'
import { demoImages } from '../../config/images'
import Badge from '../Badge'
import { ButtonLink } from '../Button'
import Container from '../Container'
import StudioImage from '../StudioImage'

function HeroSection() {
  return (
    <section aria-labelledby="hero-title" className="scroll-mt-24 overflow-hidden" id="home">
      <Container className="grid items-center gap-10 py-section-md md:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:py-section-lg">
        <div className="flex flex-col items-start">
          <Badge className="mb-6" variant="accent">
            A fictional studio concept
          </Badge>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-ink-accent">
            {businessConfig.category}
          </p>
          <h1 className="max-w-[12ch] text-display-xl text-ink max-[22rem]:text-[2.75rem]" id="hero-title">
            {businessConfig.tagline}
          </h1>
          <p className="mt-6 max-w-xl text-base leading-copy text-ink-muted sm:text-lg">
            {businessConfig.shortDescription}
          </p>
          <div className="mt-8 flex w-full flex-col gap-3 lg:w-auto lg:flex-row lg:items-center">
            <ButtonLink className="w-full lg:w-auto" href="#appointment-enquiry" size="lg">
              Enquire about an appointment
            </ButtonLink>
            <ButtonLink className="w-full lg:w-auto" href="#about" size="lg" variant="outline">
              Discover BLUSH
            </ButtonLink>
          </div>
        </div>

        <div className="mx-auto w-full max-w-2xl md:max-w-none">
          <StudioImage
            aspect="portrait"
            className="object-[center_42%]"
            fetchPriority="high"
            image={demoImages.hero}
            loading="eager"
            sizes="(min-width: 768px) 52vw, 100vw"
          />
        </div>
      </Container>
    </section>
  )
}

export default HeroSection
