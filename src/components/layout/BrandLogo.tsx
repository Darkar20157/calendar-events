import { APP_CONFIG } from '@/app/config/app.config'

/** Espacio del logo oficial: se activa con APP_CONFIG.logoSrc. */
export function BrandLogo() {
  return (
    <span className="flex items-center gap-2.5">
      {APP_CONFIG.logoSrc ? (
        <img src={APP_CONFIG.logoSrc} alt="" className="size-11 rounded-xl object-contain" />
      ) : (
        <span className="grid size-11 place-items-center rounded-xl border-2 border-dashed border-primary text-[0.7rem] font-bold text-primary" aria-hidden>
          Logo
        </span>
      )}
      <span className="font-display text-lg leading-none font-extrabold">
        Planes en Ibagué
        <span className="block text-sm font-semibold text-muted">Deportes</span>
      </span>
    </span>
  )
}
