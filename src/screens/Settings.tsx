import { GridViewIcon, LockIcon, Delete02Icon, Moon02Icon } from '@hugeicons/core-free-icons'
import { useRef } from 'react'

import { GlassButton } from '@/components/liquid-glass'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { GlassAccordion, GlassAccordionClose, GlassAccordionContent, GlassAccordionItem, GlassAccordionList, GlassAccordionNext, GlassAccordionPrevious, GlassAccordionTrigger } from '@/components/liquid-glass/glass-accordion'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { toast } from '@/components/liquid-glass/glass-toast'

import { play, turnTheme } from '../sweeps'
import { app, navigate, setLocked, useApp } from '../store'
import { I, Panel, Screen } from '../ui'

export function Settings() {
  const theme = useApp((s) => s.theme)
  const notifications = useApp((s) => s.notifications)
  const haptics = useApp((s) => s.haptics)
  const sounds = useApp((s) => s.sounds)
  const units = useApp((s) => s.units)
  const themeBox = useRef<HTMLDivElement>(null)

  return (
    <Screen eyebrow="Make it yours" title="Settings">
      <Panel title="Appearance" anchor="theme">
        <div ref={themeBox} className="[&>div]:!flex [&>div]:w-full [&>div]:justify-between">
          <Switch
            label="Dark mode"
            description="Flip it and a band of colour turns the page"
            checked={theme === 'dark'}
            onChange={(on) => {
              if (themeBox.current) turnTheme(on ? 'dark' : 'light', themeBox.current)
            }}
            color="#7c5cff"
            labelSide="left"
          />
        </div>
      </Panel>

      <Panel title="Preferences">
        <div className="flex flex-col gap-4 [&>div]:!flex [&>div]:w-full [&>div]:justify-between">
          <Switch label="Notifications" description="Banners and sounds" labelSide="left" checked={notifications} onChange={(v) => app.set({ notifications: v })} color="#34c759" />
          <Switch label="Haptic touch" description="A little tap on every press" labelSide="left" checked={haptics} onChange={(v) => app.set({ haptics: v })} color="#34c759" />
          <Switch label="Sound effects" description="Soft clicks and chimes" labelSide="left" checked={sounds} onChange={(v) => app.set({ sounds: v })} color="#34c759" />
          <GlassSelect label="Units" value={units} onValueChange={(v) => app.set({ units: v })} options={[{ value: 'metric', label: 'Metric (°C, km)' }, { value: 'imperial', label: 'Imperial (°F, mi)' }]} className="!w-full max-w-none" />
        </div>
      </Panel>

      <Panel title="About">
        <GlassAccordion tint={0.34} className="relative flex min-h-[18rem] w-full items-center gap-3">
          <div className="flex flex-col gap-3">
            <GlassAccordionPrevious aria-label="Previous" />
            <GlassAccordionNext aria-label="Next" />
          </div>
          <GlassAccordionList aria-label="About Glasshouse">
            <GlassAccordionItem value="version">
              <GlassAccordionTrigger>Version</GlassAccordionTrigger>
              <GlassAccordionContent>
                <p>Glasshouse 1.0. A demo app: nothing you do here leaves your phone.</p>
              </GlassAccordionContent>
            </GlassAccordionItem>
            <GlassAccordionItem value="credits">
              <GlassAccordionTrigger>Credits</GlassAccordionTrigger>
              <GlassAccordionContent>
                <p>Every control is Liquid Glass by Bilal Gürşen. The sweep wave is Distortion Waves by Jakub Antalik.</p>
              </GlassAccordionContent>
            </GlassAccordionItem>
            <GlassAccordionItem value="licence">
              <GlassAccordionTrigger>Licence</GlassAccordionTrigger>
              <GlassAccordionContent>
                <p>MIT. The library's notice ships with this app's source.</p>
              </GlassAccordionContent>
            </GlassAccordionItem>
          </GlassAccordionList>
          <GlassAccordionClose aria-label="Close" className="absolute end-0 top-0" />
        </GlassAccordion>
      </Panel>

      <Panel title="Session">
        <div className="flex flex-wrap justify-center gap-2.5">
          <GlassButton tint={0.34}
            icon={<I icon={LockIcon} />}
            iconPosition="start"
            onClick={(e) => {
              play(e.currentTarget, { from: 'center', change: () => setLocked(true) })
            }}
          >
            Lock
          </GlassButton>
          <GlassButton tint={0.34} icon={<I icon={GridViewIcon} />} iconPosition="start" onClick={() => navigate('gallery')}>
            Gallery
          </GlassButton>
          <GlassDialog>
            <GlassDialogTrigger tint={0.34} icon={<I icon={Delete02Icon} />} iconPosition="start">
              Reset
            </GlassDialogTrigger>
            <GlassDialogContent>
              <GlassDialogTitle>Reset everything?</GlassDialogTitle>
              <GlassDialogDescription>Your steps, water, trip, basket and settings go back to how they started. This cannot be undone.</GlassDialogDescription>
              <GlassDialogFooter>
                <GlassDialogClose>Keep it</GlassDialogClose>
                <GlassDialogClose
                  variant="destructive"
                  onClick={() => {
                    app.reset()
                    toast.success('Everything reset', { description: 'A clean slate.' })
                  }}
                >
                  Reset
                </GlassDialogClose>
              </GlassDialogFooter>
            </GlassDialogContent>
          </GlassDialog>
        </div>
        <p className="mt-4 flex items-center justify-center gap-1.5 text-center text-[12px] text-ink-3">
          <I icon={Moon02Icon} size={13} /> Lock replays the slide-to-open hero.
        </p>
      </Panel>
    </Screen>
  )
}
