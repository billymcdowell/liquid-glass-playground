import { memo, type ReactNode } from 'react'

import { useApp, type Tab } from './store'

type Pal = {
  /** Sky, top to bottom. */
  sky: string[]
  /** [x%, y%, reach%, colour] glows laid over the sky. */
  glows: [number, number, number, string][]
  /** Three ridges, back to front. */
  hills: [string, string, string]
  orb?: { x: number; y: number; r: number; c: string }
}

const rgba = (hex: string, a: number) => {
  const n = parseInt(hex.slice(1), 16)
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`
}
export function hsl(h: number, s: number, l: number) {
  s /= 100
  l /= 100
  const k = (n: number) => (n + h / 30) % 12
  const a = s * Math.min(l, 1 - l)
  const f = (n: number) => Math.round(255 * (l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)))))
  return `#${[f(0), f(8), f(4)].map((v) => v.toString(16).padStart(2, '0')).join('')}`
}

const PALS: Record<Exclude<Tab, 'studio'> | 'splash', { dark: Pal; light: Pal }> = {
  splash: {
    dark: {
      sky: ['#150a30', '#3a1a78', '#a8348c', '#ff7a5a', '#ffc46e'],
      glows: [[50, 66, 70, '#ffd98a'], [12, 8, 60, '#6a2cc4'], [92, 30, 50, '#e0409c']],
      hills: ['#4a1d7a', '#2c0f55', '#170830'],
      orb: { x: 50, y: 68, r: 62, c: '#fff1b8' },
    },
    light: {
      sky: ['#7b6bff', '#c58bff', '#ff9bc6', '#ffbf8f', '#ffe3a1'],
      glows: [[50, 66, 70, '#fff2c0'], [10, 8, 60, '#8e8bff'], [92, 30, 50, '#ff8fb5']],
      hills: ['#a874e8', '#7a4cc0', '#4b2a8a'],
      orb: { x: 50, y: 68, r: 62, c: '#fffbe6' },
    },
  },
  today: {
    dark: {
      sky: ['#1d1654', '#3a2a9c', '#a34fc8', '#ff7f8a', '#ffb877'],
      glows: [[85, 14, 55, '#6f7cff'], [8, 40, 55, '#ff5fa8'], [60, 78, 60, '#ffb36b']],
      hills: ['#5b2c9e', '#3b1c75', '#210f45'],
      orb: { x: 80, y: 16, r: 28, c: '#ffe7a8' },
    },
    light: {
      sky: ['#8fb4ff', '#b9a6ff', '#ffb2d0', '#ffcfa3', '#fff0b8'],
      glows: [[85, 12, 55, '#fff4c8'], [6, 42, 55, '#ff9cc4'], [60, 80, 60, '#ffd79a']],
      hills: ['#b58cf0', '#8e66d6', '#6644b0'],
      orb: { x: 80, y: 16, r: 28, c: '#fffbe0' },
    },
  },
  trips: {
    dark: {
      sky: ['#071b4a', '#0b4a9a', '#1688c8', '#37c2c0', '#ffb98a'],
      glows: [[78, 22, 55, '#4ad8ff'], [10, 60, 55, '#2f6bff'], [50, 92, 55, '#ff9f6b']],
      hills: ['#0d6a8c', '#0a4a73', '#062c4d'],
      orb: { x: 22, y: 20, r: 24, c: '#fff0c4' },
    },
    light: {
      sky: ['#5bb8ff', '#8fd3ff', '#b8f0ec', '#fff0cf', '#ffd2b0'],
      glows: [[78, 20, 55, '#ffffff'], [8, 60, 55, '#7cc4ff'], [50, 92, 55, '#ffc7a0']],
      hills: ['#4cb5cf', '#2f8fb5', '#1d6a96'],
      orb: { x: 22, y: 20, r: 24, c: '#ffffff' },
    },
  },
  cafe: {
    dark: {
      sky: ['#2a1410', '#5a2a18', '#a0522d', '#e08a3c', '#ffc979'],
      glows: [[20, 14, 55, '#ff9a4a'], [88, 50, 55, '#c2410c'], [40, 90, 55, '#ffd28a']],
      hills: ['#6b3419', '#44200f', '#26110a'],
      orb: { x: 76, y: 20, r: 26, c: '#ffe2b0' },
    },
    light: {
      sky: ['#ffc78f', '#ffb27a', '#ff9d6c', '#f0a66a', '#ffe0a8'],
      glows: [[20, 14, 55, '#ffe4b8'], [88, 50, 55, '#ff8a5a'], [40, 90, 55, '#fff0c4']],
      hills: ['#d98a55', '#b86a3a', '#8e4a26'],
      orb: { x: 76, y: 20, r: 26, c: '#fff4d6' },
    },
  },
  gallery: {
    dark: {
      sky: ['#10123a', '#2b1f8a', '#7a2fd0', '#e14fb0', '#38d6e0'],
      glows: [[15, 20, 55, '#4f7cff'], [88, 45, 55, '#ff4fa3'], [40, 85, 60, '#35e0c9']],
      hills: ['#3d2a9a', '#27196b', '#150c3d'],
    },
    light: {
      sky: ['#9ab8ff', '#c9a8ff', '#ffa8d6', '#ffd0a8', '#9ff0e0'],
      glows: [[15, 20, 55, '#8fb0ff'], [88, 45, 55, '#ffa0d0'], [40, 85, 60, '#a0f0d8']],
      hills: ['#9a7ae0', '#7a5ac0', '#5a3a9a'],
    },
  },
  settings: {
    dark: {
      sky: ['#07192b', '#0c3d5a', '#17707a', '#4c5fc4', '#b259c8'],
      glows: [[20, 20, 55, '#2fe0b8'], [90, 55, 55, '#7a5cff'], [30, 92, 60, '#ff8fd0']],
      hills: ['#14566a', '#0d3a52', '#072236'],
    },
    light: {
      sky: ['#a8e8e4', '#b8d4ff', '#d4bcff', '#ffc2e6', '#ffe0c8'],
      glows: [[20, 20, 55, '#d0fff0'], [90, 55, 55, '#c8b8ff'], [30, 92, 60, '#ffc8e8']],
      hills: ['#6ac0c8', '#4a9ab8', '#2e7494'],
    },
  },
}

