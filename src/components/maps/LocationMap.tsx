import { ExternalLink, MapPin } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { embedUrl, externalMapsUrl, isValidCoordinate, type Location } from '@/lib/maps'

export function LocationMap({ venueName, ...location }: Location & { venueName: string }) {
  const { latitude, longitude } = location
  const link = externalMapsUrl(location)
  const hasMap = latitude !== null && longitude !== null && isValidCoordinate(latitude, longitude)

  return (
    <section className="space-y-3">
      <h3 className="flex items-center gap-2 text-lg font-bold"><MapPin className="size-5 text-accent" aria-hidden />{venueName}</h3>
      {hasMap && (
        <iframe
          title={`Mapa de ${venueName}`}
          src={embedUrl(latitude, longitude)}
          className="h-56 w-full rounded-2xl border"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      )}
      {link ? (
        <Button asChild variant="outline" size="sm">
          <a href={link} target="_blank" rel="noopener noreferrer"><ExternalLink aria-hidden />Abrir en Google Maps</a>
        </Button>
      ) : (
        <p className="text-sm text-muted">Este plan todavía no tiene ubicación en el mapa.</p>
      )}
    </section>
  )
}
