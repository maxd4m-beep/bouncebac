import { access } from 'node:fs/promises'
import path from 'node:path'

const videoPath = '/videos/training.mp4'

export async function TrainingVideo() {
  const filePath = path.join(process.cwd(), 'public', 'videos', 'training.mp4')
  const videoExists = await access(filePath).then(() => true).catch(() => false)

  if (!videoExists) {
    return (
      <div className="flex aspect-video w-full flex-col items-center justify-center gap-2 bg-card px-6 text-center" role="status">
        <p className="font-semibold text-foreground">Training video not uploaded yet</p>
        <p className="text-sm text-muted-foreground">Add your MP4 as <code className="rounded bg-secondary px-1.5 py-0.5 text-foreground">public/videos/training.mp4</code>.</p>
      </div>
    )
  }

  return (
    <video
      className="aspect-video w-full bg-black object-contain"
      controls
      playsInline
      preload="metadata"
      poster="/images/founder.webp"
      aria-label="BounceBackFiTT LLC training video"
    >
      <source src={videoPath} type="video/mp4" />
      Your browser does not support MP4 video playback.
    </video>
  )
}
