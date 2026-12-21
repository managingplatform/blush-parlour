export interface DemoImageAsset {
  src: string
  alt: string
  width: number
  height: number
  photographer: string
  sourceUrl: string
  source: 'Unsplash'
}

const bridalMakeup: DemoImageAsset = {
  src: '/images/bridal-makeup.webp',
  alt: 'A makeup artist applying makeup to a bride',
  width: 1200,
  height: 1800,
  photographer: 'Alexander Mass',
  sourceUrl: 'https://unsplash.com/photos/bride-having-makeup-applied-by-a-makeup-artist-OWunn6bxGGg',
  source: 'Unsplash',
}

const skincareTreatment: DemoImageAsset = {
  src: '/images/skincare-treatment.webp',
  alt: 'A person receiving a facial treatment',
  width: 1200,
  height: 1800,
  photographer: 'Kimia Kazemi',
  sourceUrl: 'https://unsplash.com/photos/a-person-receiving-a-facial-treatment-RbIcMsh0NSk',
  source: 'Unsplash',
}

const hairStyling: DemoImageAsset = {
  src: '/images/hair-styling.webp',
  alt: 'A woman having her hair styled in a salon',
  width: 1200,
  height: 800,
  photographer: 'Vinicius Amano',
  sourceUrl: 'https://unsplash.com/photos/a-woman-getting-her-hair-done-in-a-salon-lK8oXGycy88',
  source: 'Unsplash',
}

const nailArt: DemoImageAsset = {
  src: '/images/nail-art.webp',
  alt: 'A close-up of a colorful manicure',
  width: 1200,
  height: 1800,
  photographer: 'Budka Damdinsuren',
  sourceUrl: 'https://unsplash.com/photos/womans-nails-with-manicure-jRXxNpA6d_k',
  source: 'Unsplash',
}

/** Temporary editorial images for the fictional BLUSH demonstration only. */
export const demoImages = {
  hero: skincareTreatment,
  bridalMakeup,
  hairStyling,
  skincareTreatment,
  nailArt,
  portfolio: [bridalMakeup, hairStyling, skincareTreatment, nailArt],
} as const
