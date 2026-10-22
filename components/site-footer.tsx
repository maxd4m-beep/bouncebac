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
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-6 sm:py-16">
        <div className="grid gap-10 md:grid-cols-[1fr_auto] md:items-end md:gap-16">
          <div className="max-w-2xl">
            <div className="flex items-center gap-4">
              <img
                src="/images/logo.png"
                alt="BounceBackFiTT LLC"
                className="size-16 shrink-0 rounded-full object-contain sm:size-20"
              />
              <div>
                <p className="font-heading text-xl font-extrabold tracking-tight text-foreground sm:text-2xl">
                  BounceBackFiTT LLC
                </p>
                <p className="mt-1.5 text-[10px] font-medium uppercase tracking-[0.22em] text-muted-foreground sm:text-xs">
                  Mobile Personal Training
                </p>
              </div>
            </div>
            <p className="mt-6 text-sm leading-7 text-muted-foreground sm:mt-7 sm:text-base">
              BounceBackFiTT LLC is a mobile personal training and sports nutrition business dedicated to
              helping individuals of all fitness levels reclaim their health and fitness goals. Led by
              certified Master Trainer, Personal Trainer, and Sports Nutritionist Frederick,
              BounceBackFiTT LLC provides personalized training that comes to you across Central Florida.
            </p>
          </div>

          <nav aria-label="Social media" className="md:min-w-[220px]">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              Follow the journey
            </p>
            <div className="flex flex-wrap gap-2.5">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Follow BounceBackFiTT LLC on ${label}`}
                  className="group inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3.5 py-2.5 text-sm font-medium text-muted-foreground transition-all hover:-translate-y-1 hover:border-primary/50 hover:bg-primary hover:text-primary-foreground"
                >
                  <Icon className="size-4" strokeWidth={2} aria-hidden="true" />
                  <span>{label}</span>
                </a>
              ))}
            </div>
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-border/70 pt-5 text-xs text-muted-foreground sm:mt-12 sm:flex-row sm:items-center sm:justify-between">
          <span>BounceBackFiTT LLC</span>
          <span>Central Florida · Training that comes to you</span>
        </div>
      </div>
    </footer>
  )
}
