export interface TrustHighlight {
  id: string
  title: string
  description: string
}

/** Generic enquiry steps; customize these for each business without implying unverified claims. */
export const trustHighlights: TrustHighlight[] = [
  {
    id: 'explore-services',
    title: 'Explore the services',
    description: 'Review services and example prices before sending an enquiry.',
  },
  {
    id: 'share-preferences',
    title: 'Share your preferences',
    description: 'Tell the studio what you are looking for in your visit.',
  },
  {
    id: 'confirm-availability',
    title: 'Confirm availability',
    description: 'The studio will reply to discuss a suitable time.',
  },
]
