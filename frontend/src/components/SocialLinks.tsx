import { InstagramIcon, WhatsAppIcon } from './BrandIcons'

interface SocialLinksProps {
  instagramUrl: string | null
  whatsappUrl: string | null
}

const linkClasses = 'inline-flex min-h-12 items-center gap-2 rounded-pill border border-inverse-text/25 py-1 pr-4 pl-1 text-sm font-medium text-inverse-text transition-colors duration-quick hover:bg-inverse-text/10 focus-visible:outline-inverse-text'
const iconClasses = 'grid h-9 w-9 shrink-0 place-items-center rounded-pill bg-white'

function SocialLinks({ instagramUrl, whatsappUrl }: SocialLinksProps) {
  if (!instagramUrl && !whatsappUrl) return null

  return (
    <div aria-label="Social links" className="flex flex-wrap gap-2" role="group">
      {instagramUrl ? (
        <a aria-label="Open Instagram in a new tab" className={linkClasses} href={instagramUrl} rel="noopener noreferrer" target="_blank">
          <span className={iconClasses}><InstagramIcon /></span> Instagram
        </a>
      ) : null}
      {whatsappUrl ? (
        <a aria-label="Open WhatsApp direct chat in a new tab" className={linkClasses} href={whatsappUrl} rel="noopener noreferrer" target="_blank">
          <span className={iconClasses}><WhatsAppIcon /></span> WhatsApp
        </a>
      ) : null}
    </div>
  )
}

export default SocialLinks
