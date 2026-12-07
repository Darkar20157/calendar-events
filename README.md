# Planes en Ibagué Deportes

Frontend en React + Vite + TypeScript + Tailwind CSS para publicar y administrar planes deportivos y sociales.

## Arrancar

Requiere Node 20.19 o superior.

```bash
npm install
npm run dev        # http://localhost:5173
```

| Ruta | Qué es |
| --- | --- |
| `/` | Página pública: calendario, tarjetas, detalle, inscripción, galería |
| `/admin` | Panel: planes, participantes, fotos y videos |
| `/admin/tipos` | Tipos de evento |

**Modo demo** (sin `.env`): datos de ejemplo en el navegador. Entra al panel con `admin@demo.co` / `demo1234`.
Los archivos que subas en la demo se pierden al recargar. El login demo **no es seguridad**: no publiques el sitio sin conectar Supabase.

Otros comandos: `npm run test`, `npm run typecheck`, `npm run build`, `npm run preview`.

## Conectar Supabase

1. Copia `.env.example` a `.env` y completa `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY`.
2. Crea en Supabase lo descrito en [`docs/SUPABASE.md`](docs/SUPABASE.md).
3. Reinicia `npm run dev`. La app deja el modo demo automáticamente.

## Cómo está organizado

- `components/`: piezas visuales que reciben datos por props.
- `features/<módulo>/`: lógica del módulo (componentes conectados, hooks, servicios, esquemas, tipos).
- `features/<módulo>/services/`: `*.service.ts` define el contrato; `*.demo.ts` y `*.supabase.ts` lo implementan.
  Ningún componente llama a Supabase directamente.
- `pages/`, `app/`: rutas, proveedores y configuración.
- Añadidos a la estructura pedida: `features/auth/` (acceso del administrador), `lib/demo/` y `test/`.

## Personalizar

| Qué | Dónde |
| --- | --- |
| Logo oficial | Copia el archivo a `public/` y pon la ruta en `app/config/app.config.ts` (`logoSrc`) |
| Colores | `styles/themes.css` |
| Límites de fotos y videos | `app/config/media.config.ts` |
| Colores de los tipos de evento | `CATEGORY_COLORS` en `app/config/app.config.ts` |

Los componentes de `components/ui/` siguen el estilo de shadcn/ui, escritos a la medida; `components.json` permite añadir más con su CLI.

## Decisiones tomadas

- Solo el administrador sube fotos y videos, para evitar abusos de cargas anónimas.
- Un plan que ya empezó no admite inscripciones.
- Dos nombres iguales (sin contar tildes ni mayúsculas) no pueden inscribirse en el mismo plan.
- Fechas y horas se tratan como hora local de Colombia.
