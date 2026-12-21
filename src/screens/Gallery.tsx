import { ArrowRight01Icon, Moon02Icon, Sun01Icon } from '@hugeicons/core-free-icons'

import { GlassBadge, GlassButton, GlassCard } from '@/components/liquid-glass'

import { navigate, type Tab } from '../store'
import { I, Panel, Screen } from '../ui'

type Item = { name: string; verb: string; tab: Tab | 'splash'; anchor: string; where: string }

export const ITEMS: Item[] = [
  { name: 'Button', verb: 'press', tab: 'today', anchor: 'button', where: 'Today: quick shortcuts' },
  { name: 'Action Button', verb: 'merge', tab: 'today', anchor: 'action', where: 'Today: Log a glass of water' },
  { name: 'Tabs', verb: 'travel', tab: 'studio', anchor: 'tabs', where: 'Studio: Sound or Light, and the bar below' },
  { name: 'Badge', verb: 'flow', tab: 'today', anchor: 'badge', where: 'Today: the bell' },
  { name: 'Slide to Confirm', verb: 'drag', tab: 'trips', anchor: 'slide-book', where: 'Trips: Slide to book, and the lock screen' },
  { name: 'Card', verb: 'hold', tab: 'today', anchor: 'card', where: 'Today: weather, agenda and the boarding pass' },
  { name: 'Slider', verb: 'slide', tab: 'studio', anchor: 'slider', where: 'Studio: volume, warmth, brightness' },
  { name: 'Switch', verb: 'flip', tab: 'studio', anchor: 'switch', where: 'Studio: rooms; Settings: dark mode' },
  { name: 'Checkbox', verb: 'tick', tab: 'trips', anchor: 'checkbox', where: 'Trips: packing list' },
  { name: 'Select', verb: 'stretch', tab: 'trips', anchor: 'select', where: 'Trips: cabin class; Settings: units' },
  { name: 'Button Group', verb: 'share', tab: 'studio', anchor: 'group', where: 'Studio: Focus, Chill, Party' },
  { name: 'Dropdown Menu', verb: 'open', tab: 'cafe', anchor: 'dropdown', where: 'Café: milk' },
  { name: 'Popover', verb: 'unfold', tab: 'cafe', anchor: 'popover', where: 'Café: nutrition' },
  { name: 'Menu', verb: 'grow', tab: 'cafe', anchor: 'menu', where: 'Café: size' },
  { name: 'Search', verb: 'find', tab: 'trips', anchor: 'search', where: 'Trips: destinations' },
  { name: 'Input', verb: 'type', tab: 'trips', anchor: 'input', where: 'Trips: passenger name' },
  { name: 'Dialog', verb: 'rise', tab: 'cafe', anchor: 'dialog', where: 'Café: place order; Settings: reset' },
  { name: 'Accordion', verb: 'part', tab: 'cafe', anchor: 'accordion', where: 'Café: good to know; Settings: about' },
  { name: 'Toast', verb: 'arrive', tab: 'today', anchor: 'toast', where: 'Today: and everywhere something happens' },
  { name: 'Date Reel', verb: 'spin', tab: 'trips', anchor: 'datereel', where: 'Trips: departure date' },
  { name: 'Sweep', verb: 'turn', tab: 'settings', anchor: 'theme', where: 'Settings: dark mode; lock, Party, pay, book' },
]

export function Gallery() {
  return (
    <Screen eyebrow="21 components" title="Gallery">
      <Panel title="Standalone: the basics">
        <div className="flex flex-col items-center gap-4">
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <GlassButton tint={0.34} size="sm">Clear sm</GlassButton>
            <GlassButton tint={0.34} material="tinted" className="bg-[#0a6cff] text-white">
              Tinted md
            </GlassButton>
            <GlassButton tint={0.34} size="lg" icon={<I icon={Sun01Icon} />} iconPosition="start">
              With icon
            </GlassButton>
          </div>
          <div className="flex w-full gap-3">
            <GlassCard tint={0.4} className="flex h-28 min-w-0 flex-1 flex-col justify-between p-3.5">
              <p className="text-[12px] font-semibold opacity-75">Frosted, blur 3</p>
              <I icon={Moon02Icon} size={26} />
            </GlassCard>
            <GlassCard blur={0} tint={0.16} className="flex h-28 min-w-0 flex-1 flex-col justify-between p-3.5">
              <p className="text-[12px] font-semibold opacity-90">Clear, blur 0</p>
              <I icon={Sun01Icon} size={26} />
            </GlassCard>
          </div>
          <div className="flex flex-wrap justify-center gap-5 py-2">
            {[['Orange', 'New', 'bg-orange-700'], ['Violet', 'Beta', 'bg-violet-700']].map(([name, word, bg]) => (
              <span key={name} className="relative inline-block rounded-2xl bg-white/15 px-6 py-3.5 text-[14px] font-semibold">
                {name}
                <GlassBadge fixed tint={1} className={`absolute -top-2.5 -right-4 ${bg} text-white`}>{word}</GlassBadge>
              </span>
            ))}
          </div>
        </div>
      </Panel>

      <Panel title="Where each one lives">
        <ol className="flex flex-col divide-y divide-current/10">
          {ITEMS.map((it, i) => (
            <li key={it.name}>
              <button type="button" onClick={() => navigate(it.tab as Tab, it.anchor)} className="press flex w-full items-center gap-3 py-3 text-left">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white/15 text-[12px] font-bold tabular-nums">{i + 1}</span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-baseline gap-2">
                    <span className="text-[16px] font-semibold">{it.name}</span>
                    <span className="eyebrow !tracking-[0.1em]">{it.verb}</span>
                  </span>
                  <span className="block text-[12.5px] leading-snug text-ink-3">{it.where}</span>
                </span>
                <I icon={ArrowRight01Icon} size={18} className="shrink-0 opacity-70" />
              </button>
            </li>
          ))}
        </ol>
      </Panel>

      <p className="px-4 text-center text-[12px] leading-relaxed text-ink-3">
        Liquid Glass by Bilal Gürşen, MIT. Sweep wave: Distortion Waves by Jakub Antalik, MIT. Plus the rolling Counter on Today.
      </p>
    </Screen>
  )
}
