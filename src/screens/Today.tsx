import { Airplane01Icon, Coffee02Icon, Notification01Icon, SlidersHorizontalIcon, Navigation03Icon, CloudIcon, FootprintsIcon, DropletIcon } from '@hugeicons/core-free-icons'

import { GlassActionButton, GlassBadge, GlassButton, GlassCard, GlassCounter } from '@/components/liquid-glass'
import { toast } from '@/components/liquid-glass/glass-toast'

import { app, navigate, useApp } from '../store'
import { I, Panel, Screen, Spot } from '../ui'

const STEP_GOAL = 10000
const WATER_GOAL = 8
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))

function Rings({ steps, water, focus }: { steps: number; water: number; focus: number }) {
  const rings = [
    { r: 52, c: '#ff4d7a', p: steps / STEP_GOAL },
    { r: 38, c: '#5ee08a', p: water / WATER_GOAL },
    { r: 24, c: '#4ac8ff', p: focus },
  ]
  return (
    <svg viewBox="0 0 128 128" className="size-28 shrink-0" role="img" aria-label={`Steps ${Math.round((steps / STEP_GOAL) * 100)} percent, water ${water} of ${WATER_GOAL}, focus ${Math.round(focus * 100)} percent`}>
      {rings.map(({ r, c, p }) => (
        <g key={r} transform="rotate(-90 64 64)" fill="none" strokeWidth="11" strokeLinecap="round">
          <circle cx="64" cy="64" r={r} stroke={c} strokeOpacity="0.28" />
          <circle cx="64" cy="64" r={r} stroke={c} strokeDasharray={`${Math.min(1, p) * 2 * Math.PI * r} 999`} style={{ transition: 'stroke-dasharray 0.8s cubic-bezier(0.34,1.56,0.64,1)' }} />
        </g>
      ))}
    </svg>
  )
}

export function Today() {
  const steps = useApp((s) => s.steps)
  const water = useApp((s) => s.water)
  const hour = new Date().getHours()
  const hello = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening'
  const date = new Date().toLocaleDateString([], { weekday: 'long', day: 'numeric', month: 'long' })

  return (
    <Screen
      eyebrow={date}
      title={hello}
      right={
        <Spot id="badge" className="relative mb-1 shrink-0">
          <button type="button" aria-label="Notifications, 3 new" onClick={() => toast('3 new notifications', { description: 'A boarding pass, a latte and a sunset.' })} className="press grid size-12 place-items-center rounded-full border border-white/25 bg-white/15 text-ink backdrop-blur-xl">
            <I icon={Notification01Icon} size={22} />
          </button>
          <GlassBadge fixed className="absolute -top-1 -right-1 !w-[22px] bg-rose-600 text-white">3</GlassBadge>
        </Spot>
      }
    >
      <Spot id="card" className="flex gap-3">
        <GlassCard live tint={0.36} className="relative flex h-44 min-w-0 flex-1 flex-col justify-between p-4" aria-label="Weather in London">
          <div>
            <p className="flex items-center gap-1 text-[13px] font-semibold">
              London <I icon={Navigation03Icon} size={11} />
            </p>
            <p className="mt-0.5 text-[44px] leading-none font-light tracking-[-0.04em]">14°</p>
          </div>
          <div className="text-[12px] leading-snug font-semibold">
            <I icon={CloudIcon} size={18} className="mb-1" />
            <p>Partly cloudy</p>
            <p className="opacity-70">H:16° L:9°</p>
          </div>
        </GlassCard>
        <GlassCard live tint={0.36} className="flex h-44 min-w-0 flex-[1.35] flex-col justify-between p-4" aria-label="Agenda">
          <div className="flex items-baseline justify-between">
            <p className="text-[13px] font-semibold">Today</p>
            <p className="text-[30px] leading-none font-semibold tracking-[-0.05em] tabular-nums">{new Date().getDate()}</p>
          </div>
          <ul className="flex flex-col gap-2.5">
            {[
              ['Flat white at Folk', '09:30 · Café', '#ff7a45'],
              ['Studio: focus hour', '11:00 · Home', '#5b6cff'],
              ['Lisbon, check in', '18:00 · Trips', '#12b886'],
            ].map(([t, n, c]) => (
              <li key={t} className="flex items-stretch gap-2">
                <span className="w-1 shrink-0 rounded-full" style={{ background: c }} />
                <span className="min-w-0">
                  <span className="block truncate text-[12.5px] leading-tight font-semibold">{t}</span>
                  <span className="block text-[11px] font-medium opacity-70">{n}</span>
                </span>
              </li>
            ))}
          </ul>
        </GlassCard>
      </Spot>

      <Spot id="counter">
        <GlassCard tint={0.4} className="flex items-center gap-4 p-4" aria-label="Activity rings">
          <Rings steps={steps} water={water} focus={0.62} />
          <div className="min-w-0 flex-1">
            <p className="flex items-center gap-1.5 text-[12px] font-semibold opacity-75">
              <I icon={FootprintsIcon} size={14} /> Steps
            </p>
            <p className="text-[34px] leading-none font-semibold tracking-tight tabular-nums">
              <GlassCounter value={steps} locales="en-GB" />
            </p>
            <p className="mt-3 flex items-center gap-1.5 text-[12px] font-semibold opacity-75">
              <I icon={DropletIcon} size={14} /> Water
            </p>
            <p className="text-[28px] leading-none font-semibold tracking-tight tabular-nums">
              <GlassCounter value={water} locales="en-GB" />
              <span className="ml-1 text-[15px] font-medium opacity-70">/ {WATER_GOAL} glasses</span>
            </p>
          </div>
        </GlassCard>
      </Spot>

      <Panel title="Quick actions" anchor="toast">
        <div className="flex flex-col gap-4">
          <Spot id="action" className="flex justify-center">
            <GlassActionButton
              size="lg"
              material="tinted"
              className="w-full bg-sky-600 text-white"
              pendingLabel="Pouring"
              successLabel="Logged"
              resetAfter={1500}
              icon={<I icon={DropletIcon} size={20} />}
              onAction={async () => {
                await wait(650)
                const next = Math.min(WATER_GOAL, app.get().water + 1)
                app.set({ water: next })
                toast.success('Water logged', { description: `${next} of ${WATER_GOAL} glasses today.` })
              }}
            >
              Log a glass of water
            </GlassActionButton>
          </Spot>
          <Spot id="button" className="flex flex-wrap justify-center gap-2.5">
            <GlassButton tint={0.34}
              size="md"
              icon={<I icon={FootprintsIcon} />}
              iconPosition="start"
              onClick={() => {
                app.set((s) => ({ steps: s.steps + 500 }))
                toast('+500 steps', { description: 'A brisk lap of the block.' })
              }}
            >
              Walk
            </GlassButton>
            <GlassButton tint={0.34} size="md" icon={<I icon={SlidersHorizontalIcon} />} iconPosition="start" onClick={() => navigate('studio')}>
              Studio
            </GlassButton>
            <GlassButton tint={0.34} size="md" icon={<I icon={Airplane01Icon} />} iconPosition="start" onClick={() => navigate('trips')}>
              Trips
            </GlassButton>
            <GlassButton tint={0.34} size="md" icon={<I icon={Coffee02Icon} />} iconPosition="start" onClick={() => navigate('cafe')}>
              Café
            </GlassButton>
          </Spot>
        </div>
      </Panel>
    </Screen>
  )
}
