import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { businessConfig } from '../../config/business'
import { demoImages } from '../../config/images'
import Badge from '../Badge'
import { ButtonLink } from '../Button'
import Container from '../Container'
import StudioImage from '../StudioImage'

function HeroSection() {
  const motionPreference = useReducedMotion()
  const prefersReducedMotion = motionPreference ?? (
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
  const [ctaFocused, setCtaFocused] = useState(false)
  const entrance = prefersReducedMotion ? false : { opacity: 0, y: 24 }
  const imageClip = 'inset(0 0 0% 0 round 48% 48% 1.25rem 1.25rem)'

  return (
    <section aria-labelledby="hero-title" className="theme-gradient-hero scroll-mt-24 overflow-hidden" id="home">
      <Container className="grid items-center gap-8 py-section-sm md:grid-cols-[0.85fr_1.15fr] md:gap-10 md:py-section-md lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:py-section-lg">
        <div className="flex flex-col items-start">
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            initial={entrance}
            transition={{ duration: prefersReducedMotion ? 0 : 0.64, ease: [0.22, 1, 0.36, 1] }}
          >
            <Badge className="mb-6" variant="accent">
              A fictional studio concept
            </Badge>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-ink-accent">
              {businessConfig.name}
            </p>
          </motion.div>
          <motion.h1
            animate={{ opacity: 1, y: 0 }}
            className="hero-script hero-script-gradient max-w-[13ch]"
            id="hero-title"
            initial={entrance}
            transition={{ duration: prefersReducedMotion ? 0 : 0.82, delay: prefersReducedMotion ? 0 : 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            {businessConfig.tagline}
          </motion.h1>
          <motion.p
            animate={{ opacity: 1, y: 0 }}
            className="mt-5 max-w-xl text-base leading-copy text-ink-muted sm:text-lg"
            initial={entrance}
            transition={{ duration: prefersReducedMotion ? 0 : 0.68, delay: prefersReducedMotion ? 0 : 0.27, ease: [0.22, 1, 0.36, 1] }}
          >
            {businessConfig.shortDescription}
          </motion.p>
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 flex w-full flex-col gap-3 lg:w-auto lg:flex-row lg:items-center"
            initial={prefersReducedMotion || ctaFocused ? false : entrance}
            onFocusCapture={() => setCtaFocused(true)}
            transition={{ duration: prefersReducedMotion || ctaFocused ? 0 : 0.68, delay: prefersReducedMotion || ctaFocused ? 0 : 0.42, ease: [0.22, 1, 0.36, 1] }}
          >
            <ButtonLink className="w-full lg:w-auto" href="#appointment-enquiry" size="lg">
              Enquire about an appointment
            </ButtonLink>
            <ButtonLink className="w-full lg:w-auto" href="#about" size="lg" variant="outline">
              Discover BLUSH
            </ButtonLink>
          </motion.div>
        </div>

        <motion.div
          animate={{ opacity: 1, scale: 1, y: 0, clipPath: imageClip }}
          className="hero-image-frame mx-auto w-full max-w-2xl md:max-w-none"
          initial={prefersReducedMotion ? false : {
            opacity: 0,
            scale: 1.045,
            y: 22,
            clipPath: 'inset(0 0 100% 0 round 48% 48% 1.25rem 1.25rem)',
          }}
          transition={{ duration: prefersReducedMotion ? 0 : 1.05, delay: prefersReducedMotion ? 0 : 0.12, ease: [0.22, 1, 0.36, 1] }}
        >
          <StudioImage
            aspect="portrait"
            className="object-[center_42%]"
            fetchPriority="high"
            image={demoImages.hero}
            loading="eager"
            sizes="(min-width: 768px) 52vw, 100vw"
          />
        </motion.div>
      </Container>
    </section>
  )
}

export default HeroSection
