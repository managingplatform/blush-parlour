import { demoImages, type DemoImageAsset } from './images'

export type ServiceCategory = 'Hair' | 'Skin' | 'Makeup' | 'Nails'
export type ServicePricingType = 'fixed' | 'startingAt' | 'consultation'

interface SalonServiceBase {
  id: string
  name: string
  description: string
  category: ServiceCategory
  durationMinutes?: number
  image?: DemoImageAsset
  featured: boolean
  available: boolean
}

export type SalonService = SalonServiceBase & (
  | { pricingType: 'fixed' | 'startingAt'; price: number }
  | { pricingType: 'consultation'; price?: never }
)

export const serviceCategories = ['All', 'Hair', 'Skin', 'Makeup', 'Nails'] as const
export type ServiceFilter = (typeof serviceCategories)[number]

/** Illustrative prices and service descriptions for the fictional BLUSH demo. */
export const services: readonly SalonService[] = [
  {
    id: 'signature-blowout',
    name: 'Signature blowout',
    description: 'A polished wash and blow-dry, finished to suit your style.',
    category: 'Hair',
    price: 799,
    pricingType: 'fixed',
    durationMinutes: 45,
    image: demoImages.hairStyling,
    featured: true,
    available: true,
  },
  {
    id: 'nourishing-hair-ritual',
    name: 'Nourishing hair ritual',
    description: 'A restorative conditioning ritual with a relaxed finish.',
    category: 'Hair',
    price: 1499,
    pricingType: 'startingAt',
    durationMinutes: 75,
    image: demoImages.hairStyling,
    featured: false,
    available: true,
  },
  {
    id: 'skin-consultation',
    name: 'Personal skin consultation',
    description: 'A one-to-one conversation to explore a suitable treatment.',
    category: 'Skin',
    pricingType: 'consultation',
    durationMinutes: 20,
    image: demoImages.skincareTreatment,
    featured: false,
    available: true,
  },
  {
    id: 'calm-and-glow-facial',
    name: 'Calm & glow facial',
    description: 'A gentle, hydrating facial with time to unwind.',
    category: 'Skin',
    price: 1299,
    pricingType: 'fixed',
    durationMinutes: 60,
    image: demoImages.skincareTreatment,
    featured: true,
    available: true,
  },
  {
    id: 'occasion-makeup',
    name: 'Occasion makeup',
    description: 'A considered makeup look for celebrations and special events.',
    category: 'Makeup',
    price: 2999,
    pricingType: 'startingAt',
    durationMinutes: 90,
    image: demoImages.bridalMakeup,
    featured: true,
    available: true,
  },
  {
    id: 'bridal-consultation',
    name: 'Bridal makeup consultation',
    description: 'Discuss your event, inspiration, and a tailored makeup plan.',
    category: 'Makeup',
    pricingType: 'consultation',
    durationMinutes: 30,
    image: demoImages.bridalMakeup,
    featured: false,
    available: true,
  },
  {
    id: 'classic-manicure',
    name: 'Classic manicure',
    description: 'Nail shaping, cuticle care, and a neat polish finish.',
    category: 'Nails',
    price: 799,
    pricingType: 'fixed',
    durationMinutes: 45,
    image: demoImages.nailArt,
    featured: false,
    available: true,
  },
  {
    id: 'gel-manicure',
    name: 'Gel manicure',
    description: 'A refined gel finish with a choice of demo colour options.',
    category: 'Nails',
    price: 1499,
    pricingType: 'startingAt',
    durationMinutes: 60,
    image: demoImages.nailArt,
    featured: false,
    available: true,
  },
]
