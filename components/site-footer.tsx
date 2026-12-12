import { Camera, Music2, Play } from 'lucide-react'

function FacebookMark() {
  return <span className="font-bold text-base leading-none" aria-hidden="true">f</span>
}

const socialLinks = [
  { label: 'TikTok', href: 'https://www.tiktok.com/@bouncebackfittllc', icon: Music2 },
  { label: 'Facebook', href: 'https://www.facebook.com/bouncebackfitt3733', icon: FacebookMark },
  { label: 'Instagram', href: 'https://www.instagram.com/bouncebackfittllc_', icon: Camera },
  { label: 'YouTube', href: 'https://www.youtube.com/@bounce5233', icon: Play },
]

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-border sm:mt-24">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:py-16">
        <div className="surface-glow overflow-hidden rounded-[2rem] border border-border/80">
          <div className="grid gap-0 lg:grid-cols-[minmax(0,1.25fr)_minmax(320px,0.75fr)]">
            <div className="p-6 sm:p-9 lg:p-12">
              <div className="flex items-center gap-4 sm:gap-5">
                <img
                  src="/images/logo.webp"
                  alt="BounceBackFiTT LLC"
                  className="size-16 shrink-0 rounded-full object-contain sm:size-20"
                />
                <div className="min-w-0">
                  <p className="font-heading text-xl font-extrabold tracking-tight text-foreground sm:text-2xl">
                    BounceBackFiTT LLC
                  </p>
                  <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.18em] text-muted-foreground sm:text-xs sm:tracking-[0.22em]">
                    Mobile Personal Training
                  </p>
                </div>
              </div>
              <p className="mt-6 max-w-2xl text-sm leading-7 text-muted-foreground sm:mt-7 sm:text-base">
                BounceBackFiTT LLC is a mobile personal training and sports nutrition business dedicated to
                helping individuals of all fitness levels reclaim their health and fitness goals. Led by
                certified Master Trainer, Personal Trainer, and Sports Nutritionist Frederick,
                BounceBackFiTT LLC provides personalized training that comes to you across Metro Atlanta and North Georgia.
              </p>
            </div>

            <nav aria-label="Social media" className="border-t border-border/80 bg-background/25 p-6 sm:p-9 lg:border-l lg:border-t-0 lg:p-12">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                Follow the journey
              </p>
              <p className="mt-3 max-w-xs text-sm leading-6 text-muted-foreground">
                Training, progress, and motivation from BounceBackFiTT LLC.
              </p>
              <div className="mt-6 grid grid-cols-2 gap-2.5">
                {socialLinks.map(({ label, href, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Follow BounceBackFiTT LLC on ${label}`}
                    className="group flex min-h-11 items-center gap-2 rounded-xl border border-border bg-card/65 px-3 py-2.5 text-sm font-medium text-muted-foreground transition-all hover:-translate-y-1 hover:border-primary/50 hover:bg-primary hover:text-primary-foreground"
                  >
                    <Icon className="size-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                    <span>{label}</span>
                  </a>
                ))}
              </div>
            </nav>
          </div>

          <div className="flex flex-col gap-2 border-t border-border/80 px-6 py-4 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-9 lg:px-12">
            <span>© {new Date().getFullYear()} BounceBackFiTT LLC</span>
            <span>Metro Atlanta to North Georgia · Training that comes to you</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
