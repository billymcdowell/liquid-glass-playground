import { Moon02Icon, Leaf01Icon, MusicNote01Icon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassButtonGroup, GlassButtonGroupItem, GlassTabs } from '@/components/liquid-glass'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { toast } from '@/components/liquid-glass/glass-toast'

import { WAVES, play } from '../sweeps'
import { app, useApp } from '../store'
import { I, Panel, Screen, Spot } from '../ui'

const PRESETS = {
  focus: { warmth: 30, brightness: 78, volume: 18, rain: 64 },
  chill: { warmth: 72, brightness: 42, volume: 40, rain: 30 },
  party: { warmth: 40, brightness: 96, volume: 82, rain: 0 },
} as const

const ROOMS = [
  ['living', 'Living room', 'Lamps and speaker'],
  ['kitchen', 'Kitchen', 'Under-cabinet strip'],
  ['bedroom', 'Bedroom', 'Bedside glow'],
  ['terrace', 'Terrace', 'String lights'],
] as const

export function Studio() {
  const [mode, setMode] = useState('sound')
  const volume = useApp((s) => s.volume)
  const rain = useApp((s) => s.rain)
  const warmth = useApp((s) => s.warmth)
  const brightness = useApp((s) => s.brightness)
  const rooms = useApp((s) => s.rooms)
  const scene = useApp((s) => s.scene)

  const choose = (next: keyof typeof PRESETS, control: Element) => {
    if (next === scene) return
    const apply = () => app.set({ scene: next, ...PRESETS[next] })
    if (next === 'party') {
      play(control, { from: 'center', colors: WAVES.party, change: apply })
      toast('Party on', { description: 'Every lit room is dancing.' })
    } else apply()
  }

  const item = (id: keyof typeof PRESETS, label: string, icon: Parameters<typeof I>[0]['icon']) => (
    <GlassButtonGroupItem key={id} aria-pressed={scene === id} className={`gap-1.5 px-4 font-semibold ${scene === id ? 'text-[#0a6cff] dark:text-[#5aa9ff]' : ''}`} onClick={(e) => choose(id, e.currentTarget)}>
      <I icon={icon} size={18} />
      {label}
    </GlassButtonGroupItem>
  )

  return (
    <Screen eyebrow="Ambient sound and light" title="Studio">
      <Panel title="Scene" hint={<span className="text-[12px] font-semibold text-ink-3 capitalize">{scene} mode</span>} anchor="group">
        <div className="flex justify-center">
          <GlassButtonGroup aria-label="Scene" size="lg">
            {item('focus', 'Focus', Leaf01Icon)}
            {item('chill', 'Chill', Moon02Icon)}
            {item('party', 'Party', MusicNote01Icon)}
          </GlassButtonGroup>
        </div>
      </Panel>

      <Spot id="tabs" className="flex justify-center">
        <GlassTabs
          aria-label="Mixer"
          size="lg"
          value={mode}
          onValueChange={setMode}
          options={[
            { value: 'sound', label: 'Sound' },
            { value: 'light', label: 'Light' },
          ]}
        />
      </Spot>

      <Panel title={mode === 'sound' ? 'Sound' : 'Light'} hint={<span className="text-[12px] font-semibold text-ink-3">Drag to recolour the sky</span>} anchor="slider">
        <div key={mode} className="rise flex flex-col gap-5 py-1">
          {mode === 'sound' ? (
            <>
              <RangeSlider label="Volume" value={volume} onChange={(v) => app.set({ volume: v })} startIcon="none" endIcon="volume" color="#3291FF" size="lg" />
              <RangeSlider label="Rain on glass" value={rain} onChange={(v) => app.set({ rain: v })} startIcon="none" endIcon="none" color="#38bdf8" size="lg" />
            </>
          ) : (
            <>
              <RangeSlider label="Warmth" value={warmth} onChange={(v) => app.set({ warmth: v })} startIcon="moon" endIcon="sun" color="#ff9f43" size="lg" />
              <RangeSlider label="Brightness" value={brightness} onChange={(v) => app.set({ brightness: v })} startIcon="moon" endIcon="sun" color="#e8b400" size="lg" />
            </>
          )}
        </div>
      </Panel>

      <Panel title="Rooms" anchor="switch">
        <div className="flex flex-col gap-4 [&>div]:!flex [&>div]:w-full [&>div]:justify-between">
          {ROOMS.map(([id, label, note]) => (
            <Switch key={id} label={label} description={note} labelSide="left" checked={rooms[id]} onChange={(on) => app.set((s) => ({ rooms: { ...s.rooms, [id]: on } }))} color="#34c759" />
          ))}
        </div>
      </Panel>
    </Screen>
  )
}
