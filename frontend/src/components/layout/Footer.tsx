import { businessConfig } from '../../config/business'
import Container from '../Container'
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
  const openingHours = businessConfig.contact.openingHours.filter((entry) => entry.trim().length > 0)

  return (
    <footer className="scroll-mt-24 bg-action text-action-text" id="contact">
      <Container className="grid gap-10 py-12 sm:py-14 md:grid-cols-[1.2fr_0.8fr_1fr] md:gap-12 lg:py-16">
        <div>
          <a aria-label={`${businessConfig.name}, home`} className="inline-flex rounded-control" href="#home">
            <BrandMark tone="inverse" />
          </a>
          <p className="mt-5 max-w-sm text-sm leading-copy text-action-text/75">
            {businessConfig.shortDescription}
          </p>
        </div>

        <nav aria-label="Footer navigation">
          <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-action-text/65">
            Explore
          </h2>
          <ul className="mt-4 flex flex-col items-start gap-3 text-sm">
            <li><a className="rounded-sm hover:underline" href="#home">Home</a></li>
            <li><a className="rounded-sm hover:underline" href="#about">About BLUSH</a></li>
            <li><a className="rounded-sm hover:underline" href="#appointment-enquiry">Appointment enquiry</a></li>
          </ul>
        </nav>

        <div>
          <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-action-text/65">
            Enquiry details
          </h2>
          <div className="mt-4 space-y-3 text-sm leading-copy text-action-text/85">
            {businessConfig.contact.phoneHref && businessConfig.contact.phoneNumber ? (
              <p><a className="rounded-sm hover:underline" href={businessConfig.contact.phoneHref}>{businessConfig.contact.phoneNumber}</a></p>
            ) : null}
            {businessConfig.contact.whatsappHref ? (
              <p><a className="rounded-sm hover:underline" href={businessConfig.contact.whatsappHref} rel="noreferrer" target="_blank">WhatsApp</a></p>
            ) : null}
            {businessConfig.contact.address?.trim() ? (
              <address className="not-italic">{businessConfig.contact.address}</address>
            ) : null}
            {openingHours.length > 0 ? (
              <ul aria-label="Opening hours" className="space-y-1">
                {openingHours.map((entry) => <li key={entry}>{entry}</li>)}
              </ul>
            ) : null}
            {instagramUrl ? (
              <p>
                <a className="rounded-sm hover:underline" href={instagramUrl} rel="noreferrer" target="_blank">
                  Instagram
                </a>
              </p>
            ) : null}
            <p className="max-w-sm text-action-text/70">{businessConfig.demoNotice}</p>
          </div>
        </div>

        <div className="border-t border-action-text/20 pt-5 text-xs text-action-text/65 md:col-span-3 md:flex md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {businessConfig.name}. Fictional demo.</p>
          <a className="mt-3 inline-flex rounded-sm hover:underline md:mt-0" href="#home">Back to top</a>
        </div>
      </Container>
    </footer>
  )
}

export default Footer
