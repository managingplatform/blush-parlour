import { demoImages, type DemoImageAsset } from './images'

export const galleryCategories = ['All', 'Bridal Makeup', 'Hair Styling', 'Skincare', 'Nail Art'] as const
export type GalleryCategory = (typeof galleryCategories)[number]

export interface GalleryItem {
  id: string
  category: Exclude<GalleryCategory, 'All'>
  title: string
  description: string
  image: DemoImageAsset
}

/** Editorial examples for the fictional demo; these are not BLUSH client work. */
export const galleryItems: GalleryItem[] = [
  {
    id: 'bridal-makeup-demo',
    category: 'Bridal Makeup',
    title: 'Bridal makeup inspiration',
    description: 'An editorial reference for a soft, polished bridal look.',
    image: demoImages.bridalMakeup,
  },
  {
    id: 'hair-styling-demo',
    category: 'Hair Styling',
    title: 'Salon styling inspiration',
    description: 'An editorial reference for a relaxed salon styling session.',
    image: demoImages.hairStyling,
  },
  {
    id: 'skincare-demo',
    category: 'Skincare',
    title: 'Skincare treatment inspiration',
    description: 'An editorial reference for a calm facial treatment.',
    image: demoImages.skincareTreatment,
  },
  {
    id: 'nail-art-demo',
    category: 'Nail Art',
    title: 'Nail art inspiration',
    description: 'An editorial reference featuring colorful nail art.',
    image: demoImages.nailArt,
  },
]
