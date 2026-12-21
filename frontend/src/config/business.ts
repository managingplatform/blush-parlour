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
  },
  socialLinks: {
    instagram: null,
  },
  demoNotice: businessContact.phoneNumber || businessContact.whatsappNumber
    ? 'This is a fictional website demo. Replace these sample contact details and add verified business information before launch.'
    : 'This is a fictional website demo. No contact number, address, opening hours, or social account is configured.',
}
