import React, { useEffect, useRef, useState } from 'react'

/**
 * Returns global document scroll progress (0..1), throttled via rAF.
 */
export function useGlobalScrollProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      setProgress(0)
      return
    }

    let rafId = 0
    const update = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const next = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0
      setProgress(next)
      rafId = 0
    }

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [])

  return progress
}

/**
 * Scroll-linked reveal wrapper.
 * Renders visibly by default (no stuck opacity:0 on SSR, print, or fast scroll),
 * and animates smoothly into view once observed on the client.
 */
export function Reveal({
  children,
  className = '',
  delay = 0,
  direction = 'up',
}: {
  children: React.ReactNode
  className?: string
  delay?: number
  direction?: 'up' | 'down' | 'left' | 'right' | 'scale' | 'none'
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [state, setState] = useState<'idle' | 'hidden' | 'visible'>('idle')

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      setState('visible')
      return
    }

    // If element is already in or above the viewport on mount, reveal cleanly without hiding.
    const rect = el.getBoundingClientRect()
    if (rect.top < window.innerHeight * 0.95) {
      setState('visible')
      return
    }

    setState('hidden')

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setState('visible')
          observer.unobserve(el)
        }
      },
      { threshold: 0.01, rootMargin: '0px 0px 80px 0px' }
    )

    observer.observe(el)
    const fallbackTimer = window.setTimeout(() => setState('visible'), 1200)
    return () => {
      observer.disconnect()
      window.clearTimeout(fallbackTimer)
    }
  }, [])

  const initialTransform =
    direction === 'up'
      ? 'translate3d(0, 18px, 0)'
      : direction === 'down'
      ? 'translate3d(0, -18px, 0)'
      : direction === 'left'
      ? 'translate3d(20px, 0, 0)'
      : direction === 'right'
      ? 'translate3d(-20px, 0, 0)'
      : direction === 'scale'
      ? 'scale(0.97) translate3d(0, 10px, 0)'
      : 'none'

  const style: React.CSSProperties =
    state === 'hidden'
      ? {
          opacity: 0,
          transform: initialTransform,
          willChange: 'transform, opacity',
        }
      : state === 'visible'
      ? {
          opacity: 1,
          transform: 'translate3d(0, 0, 0) scale(1)',
          transition: `opacity 550ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms, transform 650ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms`,
        }
      : {}

  return (
    <div ref={ref} className={`reveal-block ${className}`} style={style}>
      {children}
    </div>
  )
}

/**
 * Ultra-thin top scroll progress hairline.
 */
export function TopScrollProgressBar() {
  const progress = useGlobalScrollProgress()

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] bg-transparent"
    >
      <div
        className="h-full origin-left bg-[#A62C24]"
        style={{
          transform: `scaleX(${progress})`,
          transition: 'transform 60ms linear',
        }}
      />
    </div>
  )
}
