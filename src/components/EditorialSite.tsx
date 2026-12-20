import React, { useEffect, useRef, useState } from 'react'
import { ChevronDown, MapPin, MessageCircle, Phone } from 'lucide-react'
import heroInspectionImg from '../assets/hero-inspection.webp'
import cabinetGelImg from '../assets/cabinet-gel-treatment.webp'
import gardenPerimeterImg from '../assets/garden-perimeter.webp'
import {
  BUSINESS_INFO,
  FAQ_ITEMS,
  LOCALITIES,
  Lang,
  SERVICES,
  buildWhatsAppUrl,
  formatINR,
} from '../data/business'
import { Reveal } from './ScrollReveal'

const PROCESS = [
  {
    step: '01',
    title: 'Site Inspection',
    titleTe: 'స్థలం తనిఖీ',
    body: 'We check affected rooms, kitchens, plumbing shafts, woodwork, and balconies to identify the pest type, nesting areas, and entry points.',
    bodyTe: 'సమస్య ఉన్న గదులు, వంటగది, పైపుల దగ్గర, చెక్క ఫర్నిచర్ మరియు బాల్కనీలను తనిఖీ చేసి పురుగుల రకాన్ని మరియు ప్రవేశ మార్గాలను గుర్తిస్తాము.',
  },
  {
    step: '02',
    title: 'Targeted Treatment for Pest-Affected Areas',
    titleTe: 'ప్రభావిత ప్రదేశాలకు తగిన ట్రీట్‌మెంట్',
    body: 'We explain the recommended treatment method, any preparation needed, and re-entry timing before starting work.',
    bodyTe: 'పని ప్రారంభించే ముందు ట్రీట్‌మెంట్ విధానం, అవసరమైన జాగ్రత్తలు మరియు తిరిగి గదిలోకి ప్రవేశించే సమయాన్ని స్పష్టంగా వివరిస్తాము.',
  },
  {
    step: '03',
    title: 'After-Care & Follow-Up Support',
    titleTe: 'పని తర్వాత సూచనలు & సహకారం',
    body: 'Once work is completed, you receive clear after-care instructions and a direct phone number if follow-up service is required.',
    bodyTe: 'ట్రీట్‌మెంట్ పూర్తయిన తర్వాత జాగ్రత్తల సూచనలతో పాటు ఫాలో-అప్ అవసరమైతే నేరుగా సంప్రదించడానికి ఫోన్ నంబర్ ఇస్తాము.',
  },
]

const PRACTICAL_POINTS = [
  {
    label: 'Direct Local Dispatch',
    labelTe: 'స్థానిక సర్వీస్ బృందం',
    text: 'Based in Jayaram Nagar Colony, Quthbullapur (Opp. Yellamma Temple), serving nearby areas and Greater Hyderabad.',
    textTe: 'జయరామ్ నగర్ కాలనీ, ఎల్లమ్మ గుడి ఎదురుగా, కుత్బుల్లాపూర్ కేంద్రంగా పరిసర ప్రాంతాలు మరియు హైదరాబాద్ అంతటా సేవలు.',
  },
  {
    label: 'Clear Pricing Before Work',
    labelTe: 'పని ముందు స్పష్టమైన ధర',
    text: 'Starting rates are listed upfront. Exact cost is confirmed after inspecting property size and infestation level.',
    textTe: 'ప్రారంభ ధరలు ముందే చూపబడ్డాయి. స్థలం విస్తీర్ణం మరియు సమస్య స్థాయిని బట్టి తుది ధర పని ముందుగా ఖరారు చేస్తాము.',
  },
  {
    label: 'Transparent Preparation',
    labelTe: 'తయారీ విధానం వివరణ',
    text: 'Product usage, ventilation, and re-entry instructions depend on the treatment selected and are shared beforehand.',
    textTe: 'వాడే మందు, గాలి ప్రసరణ మరియు రీ-ఎంట్రీ సూచనలు ట్రీట్‌మెంట్ రకాన్ని బట్టి ముందుగానే తెలియజేస్తాము.',
  },
]

