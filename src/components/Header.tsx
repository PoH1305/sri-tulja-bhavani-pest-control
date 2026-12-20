import React from 'react'
import { BUSINESS_INFO, Lang } from '../data/business'

interface HeaderProps {
  lang: Lang
  onToggleLang: () => void
  onOpenBooking: (service?: string) => void
}

export function Header({ lang, onToggleLang, onOpenBooking }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-[#191714]/12 bg-[#F6F3EC]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-3 px-5 sm:px-8 lg:px-12">
        <a
          href="#top"
          className="flex items-baseline gap-2.5 text-[#191714] min-w-0"
        >
          <span className="h-2 w-2 rounded-full bg-[#A62C24] shrink-0 translate-y-[-1px]" aria-hidden="true" />
          <span className="font-editorial text-[16px] sm:text-[18px] font-bold leading-none tracking-[-0.025em] text-[#191714] truncate">
            {lang === 'te' ? BUSINESS_INFO.nameTe : BUSINESS_INFO.name}
          </span>
          <span className="hidden md:inline text-[11px] uppercase tracking-[0.12em] text-[#5E584E]">
            {lang === 'te' ? 'పెస్ట్ కంట్రోల్ · హైదరాబాద్' : 'Pest Control · Hyderabad'}
          </span>
        </a>

        <div className="flex items-center gap-3 sm:gap-5 shrink-0">
          <button
            type="button"
            onClick={onToggleLang}
            aria-label={lang === 'en' ? 'Switch language to Telugu' : 'Switch language to English'}
            className="h-8 border border-[#191714]/20 px-2.5 text-[11.5px] font-medium text-[#191714] hover:border-[#123128] cursor-pointer"
          >
            {lang === 'en' ? 'తెలుగు' : 'EN'}
          </button>

          <a
            href={BUSINESS_INFO.phonePrimaryHref}
            className="hidden sm:inline text-[13px] font-medium text-[#191714] hover:text-[#A62C24] tabular-nums"
          >
            {BUSINESS_INFO.phonePrimary}
          </a>

          <button
            type="button"
            onClick={() => onOpenBooking()}
            className="h-9 bg-[#123128] px-3.5 sm:px-4 text-[12.5px] font-medium text-[#F6F3EC] hover:bg-[#0B211A] cursor-pointer"
          >
            {lang === 'te' ? 'తనిఖీ బుక్ చేయండి' : 'Book Inspection'}
          </button>
        </div>
      </div>
    </header>
  )
}
