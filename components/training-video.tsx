import { ArrowUpRight, Play } from 'lucide-react'

const videoUrl = 'https://jumpshare.com/share/ftvBirTbQe4X2GjMq5Vr'

export function TrainingVideo() {
  return (
    <a
      href={videoUrl}
      target="_blank"
      rel="noreferrer"
      aria-label="Watch the BounceBackFiTT LLC training video on Jumpshare (opens in a new tab)"
      className="surface-glow group relative flex aspect-video w-full flex-col justify-end overflow-hidden rounded-2xl bg-card p-6 text-left ring-1 ring-border transition-colors hover:ring-primary/50 sm:p-8"
    >
      <span className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" aria-hidden="true" />
      <span className="relative mb-auto flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform duration-200 group-hover:scale-105">
        <Play className="ml-0.5 size-6 fill-current" aria-hidden="true" />
      </span>
      <span className="relative flex items-end justify-between gap-4">
        <span>
          <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-primary">BounceBackFiTT LLC</span>
          <span className="mt-2 block font-heading text-xl font-bold text-foreground sm:text-2xl">Watch the training video</span>
          <span className="mt-2 block text-sm text-muted-foreground">Opens on Jumpshare in a new tab</span>
        </span>
        <ArrowUpRight className="mb-1 size-5 shrink-0 text-primary transition-transform duration-200 group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden="true" />
      </span>
    </a>
  )
}
