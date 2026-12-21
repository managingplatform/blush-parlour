const INDIA_COUNTRY_CODE = '91'

export interface BusinessContactConfiguration {
  phoneNumber: string | null
  phoneHref: string | null
  whatsappNumber: string | null
  whatsappHref: string | null
}

function normalizeToE164(value: string | undefined): string | null {
  const input = value?.trim()
  if (!input || !/^\+?[\d\s().-]+$/.test(input)) return null

  let digits = input.replace(/\D/g, '')
  if (input.startsWith('00')) digits = digits.slice(2)
  if (digits.length === 10) {
    if (digits.startsWith('0')) return null
    digits = `${INDIA_COUNTRY_CODE}${digits}`
  }
  if (digits.startsWith('0')) return null
  if (digits.length < 7 || digits.length > 15) return null

  return `+${digits}`
}

function formatPhoneNumber(value: string) {
  const digits = value.slice(1)
  if (digits.startsWith(INDIA_COUNTRY_CODE) && digits.length === 12) {
    const nationalNumber = digits.slice(2)
    return `+${INDIA_COUNTRY_CODE} ${nationalNumber.slice(0, 5)} ${nationalNumber.slice(5)}`
  }

  return value
}

const phoneNumber = normalizeToE164(import.meta.env.VITE_BUSINESS_PHONE)
const whatsappNumber = normalizeToE164(import.meta.env.VITE_BUSINESS_WHATSAPP)

export const businessContact: BusinessContactConfiguration = {
  phoneNumber: phoneNumber ? formatPhoneNumber(phoneNumber) : null,
  phoneHref: phoneNumber ? `tel:${phoneNumber}` : null,
  whatsappNumber: whatsappNumber?.slice(1) ?? null,
  whatsappHref: whatsappNumber ? `https://wa.me/${whatsappNumber.slice(1)}` : null,
}
