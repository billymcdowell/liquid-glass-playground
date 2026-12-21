import { Airplane01Icon, Coffee02Icon, GridViewIcon, Home01Icon, Settings01Icon, SlidersHorizontalIcon } from '@hugeicons/core-free-icons'
import { useEffect } from 'react'

import { GlassTabs } from '@/components/liquid-glass'
import { GlassToaster } from '@/components/liquid-glass/glass-toast'

import { Backdrop } from './Backdrop'
import { Cafe } from './screens/Cafe'
import { Gallery } from './screens/Gallery'
import { Settings } from './screens/Settings'
import { Splash } from './screens/Splash'
import { Studio } from './screens/Studio'
import { Today } from './screens/Today'
import { Trips } from './screens/Trips'
import { navigate, setLocked, useLocked, useNav, type Tab } from './store'
import { I } from './ui'

const TABS: { value: Tab; label: string; icon: Parameters<typeof I>[0]['icon'] }[] = [
  { value: 'today', label: 'Today', icon: Home01Icon },
  { value: 'studio', label: 'Studio', icon: SlidersHorizontalIcon },
  { value: 'trips', label: 'Trips', icon: Airplane01Icon },
  { value: 'cafe', label: 'Café', icon: Coffee02Icon },
  { value: 'gallery', label: 'Gallery', icon: GridViewIcon },
  { value: 'settings', label: 'Settings', icon: Settings01Icon },
]

const SCREENS: Record<Tab, () => React.JSX.Element> = { today: Today, studio: Studio, trips: Trips, cafe: Cafe, gallery: Gallery, settings: Settings }

export function App() {
  const locked = useLocked()
  const { tab, anchor, n } = useNav()
  const Screen = SCREENS[tab]

  // The Gallery jumps to where a component is used: scroll there and light it up.
  useEffect(() => {
    if (!anchor) return
    let tries = 0
    const find = () => {
      const el = document.querySelector<HTMLElement>(`.screen [data-gallery="${anchor}"]`)
      if (!el) return tries++ < 12 ? void window.setTimeout(find, 80) : undefined
      el.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
      el.classList.remove('flash')
      void el.offsetWidth
      el.classList.add('flash')
      window.setTimeout(() => el.classList.remove('flash'), 1800)
    }
    window.setTimeout(find, 120)
  }, [anchor, n])

  return (
    <>
      <Backdrop scene={locked ? 'splash' : tab} />
      {locked ? (
        <Splash
          onOpen={() => {
            navigate('today')
            setLocked(false)
          }}
        />
      ) : (
        <>
          <Screen key={tab} />
          <nav className="pointer-events-none fixed inset-x-0 z-20 flex justify-center" style={{ bottom: 'calc(var(--sab) + 10px)' }} aria-label="Sections">
            <div className="pointer-events-auto rounded-full border border-white/25 bg-white/10 [[data-theme=light]_&]:bg-white/70 p-0.5 shadow-[0_12px_34px_-10px_rgba(10,4,30,0.55)] backdrop-blur-xl" data-gallery="tabbar">
              <GlassTabs
                aria-label="Sections"
                size="lg"
                value={tab}
                onValueChange={(v) => v && navigate(v as Tab)}
                options={TABS.map((t) => ({ value: t.value, 'aria-label': t.label, label: <I icon={t.icon} size={22} /> }))}
              />
            </div>
          </nav>
        </>
      )}
      <GlassToaster side="top" align="center" offset={56} title="Notifications" />
    </>
  )
}
