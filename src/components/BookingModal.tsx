import React, { useEffect, useState } from 'react'
import { Mail, MessageCircle, X } from 'lucide-react'
import {
  BUSINESS_INFO,
  Lang,
  SERVICES,
  TIME_SLOTS,
  buildWhatsAppUrl,
  getUpcomingDates,
} from '../data/business'

interface BookingModalProps {
  open: boolean
  lang: Lang
  initialService?: string
  onClose: () => void
}

export function BookingModal({ open, lang, initialService, onClose }: BookingModalProps) {
  const dates = getUpcomingDates(4, lang)
  const serviceOptions = SERVICES.map((s) => (lang === 'te' ? s.nameTe : s.name))
  const [service, setService] = useState(SERVICES[0].name)
  const [selectedDate, setSelectedDate] = useState(dates[0].value)
  const [selectedSlot, setSelectedSlot] = useState(TIME_SLOTS[0])
  const [fullName, setFullName] = useState('')
  const [phone, setPhone] = useState('')
  const [area, setArea] = useState('')
  const [error, setError] = useState('')
  const [submittedPayload, setSubmittedPayload] = useState<{
    whatsappHref: string
    mailtoHref: string
    summary: string
    ref: string
  } | null>(null)

  useEffect(() => {
    if (open) {
      if (initialService && SERVICES.some((s) => s.name === initialService)) {
        setService(initialService)
      }
      setError('')
      setSubmittedPayload(null)
    }
  }, [open, initialService])

  useEffect(() => {
    if (!open) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleKey)
      document.body.style.overflow = prevOverflow
    }
  }, [open, onClose])

  if (!open) return null

  const activeDateObj = dates.find((d) => d.value === selectedDate) ?? dates[0]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!fullName.trim()) {
      setError(lang === 'te' ? 'దయచేసి మీ పేరు నమోదు చేయండి.' : 'Please enter your name.')
      return
    }
    if (phone.replace(/\D/g, '').length < 10) {
      setError(
        lang === 'te'
          ? 'దయచేసి సరైన 10-అంకెల ఫోన్ నంబర్ నమోదు చేయండి.'
          : 'Please enter a valid 10-digit phone number.'
      )
      return
    }
    setError('')
    const ref = `STB-${Math.floor(10000 + Math.random() * 89999)}`
    const messageLines = [
      `Inspection Request (${ref})`,
      `Service: ${service}`,
      `Date: ${activeDateObj.weekday} (${activeDateObj.label})`,
      `Time: ${selectedSlot}`,
      `Name: ${fullName.trim()}`,
      `Phone: ${phone.trim()}`,
      area.trim() ? `Area: ${area.trim()}` : null,
    ].filter(Boolean)
    const messageText = messageLines.join('\n')

    setSubmittedPayload({
      ref,
      summary: messageText,
      whatsappHref: buildWhatsAppUrl(messageText),
      mailtoHref: `mailto:${BUSINESS_INFO.email}?subject=${encodeURIComponent(
        `Inspection Request ${ref} — ${service}`
      )}&body=${encodeURIComponent(messageText)}`,
    })
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div
        className="absolute inset-0 bg-[#191714]/55 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-[480px] max-h-[92vh] overflow-y-auto border border-[#191714]/15 bg-[#F6F3EC] modal-reveal">
        <div className="flex items-start justify-between border-b border-[#191714]/12 px-6 py-5">
          <div>
            <p className="text-[11px] uppercase tracking-[0.12em] text-[#5E584E]">
              {submittedPayload
                ? lang === 'te'
                  ? 'మీ వివరాలను పంపండి'
                  : 'Ready to Send'
                : lang === 'te'
                ? 'తనిఖీ బుక్ చేయండి'
                : 'Book an Inspection'}
            </p>
            <h2
              id="booking-modal-title"
              className="mt-1 font-editorial text-[20px] font-bold leading-tight text-[#191714]"
            >
              {submittedPayload
                ? lang === 'te'
                  ? 'వాట్సాప్ లేదా ఈమెయిల్ ద్వారా పంపండి'
                  : 'Send your request directly'
                : lang === 'te'
                ? BUSINESS_INFO.nameTe
                : BUSINESS_INFO.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="inline-flex h-8 w-8 items-center justify-center text-[#5E584E] hover:text-[#191714] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {submittedPayload ? (
          <div className="p-6 space-y-5">
            <p className="text-[14px] leading-[1.6] text-[#5E584E]">
              {lang === 'te'
                ? 'మీ వివరాలతో సందేశం సిద్ధమైంది. మా బృందానికి నేరుగా పంపడానికి క్రింది వాట్సాప్ లేదా ఈమెయిల్ బటన్ క్లిక్ చేయండి.'
                : 'Your inquiry message is pre-filled below. Tap WhatsApp or Email to send it directly to our team.'}
            </p>

            <pre className="whitespace-pre-wrap border border-[#191714]/12 bg-[#EFEAE0]/60 p-4 font-sans text-[13px] leading-[1.6] text-[#191714] tabular-nums">
              {submittedPayload.summary}
            </pre>

            <div className="space-y-2.5">
              <a
                href={submittedPayload.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-11 w-full items-center justify-center gap-2 bg-[#123128] text-[13.5px] font-medium text-[#F6F3EC] hover:bg-[#0B211A]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>{lang === 'te' ? 'వాట్సాప్‌లో పంపండి' : 'Send via WhatsApp'}</span>
              </a>
              <a
                href={submittedPayload.mailtoHref}
                className="flex h-11 w-full items-center justify-center gap-2 border border-[#191714]/25 text-[13.5px] font-medium text-[#191714] hover:border-[#123128]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{lang === 'te' ? 'ఈమెయిల్ ద్వారా పంపండి' : 'Send via Email'}</span>
              </a>
              <button
                type="button"
                onClick={onClose}
                className="h-9 w-full text-[12.5px] text-[#5E584E] hover:text-[#191714] cursor-pointer"
              >
                {lang === 'te' ? 'మూసివేయండి' : 'Close'}
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-5" noValidate>
            <div>
              <label htmlFor="m-service" className="mb-1.5 block text-[11px] uppercase tracking-[0.12em] text-[#5E584E]">
                {lang === 'te' ? 'సర్వీస్' : 'Service'}
              </label>
              <select
                id="m-service"
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="h-10 w-full border-b border-[#191714]/25 bg-transparent text-[14px] text-[#191714] focus:border-[#123128] focus:outline-none"
              >
                {SERVICES.map((opt, idx) => (
                  <option key={opt.index} value={opt.name} className="bg-[#F6F3EC]">
                    {serviceOptions[idx]}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-4 gap-2">
              {dates.map((d) => {
                const active = selectedDate === d.value
                return (
                  <button
                    key={d.value}
                    type="button"
                    onClick={() => setSelectedDate(d.value)}
                    aria-pressed={active}
                    className={`border py-2 text-center cursor-pointer ${
                      active
                        ? 'border-[#123128] bg-[#123128] text-[#F6F3EC]'
                        : 'border-[#191714]/15 bg-transparent text-[#191714] hover:border-[#191714]/40'
                    }`}
                  >
                    <p className="text-[11px] font-medium">{d.weekday}</p>
                    <p className={`text-[10.5px] tabular-nums ${active ? 'text-[#F6F3EC]/80' : 'text-[#5E584E]'}`}>
                      {d.label}
                    </p>
                  </button>
                )
              })}
            </div>

            <div className="grid grid-cols-2 gap-2">
              {TIME_SLOTS.map((slot) => {
                const active = selectedSlot === slot
                return (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setSelectedSlot(slot)}
                    aria-pressed={active}
                    className={`border py-2 text-[11.5px] tabular-nums cursor-pointer ${
                      active
                        ? 'border-[#123128] bg-[#123128]/10 text-[#123128] font-medium'
                        : 'border-[#191714]/15 text-[#5E584E] hover:text-[#191714]'
                    }`}
                  >
                    {slot}
                  </button>
                )
              })}
            </div>

            <div className="space-y-4">
              <div>
                <label htmlFor="m-name" className="block text-[11px] uppercase tracking-[0.12em] text-[#5E584E]">
                  {lang === 'te' ? 'మీ పేరు' : 'Your Name'}
                </label>
                <input
                  id="m-name"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Ravi Kumar"
                  className="h-10 w-full border-b border-[#191714]/25 bg-transparent text-[14px] text-[#191714] placeholder:text-[#5E584E]/50 focus:border-[#123128] focus:outline-none"
                />
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="m-phone" className="block text-[11px] uppercase tracking-[0.12em] text-[#5E584E]">
                    {lang === 'te' ? 'ఫోన్ నంబర్' : 'Phone Number'}
                  </label>
                  <input
                    id="m-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="99894 26425"
                    className="h-10 w-full border-b border-[#191714]/25 bg-transparent text-[14px] text-[#191714] tabular-nums placeholder:text-[#5E584E]/50 focus:border-[#123128] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="m-area" className="block text-[11px] uppercase tracking-[0.12em] text-[#5E584E]">
                    {lang === 'te' ? 'ప్రాంతం (ఐచ్ఛికం)' : 'Area (optional)'}
                  </label>
                  <input
                    id="m-area"
                    type="text"
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                    placeholder="Quthbullapur"
                    className="h-10 w-full border-b border-[#191714]/25 bg-transparent text-[14px] text-[#191714] placeholder:text-[#5E584E]/50 focus:border-[#123128] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {error && <p className="text-[12.5px] font-medium text-[#A62C24]">{error}</p>}

            <button
              type="submit"
              className="h-11 w-full bg-[#123128] text-[13.5px] font-medium text-[#F6F3EC] hover:bg-[#0B211A] cursor-pointer"
            >
              {lang === 'te' ? 'సందేశం సిద్ధం చేయండి' : 'Prepare Inquiry Message'}
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
