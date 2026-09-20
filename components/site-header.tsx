import { ThemeToggle } from '@/components/theme-toggle'

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
]

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
        <div className="leading-tight">
          <p className="font-heading text-base font-extrabold tracking-tight text-foreground">
            BounceBackFiTT
          </p>
          <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-muted-foreground">
            Mobile Personal Training
          </p>
        </div>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-9">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-4">
          <div className="hidden text-right text-xs leading-tight sm:block">
            <a
              href="tel:+14074897663"
              className="block font-semibold text-foreground transition-colors hover:text-primary"
            >
              (407) 489-7663
            </a>
            <a
              href="mailto:bouncebackfitt@gmail.com"
              className="block text-muted-foreground transition-colors hover:text-foreground"
            >
              bouncebackfitt@gmail.com
            </a>
          </div>
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
