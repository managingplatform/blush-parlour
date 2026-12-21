import { demoImages, type DemoImageAsset } from './images'

export interface BridalPackage {
  id: string
  name: string
  description: string
  priceLabel: string
  includedServices: readonly string[]
  duration?: string
  image?: DemoImageAsset
  featured: boolean
}

/** Fictional package examples. Prices and inclusions are illustrative only. */
export const bridalPackages: readonly BridalPackage[] = [
  {
    id: 'basic-bridal',
    name: 'Basic Bridal Package',
    description: 'A focused bridal makeup experience for the main celebration.',
    priceLabel: 'Starting from ₹14,999',
    includedServices: ['Bridal makeup', 'Draping assistance', 'Look consultation'],
    duration: 'Approx. 3 hours',
    image: demoImages.bridalMakeup,
    featured: false,
  },
  {
    id: 'premium-bridal',
    name: 'Premium Bridal Package',
    description: 'A considered look with extra time for preparation and finishing.',
    priceLabel: 'Starting from ₹24,999',
    includedServices: ['Bridal makeup', 'Hair styling', 'Draping assistance', 'Look consultation'],
    duration: 'Approx. 4 hours',
    image: demoImages.hairStyling,
    featured: true,
  },
  {
    id: 'complete-wedding',
    name: 'Complete Wedding Package',
    description: 'A tailored multi-event plan shaped around your wedding schedule.',
    priceLabel: 'Consultation required',
    includedServices: ['Event-by-event look planning', 'Bridal makeup', 'Hair styling', 'Draping assistance'],
    duration: 'Planned to suit your schedule',
    image: demoImages.bridalMakeup,
    featured: false,
  },
]
