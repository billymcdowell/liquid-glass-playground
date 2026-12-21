import { flushSync } from 'react-dom'

import { sweepFrom, sweepPage, type SweepFrom } from '@/components/liquid-glass/glass-sweep'

import { app } from './store'

type Play = {
  from?: SweepFrom
  colors?: string[] | null
  tune?: Parameters<typeof sweepPage>[0]['tune']
  work?: Promise<unknown>
  /** Must leave the new screen rendered: it runs inside the view transition. */
  change: () => void
}

/**
 * Turns the page behind a wave of colour. Where nothing can play (reduced motion, no WebGL2, no
 * View Transitions: iOS Safari before 18), `sweepPage` returns false and does not call `change`,
 * so the page just turns without it.
 */
export function play(control: Element, { from = 'center', colors = null, tune, work, change }: Play) {
  const done = work ?? Promise.resolve()
  const turn = () => flushSync(change)
  try {
    if (sweepPage({ ...sweepFrom(control, from), colors, tune, work: done, change: turn })) return done
  } catch (error) {
    console.warn('sweep failed, swapping instead', error)
  }
  return done.then(change)
}

/** Palettes of the four-colour wave: deep, vivid, light, pale. */
export const WAVES = {
  green: ['#009646', '#35ba00', '#8ceb5a', '#c4ff78'],
  sky: ['#0b3fb8', '#0a8cff', '#5ad2ff', '#d6f4ff'],
  party: ['#ff2e93', '#ff7a1a', '#ffd23f', '#5cf2ff'],
  ember: ['#7a1d5c', '#ff4f6d', '#ffa24a', '#ffe9b0'],
}

// The header toggle of the docs turns the theme behind a band (glimm's "Toggle the theme").
const BAND = {
  look: 'band' as const,
  gather: 620,
  hold: 1,
  strike: 1,
  snap: 440,
  release: 220,
  run: 2700,
  tight: 28,
  curve: 0.12,
  alpha: 1.1,
  brightness: 1.15,
  dim: 1.15,
  swell: 0.15,
  tones: 0,
  soft: 1.2,
  dusk: 0.09,
}
const PALETTE = {
  dark: { a: [0.6845, 0.4668, 0.5485], b: [0.3523, 0.3275, 0.4449], c: [0.5, 0.5, 0.5], d: [0.8777, 0.2144, 0.525] },
  light: { a: [0.2145, 0.5587, 0.8347], b: [0.258, 0.2285, 0.173], c: [0.5, 0.5, 0.5], d: [0.3511, 0.9302, 0.6401] },
}

export function applyTheme(t: 'dark' | 'light') {
  const root = document.documentElement
  root.setAttribute('data-theme', t)
  root.style.colorScheme = t
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', t === 'dark' ? '#1b1033' : '#ffe9dc')
  app.set({ theme: t })
}

export function turnTheme(t: 'dark' | 'light', control: Element) {
  const { at, keep, above } = sweepFrom(control, 'center')
  let played = false
  try {
    played = sweepPage({
      at,
      keep,
      above,
      from: 'top',
      colors: null,
      tune: { ...BAND, palette: PALETTE[t] },
      work: Promise.resolve(),
      change: () => flushSync(() => applyTheme(t)),
    })
  } catch (error) {
    console.warn('theme sweep failed', error)
  }
  if (!played) applyTheme(t)
}
