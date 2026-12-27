'use client'

import { useEffect, useRef, useState, useTransition } from 'react'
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
  /** Homepage section tracked while scrolling on the home page. */
  section?: string
  /** Standalone page that should also activate this nav item. */
  route?: string
}

const navLinks: NavLink[] = [
  { label: 'Home', href: '/#home', section: 'home' },
  { label: 'About', href: '/#about', section: 'about', route: '/about' },
  { label: 'Services', href: '/#services', section: 'services', route: '/services' },
  { label: 'Gallery', href: '/gallery', route: '/gallery' },
  { label: 'Shop', href: '/shop', route: '/shop' },
  { label: 'Contact', href: '/contact', section: 'contact', route: '/contact' },
]

const sectionIds = navLinks.map((l) => l.section).filter((s): s is string => Boolean(s))

/** Tracks which homepage section is currently in view. */
function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState('home')

  useEffect(() => {
    if (!enabled) return

    let frame = 0

    function updateActiveSection() {
      frame = 0
      const headerHeight = document.querySelector('header')?.getBoundingClientRect().height ?? 0
      const line = headerHeight + 64
      let current = sectionIds[0] ?? 'home'
      for (const id of sectionIds) {
        const element = document.getElementById(id)
        if (element && element.getBoundingClientRect().top <= line) current = id
      }
      setActive(current)
    }

    function scheduleUpdate() {
      if (!frame) frame = window.requestAnimationFrame(updateActiveSection)
    }

    updateActiveSection()
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate)
    window.addEventListener('load', scheduleUpdate)
    window.addEventListener('hashchange', scheduleUpdate)

    const resizeObserver = new ResizeObserver(scheduleUpdate)
    resizeObserver.observe(document.body)
    document.fonts?.ready.then(scheduleUpdate).catch(() => {})

    return () => {
      if (frame) window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
      window.removeEventListener('load', scheduleUpdate)
      window.removeEventListener('hashchange', scheduleUpdate)
      resizeObserver.disconnect()
    }
  }, [enabled])

  return active
}

export function SiteHeader() {
  const pathname = usePathname()
  const isHome = pathname === '/'
  const activeSection = useActiveSection(isHome)
  const desktopNavRef = useRef<HTMLDivElement>(null)
  const desktopLinkRefs = useRef(new Map<string, HTMLAnchorElement>())
  const [indicator, setIndicator] = useState({ left: 0, width: 0 })
  const [open, setOpen] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  const [isPending, startTransition] = useTransition()
  const { cart, cartCount, cartTotal, removeItem } = useCart()

  function isActive(link: NavLink) {
    if (isHome && link.section) return activeSection === link.section
    if (!link.route) return false
    return pathname === link.route || pathname.startsWith(`${link.route}/`)
  }

  const activeLabel = navLinks.find(isActive)?.label

  useEffect(() => {
    const nav = desktopNavRef.current
    if (!nav) return

    function measureIndicator() {
      const currentNav = desktopNavRef.current
      const activeLink = activeLabel ? desktopLinkRefs.current.get(activeLabel) : null
      if (!currentNav || !activeLink) {
        setIndicator((current) => (current.width === 0 ? current : { left: 0, width: 0 }))
        return
      }

      const navRect = currentNav.getBoundingClientRect()
      const linkRect = activeLink.getBoundingClientRect()
      const next = { left: linkRect.left - navRect.left, width: linkRect.width }
      setIndicator((current) =>
        current.left === next.left && current.width === next.width ? current : next,
      )
    }

    measureIndicator()
    const observer = new ResizeObserver(measureIndicator)
    observer.observe(nav)
    const activeLink = activeLabel ? desktopLinkRefs.current.get(activeLabel) : null
    if (activeLink) observer.observe(activeLink)
    window.addEventListener('resize', measureIndicator)
    document.fonts?.ready.then(measureIndicator).catch(() => {})

    return () => {
      observer.disconnect()
      window.removeEventListener('resize', measureIndicator)
    }
  }, [activeLabel, pathname])

  function checkout() {
    startTransition(async () => {
      const url = await createTumblerCheckout(cart)
      window.location.assign(url)
    })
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
          <div ref={desktopNavRef} className="relative">
            <ul className="flex items-center gap-8">
              {navLinks.map((link) => {
                const active = isActive(link)
                return (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      ref={(element) => {
                        if (element) desktopLinkRefs.current.set(link.label, element)
                        else desktopLinkRefs.current.delete(link.label)
                      }}
                      aria-current={active ? (isHome && link.section ? 'location' : 'page') : undefined}
                      className={cn(
                        'relative text-sm font-medium transition-colors duration-300 hover:text-foreground',
                        active ? 'text-foreground' : 'text-muted-foreground',
                      )}
                    >
                      {link.label}
                    </Link>
                  </li>
                )
              })}
            </ul>
            <span
              aria-hidden="true"
              className={cn(
                'pointer-events-none absolute -bottom-1.5 left-0 h-0.5 rounded-full bg-primary transition-[width,transform,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none',
                indicator.width > 0 ? 'opacity-100' : 'opacity-0',
              )}
              style={{ width: indicator.width, transform: `translateX(${indicator.left}px)` }}
            />
          </div>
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
                    aria-current={active ? (isHome && link.section ? 'location' : 'page') : undefined}
                    className={cn(
                      'block rounded-xl px-4 py-3 text-sm font-medium transition-colors',
                      active
                        ? 'bg-card text-foreground'
                        : 'text-muted-foreground hover:bg-card hover:text-foreground',
                    )}
                  >
                    <span className="relative inline-block">
                      {link.label}
                      <span
                        aria-hidden="true"
                        className={cn(
                          'absolute -bottom-1.5 left-0 h-0.5 w-full rounded-full bg-primary transition-all duration-300 motion-reduce:transition-none',
                          active ? 'opacity-100' : 'scale-x-0 opacity-0',
                        )}
                      />
                    </span>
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
