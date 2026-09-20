const navLinks = [
  { label: 'HOME', href: '#home' },
  { label: 'ABOUT', href: '#about' },
  { label: 'GALLERY', href: '#gallery' },
  { label: 'CONTACT', href: '#contact' },
]

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4">
        <div className="leading-tight">
          <p className="font-heading text-sm font-extrabold tracking-tight text-foreground">
            BounceBackFiTT
          </p>
          <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
            Mobile Personal Training
          </p>
        </div>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="text-xs font-semibold tracking-wide text-muted-foreground transition-colors hover:text-foreground"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="text-right text-[11px] leading-tight">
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
      </div>
    </header>
  )
}
