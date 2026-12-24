import { businessConfig } from '../../config/business'
import Container from '../Container'
import LocationCard from '../LocationCard'
import Reveal from '../Reveal'
import SocialLinks from '../SocialLinks'
import BrandMark from './BrandMark'

function getSafeWebUrl(value: string | null) {
  if (!value) return null

  try {
    const url = new URL(value)
    return url.protocol === 'https:' || url.protocol === 'http:' ? url.toString() : null
  } catch {
    return null
  }
}

function Footer() {
  const instagramUrl = getSafeWebUrl(businessConfig.socialLinks.instagram)
  const mapsUrl = getSafeWebUrl(businessConfig.contact.mapsUrl)
  const openingHours = businessConfig.contact.openingHours.filter((entry) => entry.trim().length > 0)

  return (
    <footer className="site-footer scroll-mt-24 bg-inverse text-inverse-text" id="contact">
      <Container className="grid gap-10 py-12 sm:py-14 md:grid-cols-[1.2fr_0.8fr_1fr] md:gap-12 lg:py-16">
        <Reveal>
          <div>
            <a aria-label={`${businessConfig.name}, home`} className="inline-flex rounded-control" href="#home">
              <BrandMark tone="inverse" />
            </a>
            <p className="mt-5 max-w-sm text-sm leading-copy text-inverse-text/85">
              {businessConfig.shortDescription}
            </p>
          </div>
        </Reveal>

        <Reveal delay={90}>
          <nav aria-label="Footer navigation">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-inverse-text/85">
              Explore
            </h2>
            <ul className="mt-4 flex flex-col items-start gap-3 text-sm">
              <li><a className="rounded-sm hover:underline" href="#home">Home</a></li>
              <li><a className="rounded-sm hover:underline" href="#about">About BLUSH</a></li>
              <li><a className="rounded-sm hover:underline" href="#appointment-enquiry">Appointment enquiry</a></li>
            </ul>
          </nav>
        </Reveal>

        <Reveal delay={180}>
          <div>
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-inverse-text/85">
              Enquiry details
            </h2>
            <div className="mt-4 space-y-3 text-sm leading-copy text-inverse-text/90">
              {businessConfig.contact.phoneHref && businessConfig.contact.phoneNumber ? (
                <p><a className="rounded-sm hover:underline" href={businessConfig.contact.phoneHref}>{businessConfig.contact.phoneNumber}</a></p>
              ) : null}
              {businessConfig.contact.address?.trim() ? (
                <address className="not-italic">{businessConfig.contact.address}</address>
              ) : null}
              {openingHours.length > 0 ? (
                <ul aria-label="Opening hours" className="space-y-1">
                  {openingHours.map((entry) => <li key={entry}>{entry}</li>)}
                </ul>
              ) : null}
              <SocialLinks instagramUrl={instagramUrl} whatsappUrl={businessConfig.contact.whatsappHref} />
              {mapsUrl ? (
                <div>
                  <p className="mb-1 text-xs font-semibold uppercase tracking-[0.16em] text-inverse-text/85">Find Us</p>
                  <h3 className="mb-3 font-display text-heading-md text-inverse-text">{businessConfig.sectionHeadings.contact}</h3>
                  <LocationCard href={mapsUrl} locationLabel={businessConfig.contact.mapLocationLabel} />
                </div>
              ) : null}
              <p className="max-w-sm text-inverse-text/85">{businessConfig.demoNotice}</p>
            </div>
          </div>
        </Reveal>

        <Reveal className="md:col-span-3" delay={270}>
          <div className="border-t border-inverse-text/20 pt-5 text-xs text-inverse-text/85 md:flex md:items-center md:justify-between">
            <p>© {new Date().getFullYear()} {businessConfig.name}. Fictional demo.</p>
            <a className="mt-3 inline-flex rounded-sm hover:underline md:mt-0" href="#home">Back to top</a>
          </div>
        </Reveal>
      </Container>
    </footer>
  )
}

export default Footer
