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
    <footer className="mt-14 border-t border-border sm:mt-20">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-6 sm:py-16">
        <div className="flex items-center gap-3">
          <img src="/images/logo.png" alt="BounceBackFiTT LLC" className="size-16 rounded-full object-contain" />
          <div>
            <p className="font-heading text-xl font-extrabold tracking-tight text-foreground">
              BounceBackFiTT LLC
            </p>
            <p className="mt-1.5 text-[10px] font-medium uppercase tracking-[0.22em] text-muted-foreground">
              Mobile Personal Training
            </p>
          </div>
        </div>
        <p className="mt-6 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          BounceBackFiTT LLC is a mobile personal training and sports nutrition business dedicated to
          helping individuals of all fitness levels reclaim their health and fitness goals. Led by
          certified Master Trainer, Personal Trainer, and Sports Nutritionist Frederick,
          BounceBackFiTT LLC provides personalized training that comes to you across Central Florida.
        </p>
        <nav aria-label="Social media" className="mt-8 flex flex-wrap gap-3">
          {socialLinks.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={`Follow BounceBackFiTT LLC on ${label}`}
              className="group inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3.5 py-2 text-sm font-medium text-muted-foreground transition-all hover:-translate-y-1 hover:border-primary/50 hover:bg-primary hover:text-primary-foreground"
            >
              <Icon className="size-4" strokeWidth={2} aria-hidden="true" />
              <span>{label}</span>
            </a>
          ))}
        </nav>
      </div>
    </footer>
  )
}
