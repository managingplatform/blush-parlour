import { businessConfig } from '../../config/business'
import { demoImages } from '../../config/images'
import SectionHeading from '../SectionHeading'
import { ButtonLink } from '../Button'
import Container from '../Container'
import Reveal from '../Reveal'
import StudioImage from '../StudioImage'

function IntroductionSection() {
  return (
    <section aria-labelledby="introduction-title" className="theme-gradient-section scroll-mt-24 bg-surface py-section-md lg:py-section-lg" id="about">
      <Container className="grid items-center gap-10 md:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div className="order-2 md:order-1">
          <Reveal>
          <StudioImage
            aspect="portrait"
            className="object-[center_38%]"
            image={demoImages.bridalMakeup}
            sizes="(min-width: 768px) 40vw, 100vw"
          />
          </Reveal>
        </div>
        <div className="order-1 flex flex-col items-start md:order-2">
          <SectionHeading
            className="gap-4"
            description={businessConfig.description}
            eyebrow="About Us"
            headingId="introduction-title"
            title={businessConfig.sectionHeadings.about}
          />
          <Reveal delay={100}>
          <ButtonLink className="mt-7" href="#appointment-enquiry" variant="ghost">
            Send an appointment enquiry
          </ButtonLink>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}

export default IntroductionSection