function studioPal(warmth: number, brightness: number, party: boolean, dark: boolean): Pal {
  if (party)
    return {
      sky: dark ? ['#12053a', '#5a0f9c', '#d41f8e', '#ff7a1a', '#ffd23f'] : ['#9b7cff', '#ff7ac8', '#ff9a6a', '#ffd266', '#9ff7ff'],
      glows: [[18, 20, 55, '#00e5ff'], [86, 42, 55, '#ff2e93'], [50, 88, 60, '#ffd23f']],
      hills: dark ? ['#5a1fa0', '#3a1170', '#1d0840'] : ['#b080f0', '#8a5ad0', '#5f36a8'],
    }
  const h1 = (225 + warmth * 1.6) % 360 // cool blue (0), through violet and rose, to amber (100)
  const l = (dark ? 10 : 56) + brightness * (dark ? 0.34 : 0.3)
  const s = dark ? 78 : 88
  return {
    sky: [hsl(h1 - 20, s, l * (dark ? 0.55 : 0.9)), hsl(h1, s, l * (dark ? 0.8 : 0.96)), hsl(h1 + 22, s, l), hsl(h1 + 40, s, l * (dark ? 1.1 : 1.02)), hsl(h1 + 55, s, Math.min(88, l * 1.3))],
    glows: [[22, 22, 55, hsl(h1 + 30, 95, Math.min(80, l * 1.5))], [88, 48, 55, hsl(h1 - 30, 90, l * 1.1)], [50, 90, 60, hsl(h1 + 60, 95, Math.min(82, l * 1.5))]],
    hills: [hsl(h1, 55, dark ? l * 0.55 : l * 0.62), hsl(h1 - 10, 55, dark ? l * 0.4 : l * 0.5), hsl(h1 - 20, 55, dark ? l * 0.26 : l * 0.38)],
    orb: { x: 50, y: 30, r: 20 + brightness * 0.25, c: hsl(h1 + 55, 100, 88) },
  }
}

