export interface SalonOffer {
  id: string
  title: string
  description: string
  validUntil?: string
  applicableServiceIds: readonly string[]
  terms: readonly string[]
}

/** Optional illustrative offer content for the fictional demo. */
export const offers: readonly SalonOffer[] = [
  {
    id: 'skin-consultation-demo',
    title: 'A little time to talk skin',
    description: 'A complimentary 10-minute conversation before choosing a skin treatment.',
    validUntil: '2027-06-30',
    applicableServiceIds: ['skin-consultation', 'calm-and-glow-facial'],
    terms: [
      'Illustrative demo offer only; this is not an active business promotion.',
      'Replace and confirm availability and terms before publishing for a real business.',
    ],
  },
]
