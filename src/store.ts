import { useSyncExternalStore } from 'react'

export type Tab = 'today' | 'studio' | 'trips' | 'cafe' | 'gallery' | 'settings'

export type Drink = { id: string; name: string; size: string; milk: string; price: number; kcal: number }

type App = {
  theme: 'dark' | 'light'
  notifications: boolean
  haptics: boolean
  sounds: boolean
  reduceGlow: boolean
  units: string | null
  steps: number
  water: number
  // studio
  warmth: number
  brightness: number
  volume: number
  rain: number
  rooms: Record<string, boolean>
  scene: 'focus' | 'chill' | 'party'
  // trips
  dest: string | null
  destLabel: string
  name: string
  depart: string | null
  cabin: string | null
  packing: Record<string, boolean>
  booking: null | { dest: string; name: string; depart: string; cabin: string; ref: string }
  // cafe
  size: string
  milk: string
  cart: Drink[]
  ordered: boolean
  paid: boolean
}

const KEY = 'glasshouse:v1'

export const DEFAULTS: App = {
  theme: 'dark',
  notifications: true,
  haptics: true,
  sounds: false,
  reduceGlow: false,
  units: 'metric',
  steps: 6240,
  water: 3,
  warmth: 62,
  brightness: 58,
  volume: 46,
  rain: 30,
  rooms: { living: true, kitchen: true, bedroom: false, terrace: false },
  scene: 'chill',
  dest: null,
  destLabel: '',
  name: '',
  depart: null,
  cabin: null,
  packing: { passport: true, charger: false, sunscreen: false, camera: false },
  booking: null,
  size: 'medium',
  milk: 'oat',
  cart: [],
  ordered: false,
  paid: false,
}

function load(): Partial<App> {
  try {
    return JSON.parse(localStorage.getItem(KEY) || '{}')
  } catch {
    return {}
  }
}

let state: App = { ...DEFAULTS, ...load() }
const subs = new Set<() => void>()
const subscribe = (f: () => void) => {
  subs.add(f)
  return () => subs.delete(f)
}
let timer = 0
function save() {
  window.clearTimeout(timer)
  timer = window.setTimeout(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state))
    } catch {
      /* private mode: state just lives for the session */
    }
  }, 120)
}

export const app = {
  get: () => state,
  set(patch: Partial<App> | ((s: App) => Partial<App>)) {
    state = { ...state, ...(typeof patch === 'function' ? patch(state) : patch) }
    save()
    subs.forEach((f) => f())
  },
  reset() {
    state = { ...DEFAULTS, theme: state.theme }
    save()
    subs.forEach((f) => f())
  },
}

/** Reads one slice. The selector must return a stable value (a primitive or a stored object). */
export function useApp<R>(select: (s: App) => R): R {
  return useSyncExternalStore(subscribe, () => select(state), () => select(DEFAULTS))
}

/** Which tab is showing, and where to scroll to in it: not saved. */
type Nav = { tab: Tab; anchor: string | null; n: number }
let nav: Nav = { tab: 'today', anchor: null, n: 0 }
const navSubs = new Set<() => void>()
export const navigate = (tab: Tab, anchor: string | null = null) => {
  nav = { tab, anchor, n: nav.n + 1 }
  navSubs.forEach((f) => f())
}
export const useNav = () =>
  useSyncExternalStore(
    (f) => (navSubs.add(f), () => navSubs.delete(f)),
    () => nav,
    () => nav,
  )

/** The lock screen: shows at every launch and when "Lock" is pressed. */
let locked = true
const lockSubs = new Set<() => void>()
export const setLocked = (v: boolean) => {
  locked = v
  lockSubs.forEach((f) => f())
}
export const useLocked = () =>
  useSyncExternalStore(
    (f) => (lockSubs.add(f), () => lockSubs.delete(f)),
    () => locked,
    () => true,
  )
