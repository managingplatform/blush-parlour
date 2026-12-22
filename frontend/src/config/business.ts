import { businessContact } from './contact'

export interface BusinessConfiguration {
  name: string
  brandText: string
  category: string
  tagline: string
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
  tagline: 'Your Beauty, Our Art.',
  shortDescription: 'A fictional studio concept for thoughtful beauty and self-care.',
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
