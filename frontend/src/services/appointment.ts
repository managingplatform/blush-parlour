import type { SalonService } from '../config/services'

export interface AppointmentFormValues {
  name: string
  mobileNumber: string
  serviceId: string
  date: string
  time: string
  requirements: string
}

export type AppointmentField = keyof AppointmentFormValues
export type AppointmentFieldErrors = Partial<Record<AppointmentField, string>>

export function getLocalDateValue(date = new Date()): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function normalizeIndianMobileNumber(value: string): string | null {
  const compact = value.trim().replace(/[\s().-]/g, '')
  const match = /^(?:\+?91)?([6-9]\d{9})$/.exec(compact)
  return match ? `91${match[1]}` : null
}

function isCalendarDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false
  const [year, month, day] = value.split('-').map(Number)
  const date = new Date(year, month - 1, day)
  return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day
}

export function validateAppointment(values: AppointmentFormValues, availableServices: readonly SalonService[], today = getLocalDateValue()): AppointmentFieldErrors {
  const errors: AppointmentFieldErrors = {}

  if (!values.name.trim()) errors.name = 'Enter your full name.'
  if (!normalizeIndianMobileNumber(values.mobileNumber)) {
    errors.mobileNumber = 'Enter a valid Indian mobile number with 10 digits, starting from 6 to 9.'
  }
  if (!availableServices.some((service) => service.id === values.serviceId && service.available)) {
    errors.serviceId = 'Choose a service from the list.'
  }
  if (!values.date) {
    errors.date = 'Choose a preferred date.'
  } else if (!isCalendarDate(values.date)) {
    errors.date = 'Enter a valid appointment date.'
  } else if (values.date < today) {
    errors.date = 'Choose today or a future date.'
  }
  if (!values.time) {
    errors.time = 'Choose a preferred time.'
  } else if (!/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(values.time)) {
    errors.time = 'Choose a valid time.'
  } else if (values.time < '09:00' || values.time > '20:00' || !['00', '30'].includes(values.time.slice(3))) {
    errors.time = 'Choose a time between 9:00 AM and 8:00 PM, on the hour or half hour.'
  }
  if (values.requirements.length > 500) errors.requirements = 'Keep additional requirements within 500 characters.'

  return errors
}

function formatAppointmentDate(value: string): string {
  const [year, month, day] = value.split('-').map(Number)
  return new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })
    .format(new Date(year, month - 1, day))
}

function formatAppointmentTime(value: string): string {
  const [hours, minutes] = value.split(':').map(Number)
  return new Intl.DateTimeFormat('en-IN', { hour: 'numeric', minute: '2-digit', hour12: true })
    .format(new Date(2000, 0, 1, hours, minutes))
}

export function createAppointmentMessage(values: AppointmentFormValues, businessName: string, serviceName: string): string {
  return [
    `Hello ${businessName}!`,
    '',
    'I would like to enquire about an appointment.',
    '',
    `Customer Name: ${values.name.trim()}`,
    `Mobile Number: ${normalizeIndianMobileNumber(values.mobileNumber) ?? values.mobileNumber.trim()}`,
    `Service: ${serviceName}`,
    `Preferred Date: ${formatAppointmentDate(values.date)}`,
    `Preferred Time: ${formatAppointmentTime(values.time)}`,
    '',
    'Additional Requirements:',
    values.requirements.trim() || 'None provided',
    '',
    'Please let me know if this appointment slot is available.',
    '',
    'Thank you!',
  ].join('\n')
}

export function createWhatsAppClickToChatUrl(whatsappNumber: string | null, message: string): string | null {
  const digits = whatsappNumber?.replace(/\D/g, '') ?? ''
  if (!/^\d{7,15}$/.test(digits)) return null
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`
}
