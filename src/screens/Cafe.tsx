import { ArrowDown01Icon, Coffee02Icon, Leaf01Icon, MilkBottleIcon, PlusSignIcon, ShoppingBag01Icon, InformationCircleIcon, Cancel01Icon, ArrowUp02Icon } from '@hugeicons/core-free-icons'

import { GlassActionButton, GlassBadge, GlassButton } from '@/components/liquid-glass'
import { GlassAccordion, GlassAccordionContent, GlassAccordionItem, GlassAccordionList, GlassAccordionTrigger } from '@/components/liquid-glass/glass-accordion'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassDropdownMenu, GlassDropdownMenuContent, GlassDropdownMenuItem, GlassDropdownMenuTrigger } from '@/components/liquid-glass/glass-dropdown-menu'
import { GlassMenu, GlassMenuContent, GlassMenuRadioGroup, GlassMenuRadioItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassPopover, GlassPopoverClose, GlassPopoverContent, GlassPopoverDescription, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { toast } from '@/components/liquid-glass/glass-toast'

import { WAVES } from '../sweeps'
import { app, useApp, type Drink } from '../store'
import { I, Panel, Screen, Spot } from '../ui'

const DRINKS = [
  { id: 'flat', name: 'Flat white', note: 'Double ristretto, silky milk', price: 3.4, kcal: 120 },
  { id: 'matcha', name: 'Matcha latte', note: 'Ceremonial grade, just sweet', price: 4.2, kcal: 140 },
  { id: 'cold', name: 'Cold brew', note: 'Steeped 18 hours, over ice', price: 3.8, kcal: 15 },
  { id: 'cortado', name: 'Cortado', note: 'Equal parts espresso and milk', price: 3.1, kcal: 80 },
]
const SIZES = [
  { id: 'small', label: 'Small', mult: 0.85, add: -0.4 },
  { id: 'medium', label: 'Medium', mult: 1, add: 0 },
  { id: 'large', label: 'Large', mult: 1.25, add: 0.5 },
]
const MILKS = [
  { id: 'oat', label: 'Oat milk', kcal: 0, add: 0.4 },
  { id: 'whole', label: 'Whole milk', kcal: 15, add: 0 },
  { id: 'almond', label: 'Almond milk', kcal: -25, add: 0.4 },
  { id: 'none', label: 'No milk', kcal: -60, add: 0 },
]
const money = (n: number) => `£${n.toFixed(2)}`
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))

