import { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'

import { GlassSlideToConfirm } from '@/components/liquid-glass'
import { SWEEP, pullPage, sweepFrom, sweepPage } from '@/components/liquid-glass/glass-sweep'

const clock = () => new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit', hour12: false })
const day = () => new Date().toLocaleDateString([], { weekday: 'long', day: 'numeric', month: 'long' })

/** The landing-page hero of the library, faithfully: slide, the page leans in, a ring of colour sweeps out. */
export function Splash({ onOpen }: { onOpen: () => void }) {
  const slide = useRef<HTMLDivElement>(null)
  const [time, setTime] = useState(clock)

  useEffect(() => {
    const id = window.setInterval(() => setTime(clock()), 10_000)
    return () => clearInterval(id)
  }, [])

  // The page leans in towards the thumb as it is pulled.
  useEffect(() => {
    const thumb = slide.current?.querySelector('[role="slider"]')
    if (thumb) return pullPage(thumb, 'center')
  }, [])

  const open = () => {
    const thumb = slide.current?.querySelector('[role="slider"]')
    // the page gets the time it takes to lean in
    const work = new Promise<void>((leaned) => window.setTimeout(leaned, SWEEP.gather))
    const change = () => flushSync(onOpen)
    try {
      const played =
        !!thumb &&
        sweepPage({
          ...sweepFrom(thumb, 'center'),
          under: null,
          colors: null,
          tune: { edge: 30, tones: 0.15, linger: 0.3, sink: 1, beat: 380 },
          work,
          change,
        })
      if (played) return work
    } catch (error) {
      console.warn('sweep failed, swapping instead', error)
    }
    // No View Transitions (iOS Safari before 18), reduced motion or no WebGL2: just swap.
    return new Promise<void>((done) => window.setTimeout(done, 520)).then(onOpen)
  }

  return (
    <main
      className="absolute inset-0 z-[1] flex flex-col items-center justify-between text-center"
      style={{ padding: 'calc(var(--sat) + 40px) 24px calc(var(--sab) + 44px)' }}
      data-screen="splash"
    >
      <div className="rise">
        <p className="shadow-text text-[17px] font-semibold tracking-wide text-ink-2">{day()}</p>
        <p className="shadow-text mt-1 text-[104px] leading-none font-extralight tracking-tight text-ink tabular-nums">{time}</p>
      </div>

      <div className="rise" style={{ animationDelay: '0.12s' }}>
        <h1 className="font-display shadow-text text-[58px] leading-[0.95] font-semibold tracking-tight text-ink italic">Glasshouse</h1>
        <p className="shadow-text mx-auto mt-3 max-w-[17rem] text-balance text-[18px] leading-snug font-semibold text-ink" style={{ textShadow: "0 1px 3px rgba(10,4,30,.55), 0 2px 22px rgba(10,4,30,.5)" }}>A pocket day, made entirely of glass.</p>
      </div>

      <div ref={slide} className="flex w-full justify-center" data-gallery="slide">
        {/* room for the thumb's shadow; the page leans in around this box */}
        <div data-sweep-keep="" className="-mx-20 -mt-12 -mb-28 box-content w-full max-w-sm rounded-[80px] px-20 pt-12 pb-28">
          <div className="rounded-full bg-black/35 ring-1 ring-white/35 backdrop-blur-sm">
            <GlassSlideToConfirm size="xl" fill={false} pendingLabel="Opening" successLabel="Opening" onConfirm={open} className="w-full">
              Slide to open
            </GlassSlideToConfirm>
          </div>
        </div>
      </div>
    </main>
  )
}
