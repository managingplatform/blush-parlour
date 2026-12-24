import { useRef, useState, type FormEvent } from 'react'
import { businessConfig } from '../../config/business'
import { services } from '../../config/services'
import {
  createAppointmentMessage,
  createWhatsAppClickToChatUrl,
  getLocalDateValue,
  normalizeIndianMobileNumber,
  validateAppointment,
  type AppointmentField,
  type AppointmentFieldErrors,
  type AppointmentFormValues,
} from '../../services/appointment'
import Button, { ButtonLink } from '../Button'
import { WhatsAppIcon } from '../BrandIcons'
import Container from '../Container'
import Reveal from '../Reveal'
import SectionHeading from '../SectionHeading'

const initialValues: AppointmentFormValues = {
  name: '',
  mobileNumber: '',
  serviceId: '',
  date: '',
  time: '',
  requirements: '',
}

const inputClasses = 'min-h-12 w-full rounded-control border border-input-border bg-input px-3.5 py-3 text-base text-ink placeholder:text-ink-muted aria-invalid:border-ink-accent focus-visible:border-focus focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-focus'

function AppointmentEnquirySection() {
  const [values, setValues] = useState<AppointmentFormValues>(initialValues)
  const [errors, setErrors] = useState<AppointmentFieldErrors>({})
  const [status, setStatus] = useState('')
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null)
  const fieldRefs = useRef<Partial<Record<AppointmentField, HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>>>({})
  const availableServices = services.filter((service) => service.available)
  const minimumDate = getLocalDateValue()

  function updateField(field: AppointmentField, value: string) {
    setValues((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
    setStatus('')
    setWhatsappUrl(null)
  }

  function fieldError(field: AppointmentField): string | undefined {
    return errors[field]
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextErrors = validateAppointment(values, availableServices, minimumDate)
    setErrors(nextErrors)
    setStatus('')
    setWhatsappUrl(null)
    const firstInvalidField = Object.keys(nextErrors)[0] as AppointmentField | undefined
    if (firstInvalidField) {
      fieldRefs.current[firstInvalidField]?.focus()
      return
    }

    const service = availableServices.find((item) => item.id === values.serviceId)
    const mobileNumber = normalizeIndianMobileNumber(values.mobileNumber)
    if (!service || !mobileNumber) return

    const message = createAppointmentMessage({ ...values, mobileNumber }, businessConfig.name, service.name)
    const whatsappUrl = createWhatsAppClickToChatUrl(businessConfig.contact.whatsappNumber, message)
    if (!whatsappUrl) {
      setStatus('WhatsApp contact is not configured for this business. Please use another contact method shown in the footer.')
      return
    }

    setWhatsappUrl(whatsappUrl)
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
    setStatus('Review the prefilled enquiry in WhatsApp and send it there to submit your request. If WhatsApp did not open automatically, use the link below. The salon will confirm availability directly.')
  }

  function inputProps(field: AppointmentField) {
    return {
      'aria-describedby': fieldError(field) ? `${field}-error` : undefined,
      'aria-invalid': fieldError(field) ? true : undefined,
      onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => updateField(field, event.target.value),
      ref: (element: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement | null) => {
        fieldRefs.current[field] = element ?? undefined
      },
      required: field !== 'requirements',
    }
  }

  return (
    <section aria-labelledby="appointment-heading" className="theme-gradient-section scroll-mt-24 bg-surface py-section-sm sm:py-section-md lg:py-section-lg" id="appointment-enquiry">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <SectionHeading
              description="Share your preferred service and time. The studio will review your request and confirm availability directly."
              eyebrow="Book an Appointment"
              headingId="appointment-heading"
              title={businessConfig.sectionHeadings.appointment}
            />
          </div>

          <Reveal delay={100}>
          <form className="gradient-card rounded-card border border-border-soft bg-canvas p-5 sm:p-7 lg:p-8" noValidate onSubmit={handleSubmit}>
            <p className="mb-5 text-sm text-ink-muted"><span aria-hidden="true">*</span> Required fields</p>
            {Object.keys(errors).length > 0 ? (
              <p className="mb-5 rounded-control border border-ink-accent bg-surface-alt p-3 text-sm text-ink" role="alert">
                Please review the highlighted fields and correct the information.
              </p>
            ) : null}
            <div className="grid gap-x-5 gap-y-5 sm:gap-y-6 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-semibold text-ink" htmlFor="appointment-name">Full name <span aria-hidden="true">*</span></label>
                <input autoComplete="name" className={inputClasses} id="appointment-name" maxLength={100} name="name" placeholder="Your full name" type="text" value={values.name} {...inputProps('name')} />
                {fieldError('name') ? <p className="mt-1.5 text-sm text-ink" id="name-error">{fieldError('name')}</p> : null}
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-ink" htmlFor="appointment-mobile">Mobile number <span aria-hidden="true">*</span></label>
                <input autoComplete="tel-national" className={inputClasses} id="appointment-mobile" inputMode="tel" maxLength={18} name="mobileNumber" placeholder="98765 43210" type="tel" value={values.mobileNumber} {...inputProps('mobileNumber')} />
                {fieldError('mobileNumber') ? <p className="mt-1.5 text-sm text-ink" id="mobileNumber-error">{fieldError('mobileNumber')}</p> : <p className="mt-1.5 text-xs text-ink-muted">Indian mobile number, with or without +91.</p>}
              </div>

              <div className="sm:col-span-2">
                <label className="mb-2 block text-sm font-semibold text-ink" htmlFor="appointment-service">Service <span aria-hidden="true">*</span></label>
                <select className={inputClasses} id="appointment-service" name="serviceId" value={values.serviceId} {...inputProps('serviceId')}>
                  <option value="">Choose a service</option>
                  {availableServices.map((service) => <option key={service.id} value={service.id}>{service.name}</option>)}
                </select>
                {fieldError('serviceId') ? <p className="mt-1.5 text-sm text-ink" id="serviceId-error">{fieldError('serviceId')}</p> : null}
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-ink" htmlFor="appointment-date">Preferred date <span aria-hidden="true">*</span></label>
                <input className={inputClasses} id="appointment-date" min={minimumDate} name="date" type="date" value={values.date} {...inputProps('date')} />
                {fieldError('date') ? <p className="mt-1.5 text-sm text-ink" id="date-error">{fieldError('date')}</p> : null}
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-ink" htmlFor="appointment-time">Preferred time <span aria-hidden="true">*</span></label>
                <input className={inputClasses} id="appointment-time" max="20:00" min="09:00" name="time" step={1800} type="time" value={values.time} {...inputProps('time')} />
                {fieldError('time') ? <p className="mt-1.5 text-sm text-ink" id="time-error">{fieldError('time')}</p> : <p className="mt-1.5 text-xs text-ink-muted">Choose between 9:00 AM and 8:00 PM.</p>}
              </div>

              <div className="sm:col-span-2">
                <label className="mb-2 block text-sm font-semibold text-ink" htmlFor="appointment-requirements">Additional requirements <span className="font-normal text-ink-muted">(optional)</span></label>
                <textarea className={`${inputClasses} min-h-28 resize-y`} id="appointment-requirements" maxLength={500} name="requirements" placeholder="Share any preferences that may help the studio prepare." rows={4} value={values.requirements} {...inputProps('requirements')} />
                {fieldError('requirements') ? <p className="mt-1.5 text-sm text-ink" id="requirements-error">{fieldError('requirements')}</p> : <p className="mt-1.5 text-xs text-ink-muted">Up to 500 characters.</p>}
              </div>
            </div>

            <div aria-live="polite" className="mt-5 text-sm text-ink" role={status && !Object.keys(errors).length ? 'status' : undefined}>
              {status}
            </div>
            {whatsappUrl ? (
              <ButtonLink className="mt-3 w-full sm:w-auto" href={whatsappUrl} rel="noopener noreferrer" size="lg" target="_blank" variant="outline">
                <WhatsAppIcon /> Open WhatsApp message
              </ButtonLink>
            ) : null}
            <Button className="mt-5 w-full sm:w-auto" size="lg" type="submit"><WhatsAppIcon /> Continue to WhatsApp</Button>
            <p className="mt-3 text-xs leading-copy text-ink-muted">Your details are used to prepare this enquiry in WhatsApp. This site does not save or send the form automatically.</p>
          </form>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}

export default AppointmentEnquirySection
