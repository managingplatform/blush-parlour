import { businessContact } from './contact'

export interface BusinessConfiguration {
  name: string
  brandText: string
  category: string
  tagline: string
  sectionHeadings: {
    about: string
    services: string
    bridal: string
    bridalAccent: string
    gallery: string
    reviews: string
    appointment: string
    contact: string
  }
  shortDescription: string
  description: string
  contact: {
    phoneNumber: string | null
    phoneHref: string | null
    whatsappNumber: string | null
    whatsappHref: string | null
    address: string | null
    openingHours: readonly string[]
    mapsUrl: string | null
    mapLocationLabel: string | null
  }
  socialLinks: {
    instagram: string | null
  }
  demoNotice: string
}

export const businessConfig: BusinessConfiguration = {
  name: 'BLUSH Beauty Studio',
  brandText: 'BLUSH',
  category: 'Beauty and self-care studio',
  tagline: 'Beauty, Made Personal',
  sectionHeadings: {
    about: 'A Little More About BLUSH',
    services: 'Beauty, Thoughtfully Done',
    bridal: 'Your Bridal Beauty Edit',
    bridalAccent: 'Bridal Favourites',
    gallery: 'The BLUSH Edit',
    reviews: 'A Few Kind Words',
    appointment: 'Your Visit, Your Way',
    contact: 'Let’s Make Time for You',
  },
  shortDescription: 'Your Beauty, Our Art. A fictional studio concept for thoughtful beauty and self-care.',
  description:
    'BLUSH is a fictional beauty studio concept created to demonstrate a warm, personal online experience. This sample content is a starting point for a real business website and should be replaced with verified client details before launch.',
  contact: {
    ...businessContact,
    address: null,
    openingHours: [],
    mapsUrl: 'https://maps.app.goo.gl/XtuZ2r85gNpJuq6A8',
    mapLocationLabel: 'Gajanan Nagar, Chikhli, Maharashtra 443201',
  },
  socialLinks: {
    instagram: 'https://www.instagram.com/mayuresh_mahimane?fqnt=MWp4a3NrMmtjcHoyZg==',
  },
  demoNotice: 'This is a fictional website demo. Verify all contact and location details before using it for a real business.',
}
