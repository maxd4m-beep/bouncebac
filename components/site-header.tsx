'use client'

import { useEffect, useState, useTransition } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, ShoppingBag, X } from 'lucide-react'
import { useCart } from '@/components/cart-context'
import { createTumblerCheckout } from '@/app/shop/actions'
import { ThemeToggle } from '@/components/theme-toggle'
import { cn } from '@/lib/utils'

type NavLink = {
  label: string
  href: string
  /** Section id on the homepage this link scrolls to. */
  section?: string
}

const navLinks: NavLink[] = [
  { label: 'Home', href: '/#home', section: 'home' },
  { label: 'About', href: '/#about', section: 'about' },
  { label: 'Services', href: '/#services', section: 'services' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Shop', href: '/shop' },
  { label: 'Contact', href: '/contact' },
]

const sectionIds = navLinks.map((l) => l.section).filter((s): s is string => Boolean(s))

/** Tracks which homepage section is currently in view. */
function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState('home')

  useEffect(() => {
    if (!enabled) return

    function onScroll() {
      const line = window.innerHeight * 0.35
      let current = sectionIds[0] ?? 'home'
      for (const id of sectionIds) {
        const el = document.getElementById(id)
        if (!el) continue
        if (el.getBoundingClientRect().top <= line) current = id
      }
      setActive(current)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [enabled])

  return active
}

export function SiteHeader() {
  const pathname = usePathname()
  const isHome = pathname === '/'
  const activeSection = useActiveSection(isHome)
  const [open, setOpen] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  const [isPending, startTransition] = useTransition()
  const { cart, cartCount, cartTotal, removeItem } = useCart()

  function checkout() {
    startTransition(async () => {
      const url = await createTumblerCheckout(cart)
      window.location.assign(url)
    })
  }

  function isActive(link: NavLink) {
    if (link.section) return isHome && activeSection === link.section
    return pathname === link.href || pathname.startsWith(`${link.href}/`)
  }

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
        <Link href="/#home" className="flex shrink-0 items-center gap-3" onClick={() => setOpen(false)}>
          <img
            src="/images/logo.webp"
            alt="BounceBackFiTT LLC"
            className="size-14 rounded-full object-contain sm:size-16"
          />
          <span className="hidden leading-tight sm:block">
            <span className="block font-heading text-base font-extrabold tracking-tight text-foreground">
              BounceBackFiTT LLC
            </span>
            <span className="block text-[10px] font-medium uppercase tracking-[0.22em] text-muted-foreground">
              Mobile Personal Training
            </span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {navLinks.map((link) => {
              const active = isActive(link)
              return (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'relative text-sm font-medium transition-colors hover:text-foreground',
                      active ? 'text-foreground' : 'text-muted-foreground',
                    )}
                  >
                    {link.label}
                    <span
                      aria-hidden="true"
                      className={cn(
                        'absolute -bottom-1.5 left-0 h-0.5 rounded-full bg-primary transition-all duration-300',
                        active ? 'w-full opacity-100' : 'w-0 opacity-0',
                      )}
                    />
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden text-right text-xs leading-tight sm:block">
            <a
              href="tel:+14074897663"
              className="block font-semibold text-foreground transition-colors hover:text-primary"
            >
              (407) 489-7663
            </a>
            <a
              href="mailto:bouncebackfittllc@gmail.com"
              className="block text-muted-foreground transition-colors hover:text-foreground"
            >
              bouncebackfittllc@gmail.com
            </a>
          </div>
          <div className="relative">
            <button type="button" onClick={() => setCartOpen((value) => !value)} aria-expanded={cartOpen} aria-label={`Open cart with ${cartCount} items`} className="inline-flex size-9 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-card">
              <ShoppingBag className="size-4" />
              {cartCount > 0 && <span className="absolute -right-1 -top-1 min-w-4 rounded-full bg-primary px-1 text-center text-[10px] font-bold leading-4 text-primary-foreground">{cartCount}</span>}
            </button>
            {cartOpen && (
              <div className="absolute right-0 top-12 z-50 w-[min(340px,calc(100vw-2rem))] rounded-2xl border border-border bg-card p-4 shadow-2xl">
                <div className="flex items-center justify-between border-b border-border pb-3"><h3 className="font-heading text-base font-bold text-foreground">Your cart</h3><span className="text-sm font-bold text-foreground">${cartTotal.toFixed(2)}</span></div>
                {cart.length === 0 ? <p className="py-4 text-sm text-muted-foreground">Your cart is empty.</p> : <div className="space-y-3 pt-3">
                  {cart.map((item) => <div key={`${item.productId}-${item.color}`} className="flex items-center justify-between gap-4 text-sm"><span className="min-w-0"><span className="block text-foreground">{item.productName.replace('BounceBackFiTT LLC ', '')} <span className="text-muted-foreground">× {item.quantity}</span></span><span className="block truncate text-xs text-muted-foreground">{item.variantSelections?.map(({ label, color }) => `${label}: ${color}`).join(' · ') ?? item.color}</span></span><button type="button" onClick={() => removeItem(item.productId, item.color)} className="shrink-0 text-xs font-semibold text-muted-foreground hover:text-primary">Remove</button></div>)}
                  <button type="button" onClick={checkout} disabled={isPending} className="inline-flex h-11 w-full items-center justify-center rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground disabled:opacity-70">{isPending ? 'Opening checkout…' : `Checkout · $${cartTotal.toFixed(2)}`}</button>
                </div>}
              </div>
            )}
          </div>
          <ThemeToggle />
          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex size-9 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-card lg:hidden"
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>

      {open && (
        <nav aria-label="Mobile" className="border-t border-border/70 bg-background/95 lg:hidden">
          <ul className="mx-auto flex max-w-6xl flex-col gap-1 px-6 py-4">
            {navLinks.map((link) => {
              const active = isActive(link)
              return (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'block rounded-xl px-4 py-3 text-sm font-medium transition-colors',
                      active
                        ? 'bg-card text-foreground'
                        : 'text-muted-foreground hover:bg-card hover:text-foreground',
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>
      )}
    </header>
  )
}