function useParallax(speed = 0.1) {
  const ref = useRef<HTMLDivElement>(null)
  const [y, setY] = useState(0)

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    let raf = 0
    const onScroll = () => {
      if (raf) return
      raf = window.requestAnimationFrame(() => {
        const el = ref.current
        if (el) {
          const rect = el.getBoundingClientRect()
          const vh = window.innerHeight || 1
          const delta = rect.top + rect.height / 2 - vh / 2
          setY(Math.max(-60, Math.min(60, -delta * speed)))
        }
        raf = 0
      })
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) window.cancelAnimationFrame(raf)
    }
  }, [speed])

  return { ref, y }
}

export function HeroEditorial({
  lang,
  onOpenBooking,
}: {
  lang: Lang
  onOpenBooking: (service?: string) => void
}) {
  const heroParallax = useParallax(0.1)
  const whatsappUrl = buildWhatsAppUrl()

  return (
    <section id="top" className="bg-[#F6F3EC] pt-10 pb-16 sm:pt-14 sm:pb-20">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-8 pb-10 sm:pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Reveal delay={30}>
              <p className="text-[11.5px] uppercase tracking-[0.12em] text-[#5E584E]">
                <span className="text-[#A62C24] font-medium">
                  {lang === 'te' ? 'కుత్బుల్లాపూర్, హైదరాబాద్' : 'Quthbullapur, Hyderabad'}
                </span>
                <span className="mx-2 text-[#191714]/25">/</span>
                {lang === 'te' ? 'పిన్ 500 055 · గృహ & కమర్షియల్' : 'PIN 500 055 · Residential & Commercial'}
              </p>
            </Reveal>
            <Reveal delay={90}>
              <h1
                className="mt-4 font-editorial text-[#191714]"
                style={{
                  fontSize: 'clamp(2.2rem, 4.4vw, 3.65rem)',
                  lineHeight: 1.08,
                  letterSpacing: '-0.03em',
                }}
              >
                {lang === 'te'
                  ? 'హైదరాబాద్‌లో నమ్మకమైన పెస్ట్ కంట్రోల్ సర్వీసులు'
                  : 'Professional Pest Control Services in Hyderabad'}
              </h1>
            </Reveal>
          </div>

          <div className="lg:col-span-4 lg:pb-1">
            <Reveal delay={140}>
              <p className="max-w-[40ch] text-[15px] leading-[1.6] text-[#5E584E]">
                {lang === 'te'
                  ? `${BUSINESS_INFO.fullNameTe} ద్వారా ఇళ్లు, అపార్ట్‌మెంట్లు, ఆఫీసులు మరియు షాపుల కోసం తనిఖీ, ట్రీట్‌మెంట్ మరియు నిర్వహణ సేవలు.`
                  : `Inspection, targeted treatment, and scheduled maintenance for homes, apartments, offices, and commercial properties by ${BUSINESS_INFO.fullName}.`}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <a
                  href={BUSINESS_INFO.phonePrimaryHref}
                  aria-label={`Call ${BUSINESS_INFO.phonePrimary}`}
                  className="inline-flex h-10 items-center gap-2 bg-[#123128] px-4 text-[13px] font-medium text-[#F6F3EC] hover:bg-[#0B211A]"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{lang === 'te' ? 'కాల్ చేయండి' : 'Call Now'}</span>
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-2 border border-[#191714]/25 px-4 text-[13px] font-medium text-[#191714] hover:border-[#123128] hover:text-[#123128]"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{lang === 'te' ? 'వాట్సాప్' : 'WhatsApp'}</span>
                </a>
                <button
                  type="button"
                  onClick={() => onOpenBooking()}
                  className="text-[13px] font-medium text-[#191714] underline underline-offset-4 hover:text-[#A62C24] cursor-pointer"
                >
                  {lang === 'te' ? 'తనిఖీ షెడ్యూల్ చేయండి' : 'Schedule inspection'}
                </button>
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal delay={160} direction="none">
          <div
            ref={heroParallax.ref}
            className="relative w-full overflow-hidden bg-[#EFEAE0] aspect-[16/10] sm:aspect-[16/8.2]"
          >
            <img
              src={heroInspectionImg}
              alt="Pest control technician inspecting wooden baseboard corner with flashlight in a Hyderabad home"
              decoding="async"
              className="h-[114%] w-full object-cover object-center -mt-[7%]"
              style={{
                transform: `translate3d(0, ${heroParallax.y.toFixed(1)}px, 0)`,
                willChange: 'transform',
              }}
            />
          </div>
          <p className="mt-2.5 text-[11px] uppercase tracking-[0.09em] text-[#5E584E]">
            {lang === 'te'
              ? 'పని ముందు స్థలం తనిఖీ · సర్వీస్ నమూనా చిత్రం'
              : 'Site inspection before treatment · Representative illustration of service'}
          </p>
        </Reveal>
      </div>
    </section>
  )
}

export function PracticalOverviewBand({ lang }: { lang: Lang }) {
  return (
    <section className="border-t border-[#191714]/12 bg-[#EFEAE0]/55 py-16 sm:py-20">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
          {PRACTICAL_POINTS.map((pt, idx) => (
            <Reveal key={pt.label} delay={idx * 70}>
              <div className="border-t border-[#191714]/20 pt-5">
                <h2 className="text-[13px] font-semibold uppercase tracking-[0.09em] text-[#123128]">
                  {lang === 'te' ? pt.labelTe : pt.label}
                </h2>
                <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#5E584E]">
                  {lang === 'te' ? pt.textTe : pt.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function ServicesIndex({
  lang,
  onOpenBooking,
}: {
  lang: Lang
  onOpenBooking: (service?: string) => void
}) {
  return (
    <section id="services" className="scroll-mt-20 border-t border-[#191714]/12 bg-[#F6F3EC] py-20 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <Reveal>
            <p className="text-[11.5px] uppercase tracking-[0.12em] text-[#5E584E]">
              {lang === 'te' ? 'సర్వీసులు & ప్రారంభ ధరలు' : 'Services & Starting Rates'}
            </p>
            <h2
              className="mt-3 font-editorial text-[#191714]"
              style={{
                fontSize: 'clamp(1.75rem, 3vw, 2.55rem)',
                lineHeight: 1.12,
              }}
            >
              {lang === 'te' ? 'రూపాయలలో స్పష్టమైన ధరలు' : 'Pest Control Services in Rupees'}
            </h2>
          </Reveal>
          <Reveal delay={60}>
            <p className="max-w-[38ch] text-[13.5px] leading-[1.6] text-[#5E584E]">
              {lang === 'te'
                ? 'ఇవి సాధారణ ఇళ్లకు ప్రారంభ ధరలు. స్థలం విస్తీర్ణం మరియు సమస్య తీవ్రతను బట్టి తుది ధర నిర్ణయించబడుతుంది.'
                : 'Starting prices for standard residential properties. Final quote depends on total area, pest severity, and treatment plan.'}
            </p>
          </Reveal>
        </div>

        <div className="mt-12 border-t border-[#191714]/18">
          {SERVICES.map((svc, idx) => (
            <Reveal key={svc.index} delay={idx * 45}>
              <div className="grid grid-cols-1 gap-3 border-b border-[#191714]/14 py-7 sm:grid-cols-12 sm:items-center sm:gap-6">
                <div className="sm:col-span-1">
                  <span className="text-[12px] font-medium text-[#A62C24] tabular-nums">
                    {svc.index}
                  </span>
                </div>
                <div className="sm:col-span-3">
                  <h3 className="font-editorial text-[19px] leading-[1.28] text-[#191714]">
                    {lang === 'te' ? svc.nameTe : svc.name}
                  </h3>
                </div>
                <div className="sm:col-span-5">
                  <p className="text-[14px] leading-[1.6] text-[#5E584E]">
                    {lang === 'te' ? svc.detailTe : svc.detail}
                  </p>
                </div>
                <div className="sm:col-span-2 sm:text-right">
                  {svc.price ? (
                    <>
                      <p className="font-editorial text-[22px] leading-none text-[#123128] tabular-nums">
                        {formatINR(svc.price)}
                      </p>
                      <p className="mt-1 text-[11px] uppercase tracking-[0.08em] text-[#5E584E]">
                        {lang === 'te' ? svc.unitTe : svc.unit}
                      </p>
                    </>
                  ) : (
                    <p className="text-[12px] uppercase tracking-[0.08em] text-[#5E584E]">
                      {lang === 'te' ? svc.unitTe : svc.unit}
                    </p>
                  )}
                </div>
                <div className="sm:col-span-1 sm:text-right">
                  <button
                    type="button"
                    onClick={() => onOpenBooking(svc.name)}
                    className="border-b border-[#191714] pb-0.5 text-[12.5px] font-medium text-[#191714] hover:border-[#A62C24] hover:text-[#A62C24] cursor-pointer"
                  >
                    {lang === 'te' ? 'విచారణ' : 'Inquire'}
                  </button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function CraftSplitSection({ lang }: { lang: Lang }) {
  return (
    <section className="border-t border-[#191714]/12 bg-[#EFEAE0]/45 py-20 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 lg:items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <Reveal direction="none">
              <div className="overflow-hidden bg-[#EFEAE0] aspect-[3/4]">
                <img
                  src={cabinetGelImg}
                  alt="Technician applying precision pest control gel along a modular kitchen cabinet hinge"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover photo-zoom"
                />
              </div>
              <p className="mt-2.5 text-[11px] uppercase tracking-[0.09em] text-[#5E584E]">
                {lang === 'te'
                  ? 'వంటగది క్యాబినెట్ జెల్ అప్లికేషన్ · నమూనా చిత్రం'
                  : 'Targeted kitchen cabinet gel application · Illustrative service image'}
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-7 lg:pl-4">
            <Reveal>
              <p className="text-[11.5px] uppercase tracking-[0.12em] text-[#5E584E]">
                {lang === 'te' ? 'విధానం' : 'Process'}
              </p>
              <h2
                className="mt-3 font-editorial text-[#191714]"
                style={{
                  fontSize: 'clamp(1.75rem, 3vw, 2.55rem)',
                  lineHeight: 1.12,
                }}
              >
                {lang === 'te'
                  ? 'మా పెస్ట్ కంట్రోల్ సర్వీస్ ఎలా పని చేస్తుంది'
                  : 'How Our Pest Control Service Works'}
              </h2>
            </Reveal>

            <div className="mt-12 divide-y divide-[#191714]/14 border-y border-[#191714]/14">
              {PROCESS.map((item, idx) => (
                <Reveal key={item.step} delay={idx * 75}>
                  <div className="grid grid-cols-1 gap-3 py-9 sm:grid-cols-12 sm:gap-6">
                    <div className="sm:col-span-2">
                      <span className="font-editorial text-[32px] leading-none text-[#A62C24] tabular-nums">
                        {item.step}
                      </span>
                    </div>
                    <div className="sm:col-span-10">
                      <h3 className="font-editorial text-[20px] sm:text-[22px] leading-[1.24] text-[#191714]">
                        {lang === 'te' ? item.titleTe : item.title}
                      </h3>
                      <p className="mt-2.5 max-w-[56ch] text-[15px] leading-[1.65] text-[#5E584E]">
                        {lang === 'te' ? item.bodyTe : item.body}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={140}>
              <p className="mt-8 text-[13.5px] leading-[1.6] text-[#5E584E]">
                {lang === 'te'
                  ? 'గమనిక: భద్రతా సూచనలు, క్యాబినెట్ తయారీ మరియు రీ-ఎంట్రీ సమయాలు వాడే మందు మరియు పురుగు రకాన్ని బట్టి మారుతాయి. మా బృందం పని ముందు ఖచ్చితమైన సూచనలు ఇస్తుంది.'
                  : 'Note: Safety precautions, cabinet preparation, and re-entry times vary by product and pest type. Our team confirms exact instructions on-site before treatment begins.'}
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}

export function FaqSection({ lang }: { lang: Lang }) {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id)

  return (
    <section className="border-t border-[#191714]/12 bg-[#F6F3EC] py-20 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Reveal>
              <p className="text-[11.5px] uppercase tracking-[0.12em] text-[#5E584E]">
                {lang === 'te' ? 'సాధారణ ప్రశ్నలు' : 'Common Questions'}
              </p>
              <h2
                className="mt-3 font-editorial text-[#191714]"
                style={{
                  fontSize: 'clamp(1.65rem, 2.8vw, 2.25rem)',
                  lineHeight: 1.15,
                }}
              >
                {lang === 'te' ? 'తరచుగా అడిగే ప్రశ్నలు' : 'Frequently Asked Questions'}
              </h2>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <div className="border-t border-[#191714]/18">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openId === item.id
                return (
                  <div key={item.id} className="border-b border-[#191714]/14">
                    <button
                      type="button"
                      onClick={() => setOpenId((prev) => (prev === item.id ? null : item.id))}
                      aria-expanded={isOpen}
                      aria-controls={`${item.id}-panel`}
                      id={`${item.id}-btn`}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left cursor-pointer"
                    >
                      <span className="font-editorial text-[17.5px] sm:text-[18.5px] text-[#191714]">
                        {lang === 'te' ? item.qTe : item.q}
                      </span>
                      <ChevronDown
                        aria-hidden="true"
                        className={`h-4 w-4 shrink-0 text-[#5E584E] transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#123128]' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div
                        id={`${item.id}-panel`}
                        role="region"
                        aria-labelledby={`${item.id}-btn`}
                        className="pb-5 pr-6 text-[14.5px] leading-[1.65] text-[#5E584E]"
                      >
                        {lang === 'te' ? item.aTe : item.a}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function TwilightClosingBand() {
  const twilightParallax = useParallax(0.08)

  return (
    <section className="relative overflow-hidden bg-[#123128]">
      <div
        ref={twilightParallax.ref}
        className="relative w-full aspect-[16/9] sm:aspect-[21/8] overflow-hidden"
      >
        <img
          src={gardenPerimeterImg}
          alt="Technician treating exterior garden hedge and compound wall perimeter outside a Hyderabad home"
          loading="lazy"
          decoding="async"
          className="h-[116%] w-full object-cover object-center -mt-[8%]"
          style={{
            transform: `translate3d(0, ${twilightParallax.y.toFixed(1)}px, 0)`,
            willChange: 'transform',
          }}
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#123128] via-[#123128]/20 to-transparent"
          aria-hidden="true"
        />
      </div>
    </section>
  )
}

export function EditorialFooter({
  lang,
  onOpenBooking,
}: {
  lang: Lang
  onOpenBooking: (service?: string) => void
}) {
  const whatsappUrl = buildWhatsAppUrl()

  return (
    <footer className="bg-[#123128] text-[#F6F3EC] pt-8 pb-24 md:pb-14">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-8 border-b border-[#F6F3EC]/18 pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="text-[11.5px] uppercase tracking-[0.12em] text-[#F6F3EC]/65">
                {lang === 'te' ? 'సంప్రదించండి' : 'Contact & Dispatch'}
              </p>
              <h2
                className="mt-3 font-editorial text-[#F6F3EC]"
                style={{
                  fontSize: 'clamp(1.9rem, 3.6vw, 3rem)',
                  lineHeight: 1.1,
                }}
              >
                {lang === 'te'
                  ? 'తనిఖీ కోసం కాల్ లేదా వాట్సాప్ చేయండి.'
                  : 'Call or WhatsApp to schedule an inspection.'}
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-5 flex flex-wrap gap-3 lg:justify-end">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 bg-[#F6F3EC] px-5 text-[13.5px] font-medium text-[#123128] hover:bg-[#EFEAE0]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>{lang === 'te' ? 'వాట్సాప్‌లో మెసేజ్ చేయండి' : 'Message on WhatsApp'}</span>
            </a>
            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="inline-flex h-11 items-center border border-[#F6F3EC]/35 px-5 text-[13.5px] font-medium text-[#F6F3EC] hover:bg-[#F6F3EC]/10 cursor-pointer"
            >
              {lang === 'te' ? 'కాల్‌బ్యాక్ కోరండి' : 'Request Callback'}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-10 py-12 lg:grid-cols-12">
          {/* Address + Contact */}
          <div className="lg:col-span-4">
            <p className="font-editorial text-[22px] leading-[1.2] text-[#F6F3EC]">
              {lang === 'te' ? BUSINESS_INFO.fullNameTe : BUSINESS_INFO.fullName}
            </p>
            <p className="mt-3 text-[14px] leading-[1.65] text-[#F6F3EC]/78">
              {BUSINESS_INFO.addressLine1}
              <br />
              {BUSINESS_INFO.addressLine2}
              <br />
              {BUSINESS_INFO.cityLine}
            </p>
            <a
              href={BUSINESS_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 text-[13px] font-medium text-[#F6F3EC] underline underline-offset-4 hover:text-[#EFEAE0]"
            >
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{lang === 'te' ? 'గూగుల్ మ్యాప్స్‌లో చూడండి' : 'Open in Google Maps'}</span>
            </a>

            <div className="mt-6 space-y-2 border-t border-[#F6F3EC]/15 pt-5 text-[14.5px] tabular-nums">
              <a href={BUSINESS_INFO.phonePrimaryHref} className="block text-[#F6F3EC] hover:underline">
                {BUSINESS_INFO.phonePrimary}
              </a>
              <a href={BUSINESS_INFO.phoneSecondaryHref} className="block text-[#F6F3EC] hover:underline">
                {BUSINESS_INFO.phoneSecondary}
              </a>
              <a
                href={`mailto:${BUSINESS_INFO.email}`}
                className="block pt-1 text-[13.5px] text-[#F6F3EC]/80 hover:text-[#F6F3EC] break-all"
              >
                {BUSINESS_INFO.email}
              </a>
            </div>
            <p className="mt-3 text-[12px] text-[#F6F3EC]/55">
              {lang === 'te'
                ? 'నేటి తనిఖీ సమయం కోసం కాల్ చేయండి.'
                : 'Call to confirm today’s inspection availability.'}
            </p>
          </div>

          {/* Service Areas */}
          <div className="lg:col-span-3">
            <p className="text-[11px] uppercase tracking-[0.12em] text-[#F6F3EC]/55">
              {lang === 'te' ? 'సేవా ప్రాంతాలు' : 'Service Areas in Hyderabad'}
            </p>
            <p className="mt-4 text-[13.5px] leading-[1.8] text-[#F6F3EC]/75">
              {LOCALITIES.join(' · ')}
            </p>
          </div>

          {/* Compact Google Maps Embed */}
          <div className="lg:col-span-5">
            <p className="mb-3 text-[11px] uppercase tracking-[0.12em] text-[#F6F3EC]/55">
              {lang === 'te' ? 'కార్యాలయ స్థానం' : 'Office Location · Quthbullapur'}
            </p>
            <div className="overflow-hidden border border-[#F6F3EC]/20 bg-[#0B211A] aspect-[16/10]">
              <iframe
                title="Sri Tulja Bhavani Pest Control Management Services location in Quthbullapur, Hyderabad"
                src={BUSINESS_INFO.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full grayscale-[25%] contrast-[1.02]"
                style={{ border: 0 }}
              />
            </div>
          </div>
        </div>

        <div className="border-t border-[#F6F3EC]/14 pt-6 text-[12px] text-[#F6F3EC]/55">
          <p>© {new Date().getFullYear()} {BUSINESS_INFO.fullName}, Quthbullapur, Hyderabad.</p>
        </div>
      </div>
    </footer>
  )
}
