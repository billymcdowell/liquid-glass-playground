import { HugeiconsIcon } from '@hugeicons/react'
import type { ComponentProps, ReactNode } from 'react'

type IconData = ComponentProps<typeof HugeiconsIcon>['icon']

export const I = ({ icon, size = 20, strokeWidth = 1.8, className }: { icon: IconData; size?: number; strokeWidth?: number; className?: string }) => (
  <HugeiconsIcon icon={icon} size={size} strokeWidth={strokeWidth} className={className} />
)

export function Screen({ eyebrow, title, right, children }: { eyebrow?: string; title: string; right?: ReactNode; children: ReactNode }) {
  return (
    <main className="screen" data-screen={title}>
      <header className="mb-5 flex items-end justify-between gap-3">
        <div className="min-w-0">
          {eyebrow && <p className="eyebrow shadow-text mb-1">{eyebrow}</p>}
          <h1 className="font-display shadow-text text-[38px] leading-[1.02] font-semibold tracking-tight">{title}</h1>
        </div>
        {right}
      </header>
      <div className="flex flex-col gap-4">{children}</div>
    </main>
  )
}

/** A plain panel: the glass is for controls, the panels behind them stay flat. */
export function Panel({ title, hint, children, className = '', anchor }: { title?: string; hint?: ReactNode; children: ReactNode; className?: string; anchor?: string }) {
  return (
    <section className={`panel rise ${className}`} data-gallery={anchor}>
      {(title || hint) && (
        <div className="mb-3 flex items-center justify-between gap-2">
          {title && <h2 className="eyebrow">{title}</h2>}
          {hint}
        </div>
      )}
      {children}
    </section>
  )
}

/** Marks where a library component is used, so the Gallery can jump to it. */
export const Spot = ({ id, children, className = '' }: { id: string; children: ReactNode; className?: string }) => (
  <div data-gallery={id} className={`rounded-[30px] ${className}`}>
    {children}
  </div>
)
