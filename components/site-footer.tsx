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
      </div>
    </footer>
  )
}
