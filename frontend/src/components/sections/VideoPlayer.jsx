import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'

/**
 * Extrae el ID de un video de YouTube desde distintos formatos de URL.
 */
function getYouTubeId(url) {
  if (!url) return null
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&?#]+)/,
  ]
  for (const pattern of patterns) {
    const match = url.match(pattern)
    if (match) return match[1]
  }
  return null
}

/**
 * Extrae el ID de un archivo de Google Drive.
 */
function getDriveId(url) {
  if (!url) return null
  const match = url.match(/\/d\/([^/]+)/)
  return match ? match[1] : null
}

export default function VideoPlayer({ open, onOpenChange, url, videoType, title }) {
  const renderPlayer = () => {
    switch (videoType) {
      case 'youtube': {
        const id = getYouTubeId(url)
        if (!id) return <p className="text-sm text-destructive">URL de YouTube inválida.</p>
        return (
          <div className="aspect-video w-full">
            <iframe
              src={`https://www.youtube.com/embed/${id}?autoplay=1`}
              className="w-full h-full rounded-md"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              title={title}
            />
          </div>
        )
      }
      case 'drive': {
        const id = getDriveId(url)
        if (!id) return <p className="text-sm text-destructive">URL de Google Drive inválida.</p>
        return (
          <div className="aspect-video w-full">
            <iframe
              src={`https://drive.google.com/file/d/${id}/preview`}
              className="w-full h-full rounded-md"
              allow="autoplay"
              allowFullScreen
              title={title}
            />
          </div>
        )
      }
      case 'local':
      default:
        return (
          <div className="aspect-video w-full">
            <video
              src={url}
              controls
              autoPlay
              className="w-full h-full rounded-md bg-black"
            >
              Tu navegador no soporta el elemento video.
            </video>
          </div>
        )
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent onClose={() => onOpenChange(false)} className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
        </DialogHeader>
        {renderPlayer()}
      </DialogContent>
    </Dialog>
  )
}
