import { Airplane01Icon, Mail01Icon, UserIcon, Location01Icon, Backpack01Icon, Globe02Icon, BeachIcon, UmbrellaIcon } from '@hugeicons/core-free-icons'
import { Field, FieldLabel } from '@ui-sdk/react/field'
import { useRef } from 'react'

import { GlassButton, GlassCard, GlassSlideToConfirm } from '@/components/liquid-glass'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { GlassDateReel } from '@/components/liquid-glass/glass-date-reel'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassSearch, type GlassSearchLayer } from '@/components/liquid-glass/glass-search'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { toast } from '@/components/liquid-glass/glass-toast'

import { WAVES, play } from '../sweeps'
import { app, useApp } from '../store'
import { I, Panel, Screen, Spot } from '../ui'

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const pad = (n: number) => String(n).padStart(2, '0')
const isoDate = (offsetDays: number) => {
  const d = new Date()
  d.setDate(d.getDate() + offsetDays)
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

const city = (value: string, label: string, description: string, keywords: string[] = []) => ({ value, label, description, keywords })

const LAYERS: GlassSearchLayer[] = [
  {
    value: 'cities',
    label: 'Cities',
    icon: <I icon={Location01Icon} />,
    items: [
      city('lisbon', 'Lisbon', 'Portugal · 2h 40m', ['portugal', 'tram']),
      city('kyoto', 'Kyoto', 'Japan · 14h 10m', ['japan', 'temple']),
      city('reykjavik', 'Reykjavik', 'Iceland · 3h 05m', ['iceland', 'aurora']),
      city('marrakech', 'Marrakech', 'Morocco · 3h 50m', ['morocco', 'souk']),
      city('capetown', 'Cape Town', 'South Africa · 11h 45m', ['safari', 'table mountain']),
      city('newyork', 'New York', 'USA · 8h 10m', ['nyc', 'usa']),
    ],
  },
  {
    value: 'islands',
    label: 'Islands',
    icon: <I icon={BeachIcon} />,
    items: [
      city('santorini', 'Santorini', 'Greece · 3h 55m', ['greece', 'sunset']),
      city('bali', 'Bali', 'Indonesia · 17h 30m', ['indonesia', 'surf']),
      city('maui', 'Maui', 'Hawaii · 16h 20m', ['hawaii', 'beach']),
      city('madeira', 'Madeira', 'Portugal · 3h 55m', ['portugal', 'hike']),
    ],
  },
  {
    value: 'deals',
    label: 'Deals',
    icon: <I icon={UmbrellaIcon} />,
    // A slow layer: it answers a moment later and its results join the list then.
    search: (query, signal) =>
      new Promise((resolve) => {
        const deals = [
          city('porto', 'Porto weekend', 'Portugal · from £89', ['porto', 'wine', 'portugal']),
          city('split', 'Split in the sun', 'Croatia · from £119', ['croatia', 'split']),
          city('tbilisi', 'Tbilisi long weekend', 'Georgia · from £139', ['georgia', 'tbilisi']),
        ]
        const q = query.toLowerCase()
        const id = setTimeout(() => resolve(deals.filter((d) => d.label.toLowerCase().includes(q) || d.keywords.some((k) => k.includes(q)))), 450)
        signal.addEventListener('abort', () => clearTimeout(id))
      }),
  },
]

const CABINS = [
  { value: 'economy', label: 'Economy' },
  { value: 'premium', label: 'Premium economy' },
  { value: 'business', label: 'Business' },
  { value: 'first', label: 'First' },
]
const PACK = [
  ['passport', 'Passport and tickets', 'Check it twice'],
  ['charger', 'Chargers and adaptor', 'Phone, watch, camera'],
  ['sunscreen', 'Sunscreen', 'Factor 30 at least'],
  ['camera', 'Camera and spare cards', 'For the golden hour'],
] as const

function Barcode({ seed }: { seed: string }) {
  let h = 7
  for (const ch of seed) h = (h * 31 + ch.charCodeAt(0)) >>> 0
  const bars: number[] = []
  let x = 0
  for (let i = 0; i < 46; i++) {
    h = (h * 1664525 + 1013904223) >>> 0
    const w = 1 + (h >>> 28) % 3
    if (i % 2 === 0) bars.push(x, w)
    x += w
  }
  return (
    <svg viewBox={`0 0 ${x} 40`} preserveAspectRatio="none" className="h-12 w-full" aria-hidden>
      {Array.from({ length: bars.length / 2 }, (_, i) => (
        <rect key={i} x={bars[i * 2]} width={bars[i * 2 + 1]} height="40" fill="currentColor" />
      ))}
    </svg>
  )
}

function BoardingPass({ b }: { b: NonNullable<ReturnType<typeof app.get>['booking']> }) {
  const code = b.dest.replace(/[^A-Za-z]/g, '').slice(0, 3).toUpperCase()
  const when = new Date(b.depart + 'T09:15:00').toLocaleDateString([], { weekday: 'short', day: 'numeric', month: 'short' })
  const cabin = CABINS.find((c) => c.value === b.cabin)?.label ?? 'Economy'
  return (
    <Spot id="pass">
      <GlassCard className="rise p-5" aria-label={`Boarding pass to ${b.dest}`}>
        <div className="flex items-center justify-between text-[12px] font-bold tracking-[0.14em] uppercase opacity-70">
          <span className="flex items-center gap-1.5">
            <I icon={Airplane01Icon} size={14} /> Glasshouse Air
          </span>
          <span>Boarding pass</span>
        </div>
        <div className="mt-4 flex items-center justify-between">
          <div>
            <p className="text-[48px] leading-none font-semibold tracking-tight">LDN</p>
            <p className="text-[12px] font-medium opacity-70">London</p>
          </div>
          <div className="mx-3 h-px flex-1 border-t-2 border-dashed border-current opacity-40" />
          <div className="text-right">
            <p className="text-[48px] leading-none font-semibold tracking-tight">{code}</p>
            <p className="max-w-24 truncate text-[12px] font-medium opacity-70">{b.dest}</p>
          </div>
        </div>
        <dl className="mt-5 grid grid-cols-3 gap-y-3 text-[13px]">
          {[
            ['Passenger', b.name],
            ['Date', when],
            ['Cabin', cabin],
            ['Gate', 'B' + (2 + (b.ref.charCodeAt(2) % 14))],
            ['Seat', `${3 + (b.ref.charCodeAt(3) % 28)}${'ACDF'[b.ref.charCodeAt(4) % 4]}`],
            ['Boards', '08:35'],
          ].map(([k, v]) => (
            <div key={k} className="min-w-0 pr-2">
              <dt className="text-[10px] font-bold tracking-[0.12em] uppercase opacity-60">{k}</dt>
              <dd className="truncate font-semibold">{v}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-5 border-t border-dashed border-current/30 pt-4">
          <Barcode seed={b.ref} />
          <p className="mt-1 text-center text-[11px] font-semibold tracking-[0.3em] opacity-70">{b.ref}</p>
        </div>
      </GlassCard>
    </Spot>
  )
}

export function Trips() {
  const dest = useApp((s) => s.dest)
  const destLabel = useApp((s) => s.destLabel)
  const name = useApp((s) => s.name)
  const cabin = useApp((s) => s.cabin)
  const packing = useApp((s) => s.packing)
  const booking = useApp((s) => s.booking)
  const slide = useRef<HTMLDivElement>(null)
  const packed = Object.values(packing).filter(Boolean).length

  if (booking)
    return (
      <Screen eyebrow="You are booked" title="Trips">
        <BoardingPass b={booking} />
        <div className="flex justify-center">
          <GlassButton tint={0.34}
            icon={<I icon={Globe02Icon} />}
            iconPosition="start"
            onClick={() => app.set({ booking: null, dest: null, destLabel: '' })}
          >
            Plan another trip
          </GlassButton>
        </div>
      </Screen>
    )

  const book = async () => {
    const s = app.get()
    if (!s.dest) {
      toast.error('Pick a destination first', { description: 'Search for a city or an island above.' })
      throw new Error('no destination')
    }
    if (!s.name.trim()) {
      toast.error('Who is flying?', { description: 'Add the passenger name.' })
      throw new Error('no name')
    }
    const ref = Array.from({ length: 6 }, () => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[Math.floor(Math.random() * 32)]).join('')
    const next = { dest: s.destLabel, name: s.name.trim(), depart: s.depart ?? isoDate(14), cabin: s.cabin ?? 'economy', ref }
    const thumb = slide.current?.querySelector('[role="slider"]')
    const work = wait(500)
    const change = () => app.set({ booking: next })
    if (thumb) await play(thumb, { from: 'center', colors: WAVES.sky, work, change })
    else {
      await work
      change()
    }
    toast.success(`Booked: ${next.dest}`, { description: `Boarding pass ${ref} is ready.`, action: { label: 'Undo', onAction: () => app.set({ booking: null }) } })
  }

  return (
    <Screen eyebrow="Next adventure" title="Trips">
      <Spot id="search" className="relative z-30">
        <GlassSearch
          label="Search destinations"
          placeholder="Where to next?"
          layers={LAYERS}
          limit={3}
          layersAfter={2500}
          tint={0.55}
          className="w-full max-w-none"
          onAction={(item) => {
            app.set({ dest: item.value, destLabel: item.label })
            toast(`Flying to ${item.label}`, { description: item.description })
          }}
        />
        {dest && (
          <p className="rise mt-3 flex items-center justify-center gap-2 text-[15px] font-semibold text-ink shadow-text">
            <I icon={Location01Icon} size={18} /> London to {destLabel}
          </p>
        )}
      </Spot>

      <Panel title="Passenger" anchor="input" className="relative z-10">
        <div className="flex flex-col gap-4">
          <Field name="passenger" className="flex flex-col gap-2">
            <FieldLabel className="px-3 text-[13px] font-semibold text-ink-2">Passenger name</FieldLabel>
            <GlassInput
              size="lg"
              required
              autoComplete="name"
              placeholder="As on your passport"
              start={<I icon={UserIcon} />}
              value={name}
              onValueChange={(v) => app.set({ name: String(v ?? '') })}
              tint={0.42}
              clearLabel="Clear name"
              className="w-full"
            />
          </Field>
          <Spot id="select" className="[&>*]:w-full">
            <GlassSelect
              label="Cabin class"
              placeholder="Economy"
              value={cabin}
              onValueChange={(v) => app.set({ cabin: v })}
              options={CABINS}
              className="!w-full max-w-none"
            />
          </Spot>
        </div>
      </Panel>

      <Panel title="Departure" hint={<span className="text-[12px] font-semibold text-ink-3">Spin the reels</span>} anchor="datereel">
        <div className="flex justify-center">
          <GlassDateReel aria-label="Departure date" mode="date" defaultValue={isoDate(14)} min={isoDate(0)} onValueChange={(v) => app.set({ depart: v })} />
        </div>
      </Panel>

      <Panel title="Packing list" hint={<span className="text-[12px] font-semibold text-ink-3">{packed} of {PACK.length} packed</span>} anchor="checkbox">
        <div className="flex flex-col gap-3.5">
          {PACK.map(([id, label, note]) => (
            <Checkbox key={id} label={label} description={note} checked={packing[id]} onChange={(on) => app.set((s) => ({ packing: { ...s.packing, [id]: on } }))} />
          ))}
        </div>
      </Panel>

      <Panel anchor="slide-book">
        <div ref={slide}>
          <GlassSlideToConfirm size="lg" pendingLabel="Booking" successLabel="Booked" errorLabel="Not booked, slide to retry" fillClassName="bg-[#0a6cff] text-white" onConfirm={book} className="w-full">
            Slide to book
          </GlassSlideToConfirm>
        </div>
      </Panel>
    </Screen>
  )
}
