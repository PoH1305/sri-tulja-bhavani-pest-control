import React, { useEffect, useState } from 'react'
import { Header } from './components/Header'
import {
  HeroEditorial,
  PracticalOverviewBand,
  ServicesIndex,
  CraftSplitSection,
  FaqSection,
  TwilightClosingBand,
  EditorialFooter,
} from './components/EditorialSite'
import { BookingModal } from './components/BookingModal'
import { TopScrollProgressBar } from './components/ScrollReveal'
import { BUSINESS_INFO, Lang, buildWhatsAppUrl } from './data/business'

export function App() {
  const [lang, setLang] = useState<Lang>('en')
  const [bookingOpen, setBookingOpen] = useState(false)
  const [selectedService, setSelectedService] = useState<string | undefined>(undefined)

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const openBooking = (service?: string) => {
    setSelectedService(service)
    setBookingOpen(true)
  }

  const toggleLang = () => setLang((prev) => (prev === 'en' ? 'te' : 'en'))

  return (
    <div className="min-h-screen bg-[#F6F3EC] text-[#191714]">
      <TopScrollProgressBar />
      <Header lang={lang} onToggleLang={toggleLang} onOpenBooking={openBooking} />

      <main>
        <HeroEditorial lang={lang} onOpenBooking={openBooking} />
        <PracticalOverviewBand lang={lang} />
        <ServicesIndex lang={lang} onOpenBooking={openBooking} />
        <CraftSplitSection lang={lang} />
        <FaqSection lang={lang} />
        <TwilightClosingBand />
      </main>

      <EditorialFooter lang={lang} onOpenBooking={openBooking} />

      <nav
        aria-label="Quick mobile contact"
        className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-3 border-t border-[#191714]/15 bg-[#F6F3EC]/96 backdrop-blur-md md:hidden"
      >
        <a
          href={BUSINESS_INFO.phonePrimaryHref}
          className="flex h-12 items-center justify-center border-r border-[#191714]/12 text-[12.5px] font-medium text-[#191714]"
        >
          {lang === 'te' ? 'కాల్' : 'Call'}
        </a>
        <a
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-12 items-center justify-center border-r border-[#191714]/12 text-[12.5px] font-medium text-[#191714]"
        >
          {lang === 'te' ? 'వాట్సాప్' : 'WhatsApp'}
        </a>
        <button
          type="button"
          onClick={() => openBooking()}
          className="flex h-12 items-center justify-center bg-[#123128] text-[12.5px] font-medium text-[#F6F3EC]"
        >
          {lang === 'te' ? 'బుక్' : 'Book'}
        </button>
      </nav>

      <BookingModal
        open={bookingOpen}
        lang={lang}
        initialService={selectedService}
        onClose={() => setBookingOpen(false)}
      />
    </div>
  )
}

export default App
