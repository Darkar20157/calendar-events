import { Upload } from 'lucide-react'
import { useState, type ChangeEvent } from 'react'
import { toast } from 'sonner'
import { MEDIA_CONFIG } from '@/app/config/media.config'
import { formatBytes } from '@/lib/utils/format'
import { cn } from '@/lib/utils/cn'
import { useUploadMedia } from '../hooks/useMedia'
import { validateFiles } from '../schemas/media.validation'

export function MediaUploader({ eventId }: { eventId: string }) {
  const [consent, setConsent] = useState(false)
  const upload = useUploadMedia(eventId)
  const disabled = !consent || upload.isPending

  const onChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files ?? [])
    event.target.value = ''
    const { valid, errors } = await validateFiles(files)
    errors.forEach((message) => toast.error(message))
    if (valid.length) upload.mutate(valid)
  }

  return (
    <div className="space-y-3 rounded-2xl bg-surface-2 p-4">
      <label className="flex items-start gap-3 text-sm">
        <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-0.5 size-5 accent-[var(--primary)]" />
        <span>Tengo autorización de las personas que aparecen (y de sus acudientes si son menores) para publicar este contenido.</span>
      </label>
      <label className={cn('flex cursor-pointer flex-col items-center gap-1 rounded-xl border-2 border-dashed border-primary bg-surface p-5 text-center focus-within:outline-3 focus-within:outline-accent', disabled && 'cursor-not-allowed opacity-50')}>
        <Upload className="size-6 text-primary" aria-hidden />
        <span className="font-bold">{upload.isPending ? 'Subiendo…' : 'Subir fotos o videos'}</span>
        <span className="text-xs text-muted">
          Hasta {MEDIA_CONFIG.MAX_FILES_PER_UPLOAD} archivos. Fotos de máximo {formatBytes(MEDIA_CONFIG.MAX_IMAGE_SIZE)} y videos de {formatBytes(MEDIA_CONFIG.MAX_VIDEO_SIZE)}.
        </span>
        <input
          type="file"
          multiple
          disabled={disabled}
          accept={[...MEDIA_CONFIG.ALLOWED_IMAGE_TYPES, ...MEDIA_CONFIG.ALLOWED_VIDEO_TYPES].join(',')}
          onChange={onChange}
          className="sr-only"
        />
      </label>
    </div>
  )
}
