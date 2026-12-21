export interface Testimonial {
  id: string
  name: string
  quote: string
  service: string
  date?: string
  rating?: number
}

/** Fictional samples for layout demonstration only; replace with approved feedback. */
export const testimonials: Testimonial[] = [
  {
    id: 'sample-guest-one',
    name: 'Fictional guest 01',
    quote: 'The consultation helped me understand the look and service options that would suit my occasion.',
    service: 'Bridal makeup consultation',
  },
  {
    id: 'sample-guest-two',
    name: 'Fictional guest 02',
    quote: 'I appreciated having the service details explained clearly before choosing what to enquire about.',
    service: 'Hair styling enquiry',
  },
  {
    id: 'sample-guest-three',
    name: 'Fictional guest 03',
    quote: 'The studio information made it easy to explore the treatments and decide what I wanted to ask about.',
    service: 'Skincare enquiry',
  },
]