export function Cafe() {
  const size = useApp((s) => s.size)
  const milk = useApp((s) => s.milk)
  const cart = useApp((s) => s.cart)
  const ordered = useApp((s) => s.ordered)
  const paid = useApp((s) => s.paid)
  const sizeInfo = SIZES.find((s) => s.id === size) ?? SIZES[1]
  const milkInfo = MILKS.find((m) => m.id === milk) ?? MILKS[0]
  const total = cart.reduce((sum, d) => sum + d.price, 0)
  const kcal = 120 + milkInfo.kcal

  const add = (d: (typeof DRINKS)[number]) => {
    const item: Drink = {
      id: `${d.id}-${Date.now()}`,
      name: d.name,
      size: sizeInfo.label,
      milk: milkInfo.label,
      price: Math.max(1, d.price * sizeInfo.mult + milkInfo.add + (d.id === 'cold' ? 0 : 0)),
      kcal: Math.max(5, Math.round(d.kcal * sizeInfo.mult + milkInfo.kcal)),
    }
    app.set((s) => ({ cart: [...s.cart, item], ordered: false, paid: false }))
    toast(`${d.name} added`, { description: `${sizeInfo.label}, ${milkInfo.label.toLowerCase()}` })
  }

  return (
    <Screen
      eyebrow="Folk Coffee, Hackney"
      title="Café"
      right={
        <Spot id="badge-cafe" className="relative mb-1 shrink-0">
          <div className="grid size-12 place-items-center rounded-full border border-white/25 bg-white/15 text-ink backdrop-blur-xl" role="img" aria-label={`Basket, ${cart.length} items`}>
            <I icon={ShoppingBag01Icon} size={22} />
          </div>
          {cart.length > 0 && <GlassBadge fixed className="absolute -top-1 -right-1 !w-[22px] bg-orange-700 text-white">{String(cart.length)}</GlassBadge>}
        </Spot>
      }
    >
      <Panel title="Make it yours" anchor="menu">
        <div className="flex flex-wrap items-center gap-2.5">
          <GlassMenu>
            <GlassMenuTrigger className="h-12 px-4 text-[15px]">
              {sizeInfo.label}
              <I icon={ArrowDown01Icon} size={16} className="opacity-60" />
            </GlassMenuTrigger>
            <GlassMenuContent align="start">
              <GlassMenuRadioGroup value={size} onValueChange={(v) => app.set({ size: v })}>
                {SIZES.map((s) => (
                  <GlassMenuRadioItem key={s.id} value={s.id}>
                    {s.label}
                  </GlassMenuRadioItem>
                ))}
              </GlassMenuRadioGroup>
            </GlassMenuContent>
          </GlassMenu>

          <Spot id="dropdown" className="rounded-full">
            <GlassDropdownMenu>
              <GlassDropdownMenuTrigger className="h-12 px-4 text-[15px]">
                <I icon={MilkBottleIcon} size={18} />
                {milkInfo.label}
                <I icon={ArrowDown01Icon} size={16} className="opacity-60" />
              </GlassDropdownMenuTrigger>
              <GlassDropdownMenuContent align="start">
                {MILKS.map((m) => (
                  <GlassDropdownMenuItem key={m.id} onSelect={() => app.set({ milk: m.id })}>
                    {m.label}
                  </GlassDropdownMenuItem>
                ))}
              </GlassDropdownMenuContent>
            </GlassDropdownMenu>
          </Spot>

          <Spot id="popover" className="rounded-full">
            <GlassPopover>
              <GlassPopoverTrigger className="h-12 px-4 text-[15px]">
                <I icon={InformationCircleIcon} size={18} />
                Nutrition
              </GlassPopoverTrigger>
              <GlassPopoverContent over="edge" align="end">
                <GlassPopoverTitle>A flat white, {sizeInfo.label.toLowerCase()}</GlassPopoverTitle>
                <GlassPopoverDescription>
                  About {Math.round(kcal * sizeInfo.mult)} kcal with {milkInfo.label.toLowerCase()}. 6 g protein, 9 g carbs, 4 g fat. Caffeine: 130 mg.
                </GlassPopoverDescription>
                <GlassPopoverClose>Got it</GlassPopoverClose>
              </GlassPopoverContent>
            </GlassPopover>
          </Spot>
        </div>

        <ul className="mt-4 flex flex-col divide-y divide-current/10">
          {DRINKS.map((d) => (
            <li key={d.id} className="flex items-center gap-3 py-3 first:pt-1">
              <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-white/20 text-ink">
                <I icon={d.id === 'matcha' ? Leaf01Icon : Coffee02Icon} size={22} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[16px] leading-tight font-semibold">{d.name}</span>
                <span className="block truncate text-[12.5px] text-ink-3">{d.note}</span>
              </span>
              <span className="text-[15px] font-semibold tabular-nums">{money(d.price * sizeInfo.mult + milkInfo.add)}</span>
              <GlassButton tint={0.34} size="md" aria-label={`Add ${d.name}`} className="w-10 px-0" onClick={() => add(d)}>
                <I icon={PlusSignIcon} size={20} />
              </GlassButton>
            </li>
          ))}
        </ul>
      </Panel>

      <Panel title="Your order" hint={<span className="text-[13px] font-semibold tabular-nums">{money(total)}</span>} anchor="dialog">
        {paid ? (
          <div className="rise flex flex-col items-center gap-3 py-2 text-center">
            <p className="font-display text-[26px] font-semibold">Paid. Enjoy.</p>
            <p className="text-[14px] text-ink-2">Order {`#${cart.length * 7 + 12}`} will be at the counter in about 4 minutes.</p>
            <GlassButton tint={0.34} onClick={() => app.set({ cart: [], ordered: false, paid: false })}>New order</GlassButton>
          </div>
        ) : cart.length === 0 ? (
          <p className="py-3 text-center text-[14px] text-ink-2">Nothing yet. Add a drink above.</p>
        ) : (
          <div className="flex flex-col gap-3">
            <ul className="flex flex-col gap-1.5">
              {cart.map((d) => (
                <li key={d.id} className="flex items-center justify-between gap-2 text-[14px]">
                  <span className="min-w-0 truncate">
                    <span className="font-semibold">{d.name}</span> <span className="text-ink-3">{d.size}, {d.milk.toLowerCase()}</span>
                  </span>
                  <span className="flex items-center gap-2 tabular-nums">
                    {money(d.price)}
                    <button type="button" aria-label={`Remove ${d.name}`} onClick={() => app.set((s) => ({ cart: s.cart.filter((c) => c.id !== d.id), ordered: false }))} className="press grid size-7 place-items-center rounded-full bg-white/15">
                      <I icon={Cancel01Icon} size={14} />
                    </button>
                  </span>
                </li>
              ))}
            </ul>
            {!ordered ? (
              <GlassDialog>
                <GlassDialogTrigger size="lg" material="tinted" className="w-full bg-orange-700 text-white">
                  Review order · {money(total)}
                </GlassDialogTrigger>
                <GlassDialogContent>
                  <GlassDialogTitle>Place this order?</GlassDialogTitle>
                  <GlassDialogDescription>
                    {cart.length} {cart.length === 1 ? 'drink' : 'drinks'} for {money(total)}. We will make them as soon as you pay.
                  </GlassDialogDescription>
                  <GlassDialogFooter>
                    <GlassDialogClose>Not yet</GlassDialogClose>
                    <GlassDialogClose variant="solid" onClick={() => app.set({ ordered: true })}>
                      Place order
                    </GlassDialogClose>
                  </GlassDialogFooter>
                </GlassDialogContent>
              </GlassDialog>
            ) : (
              <Spot id="action-pay" className="flex justify-center">
                <GlassActionButton
                  size="lg"
                  material="tinted"
                  className="w-full bg-neutral-900 text-white transition-colors duration-300 data-[state=success]:bg-[#30d158] data-[state=success]:text-neutral-950"
                  pendingLabel="Paying"
                  successLabel="Paid"
                  onAction={() => wait(600)}
                  icon={<I icon={ArrowUp02Icon} strokeWidth={2} />}
                  sweep={{
                    from: 'center',
                    colors: WAVES.green,
                    change: () => {
                      app.set({ paid: true })
                      toast.success('Payment received', { description: `${money(total)} to Folk Coffee.` })
                    },
                  }}
                >
                  {`Pay now · ${money(total)}`}
                </GlassActionButton>
              </Spot>
            )}
          </div>
        )}
      </Panel>

      <Panel title="Good to know" anchor="accordion">
        <GlassAccordion variant="tiles" className="w-full">
          <GlassAccordionList className="flex flex-col gap-2.5">
            <GlassAccordionItem value="allergens">
              <GlassAccordionTrigger>Allergens</GlassAccordionTrigger>
              <GlassAccordionContent>
                <p>All milks are made in a kitchen that handles nuts, soy and gluten. Oat milk contains gluten. Ask us about syrups.</p>
              </GlassAccordionContent>
            </GlassAccordionItem>
            <GlassAccordionItem value="sourcing">
              <GlassAccordionTrigger>Where the beans come from</GlassAccordionTrigger>
              <GlassAccordionContent>
                <p>Single-origin beans from a washing station in Huila, Colombia, roasted in Hackney every Tuesday.</p>
              </GlassAccordionContent>
            </GlassAccordionItem>
            <GlassAccordionItem value="refunds">
              <GlassAccordionTrigger>Wrong drink?</GlassAccordionTrigger>
              <GlassAccordionContent>
                <p>Tell the barista within ten minutes and we will remake it, no questions asked.</p>
              </GlassAccordionContent>
            </GlassAccordionItem>
          </GlassAccordionList>
        </GlassAccordion>
      </Panel>
    </Screen>
  )
}