const ridge = (y: number, amp: number, phase: number) => {
  const pts: string[] = []
  for (let i = 0; i <= 8; i++) {
    const x = i * 48.75
    pts.push(`${x},${(y + Math.sin(i * 0.9 + phase) * amp + Math.cos(i * 0.4 + phase * 2) * amp * 0.5).toFixed(1)}`)
  }
  return `M0,844 L${pts.join(' L')} L390,844 Z`
}

function Extras({ tab }: { tab: string }): ReactNode {
  if (tab === 'cafe')
    return (
      <g fill="none" stroke="#fff" strokeOpacity="0.16">
        {[40, 70, 100, 135].map((r, i) => (
          <circle key={r} cx="300" cy="150" r={r} strokeWidth={i % 2 ? 2 : 6} />
        ))}
      </g>
    )
  if (tab === 'trips')
    return (
      <g fill="#fff">
        <path d="M0,560 C60,552 120,572 200,562 C280,552 340,570 390,560 L390,600 L0,600Z" fillOpacity="0.16" />
        <path d="M0,610 C70,600 130,622 210,612 C290,600 350,620 390,608 L390,650 L0,650Z" fillOpacity="0.12" />
      </g>
    )
  if (tab === 'splash' || tab === 'today' || tab === 'studio' || tab === 'gallery' || tab === 'settings')
    return (
      <g fill="#fff">
        {[
          [40, 60], [110, 30], [200, 80], [330, 48], [270, 140], [60, 170], [360, 200], [150, 120],
        ].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={i % 3 ? 1.2 : 1.8} fillOpacity={tab === 'splash' ? 0.8 : 0.45} />
        ))}
      </g>
    )
  return null
}

export const Backdrop = memo(function Backdrop({ scene }: { scene: Tab | 'splash' }) {
  const dark = useApp((s) => s.theme) === 'dark'
  const warmth = useApp((s) => s.warmth)
  const brightness = useApp((s) => s.brightness)
  const party = useApp((s) => s.scene) === 'party'
  const pal = scene === 'studio' ? studioPal(warmth, brightness, party, dark) : PALS[scene][dark ? 'dark' : 'light']

  const layers: string[] = []
  if (pal.orb) layers.push(`radial-gradient(circle at ${pal.orb.x}% ${pal.orb.y}%, ${rgba(pal.orb.c, 0.95)} 0, ${rgba(pal.orb.c, 0.55)} ${pal.orb.r * 0.12}%, ${rgba(pal.orb.c, 0)} ${pal.orb.r}%)`)
  for (const [x, y, r, c] of pal.glows) layers.push(`radial-gradient(circle at ${x}% ${y}%, ${rgba(c, 0.7)} 0, ${rgba(c, 0)} ${r}%)`)
  const step = 100 / (pal.sky.length - 1)
  layers.push(`linear-gradient(180deg, ${pal.sky.map((c, i) => `${c} ${(i * step).toFixed(0)}%`).join(', ')})`)

  return (
    <div className="backdrop" key={scene} style={{ background: layers.join(', ') }} aria-hidden>
      <svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMax slice">
        <Extras tab={scene} />
        <path d={ridge(640, 26, 0.4)} fill={pal.hills[0]} fillOpacity="0.75" />
        <path d={ridge(700, 22, 2.1)} fill={pal.hills[1]} fillOpacity="0.85" />
        <path d={ridge(760, 18, 4.3)} fill={pal.hills[2]} fillOpacity="0.92" />
      </svg>
    </div>
  )
})
