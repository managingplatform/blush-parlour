import { useEffect, useRef, useState } from 'react'
import { businessConfig } from '../../config/business'
import { galleryCategories, galleryItems, type GalleryCategory } from '../../config/gallery'
import Badge from '../Badge'
import Button from '../Button'
import Container from '../Container'
import Reveal from '../Reveal'
import SectionHeading from '../SectionHeading'
import StudioImage from '../StudioImage'

function PortfolioSection() {
  const [category, setCategory] = useState<GalleryCategory>('All')
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const galleryRailRef = useRef<HTMLUListElement>(null)
  const visibleItems = galleryItems.filter((item) => category === 'All' || item.category === category)
  const activeItem = activeIndex === null ? null : visibleItems[activeIndex]

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (activeItem && !dialog.open) dialog.showModal()
    if (!activeItem && dialog.open) dialog.close()
  }, [activeItem])

  useEffect(() => {
    galleryRailRef.current?.scrollTo({ left: 0, behavior: 'auto' })
  }, [category])

  function closeDialog() {
    dialogRef.current?.close()
    setActiveIndex(null)
  }

  function moveSelection(direction: -1 | 1) {
    setActiveIndex((current) => {
      if (current === null || visibleItems.length < 2) return current
      return (current + direction + visibleItems.length) % visibleItems.length
    })
  }

  function scrollGallery(direction: -1 | 1) {
    const rail = galleryRailRef.current
    if (!rail) return
    rail.scrollBy({
      left: direction * rail.clientWidth * 0.82,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    })
  }

  return (
    <section aria-labelledby="gallery-heading" className="theme-gradient-section scroll-mt-24 bg-surface py-section" id="gallery">
      <Container width="wide">
        <div className="flex flex-col gap-8">
          <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              align="center"
              className="sm:items-start sm:text-left"
              description="A small collection of editorial beauty references for the fictional BLUSH demonstration."
              eyebrow="Gallery"
              headingId="gallery-heading"
              title={businessConfig.sectionHeadings.gallery}
            />
            {visibleItems.length > 1 ? (
              <Reveal className="shrink-0" delay={100}>
                <div aria-label="Gallery scrolling controls" className="flex gap-2" role="group">
                  <Button aria-label="Scroll gallery left" onClick={() => scrollGallery(-1)} size="sm" variant="outline">←</Button>
                  <Button aria-label="Scroll gallery right" onClick={() => scrollGallery(1)} size="sm" variant="outline">→</Button>
                </div>
              </Reveal>
            ) : null}
          </div>
          <Reveal delay={90}>
            <div className="flex flex-wrap justify-center gap-2" aria-label="Filter gallery by category" role="group">
              {galleryCategories.map((item) => (
                <Button
                  aria-pressed={category === item}
                  key={item}
                  onClick={() => setCategory(item)}
                  size="sm"
                  variant={category === item ? 'secondary' : 'outline'}
                >
                  {item}
                </Button>
              ))}
            </div>
          </Reveal>
          {visibleItems.length > 0 ? (
            <ul
              aria-label="Scrollable gallery examples"
              className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-4 scroll-px-4 sm:-mx-6 sm:gap-5 sm:px-6 sm:scroll-px-6 lg:mx-0 lg:px-0 lg:scroll-px-0"
              ref={galleryRailRef}
              tabIndex={0}
            >
              {visibleItems.map((item, index) => (
                <li className="w-[82%] shrink-0 snap-start sm:w-[48%] lg:w-[calc((100%-2.5rem)/3)]" key={item.id}>
                  <Reveal cardMotion delay={index * 70}>
                    <button
                      aria-label={`View ${item.title}`}
                      className="group block w-full rounded-control text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-4 focus-visible:ring-offset-surface"
                      onClick={() => setActiveIndex(index)}
                      type="button"
                    >
                      <StudioImage image={item.image} aspect="portrait" className="gallery-image-hover" />
                      <span className="mt-3 block text-sm font-semibold text-ink">{item.title}</span>
                      <span className="mt-1 block text-xs text-ink-muted">{item.category}</span>
                    </button>
                  </Reveal>
                </li>
              ))}
            </ul>
          ) : (
            <Reveal>
              <p className="py-12 text-center text-ink-muted">No gallery examples are available in this category.</p>
            </Reveal>
          )}
          <Reveal className="mx-auto max-w-2xl" delay={120}>
            <p className="text-center text-sm leading-copy text-ink-muted">
              Demo imagery is editorial inspiration only. It does not represent work performed by BLUSH or client results.
            </p>
          </Reveal>
        </div>
      </Container>

      <dialog
        aria-labelledby="gallery-dialog-title"
        className="gallery-dialog m-auto max-h-[92vh] w-[min(92vw,52rem)] rounded-card border border-border-soft bg-canvas p-0 text-ink shadow-soft backdrop:bg-overlay/70"
        onCancel={(event) => {
          event.preventDefault()
          closeDialog()
        }}
        onClose={() => setActiveIndex(null)}
        onKeyDown={(event) => {
          if (event.key === 'ArrowLeft') {
            event.preventDefault()
            moveSelection(-1)
          } else if (event.key === 'ArrowRight') {
            event.preventDefault()
            moveSelection(1)
          }
        }}
        ref={dialogRef}
      >
        {activeItem ? (
          <div className="p-4 sm:p-6">
            <div className="mb-4 flex items-start justify-between gap-4">
              <div>
                <Badge>{activeItem.category}</Badge>
                <h3 className="mt-3 text-heading-md" id="gallery-dialog-title">{activeItem.title}</h3>
                <p className="mt-2 text-sm text-ink-muted">{activeItem.description}</p>
              </div>
              <Button aria-label="Close gallery image" autoFocus onClick={closeDialog} size="sm" variant="outline">Close</Button>
            </div>
            <StudioImage image={activeItem.image} aspect="landscape" loading="eager" />
            <div className="mt-4 flex justify-between gap-3">
              <Button disabled={visibleItems.length < 2} onClick={() => moveSelection(-1)} variant="outline">Previous image</Button>
              <Button disabled={visibleItems.length < 2} onClick={() => moveSelection(1)} variant="outline">Next image</Button>
            </div>
          </div>
        ) : null}
      </dialog>
    </section>
  )
}

export default PortfolioSection
