# Contrato para conectar Supabase

El frontend ya tiene la implementación (`*.supabase.ts`), pero **no se ha probado contra un proyecto real**.
Esto es lo que espera encontrar. Los tipos exactos están en `src/types/database.ts`.

## Tablas

Todas con `id uuid` (generado), `created_at`, `updated_at`.

| Tabla | Columnas | Reglas |
| --- | --- | --- |
| `event_categories` | `name`, `color` | `name` único; `color` hex |
| `events` | `name`, `event_date date`, `start_time time`, `venue_name`, `latitude`, `longitude`, `maps_url`, `participation` (`women`, `men`, `mixed`), `max_participants`, `level` (`low`, `intermediate`, `advanced`, `betting`), `category_id` | FK a categorías **sin** borrado en cascada; `max_participants` entre 1 y 500 |
| `participants` | `event_id`, `full_name` | FK con cascada; único por evento y nombre normalizado (sin tildes, minúsculas, un solo espacio) |
| `event_media` | `event_id`, `storage_path`, `file_name`, `mime_type`, `size_bytes` | FK con cascada |
| `admin_users` | `user_id` | único, referencia a `auth.users` |

Índices sugeridos: `events(event_date)`, `events(category_id)`, `participants(event_id)`, `event_media(event_id)`.

## Vista `events_with_counts`

Todas las columnas de `events` más `participant_count` (entero). Créala con `security_invoker = true`.

## Función `register_participant(p_event_id uuid, p_full_name text)`

Es la **única** vía de inscripción pública. En una sola transacción:

1. Bloquea la fila del evento (`for update`) para que dos personas no tomen el último cupo.
2. Valida el nombre (3 a 60 caracteres), que el evento no haya empezado (zona `America/Bogota`), que no esté repetido y que haya cupo.
3. Inserta.

Errores que el frontend traduce (úsalos como mensaje de la excepción):
`INVALID_NAME`, `EVENT_CLOSED`, `DUPLICATE_PARTICIPANT`, `EVENT_FULL`.

Debe ser `security definer` con `search_path` fijo, ejecutable por `anon`.

También hace falta impedir en la base de datos que `max_participants` baje por debajo de los inscritos (trigger).

## Row Level Security (activada en las 5 tablas)

| Tabla | Público (`anon`) | Administrador |
| --- | --- | --- |
| `event_categories`, `events`, `event_media` | solo lectura | todo |
| `participants` | solo lectura (sin `insert`) | leer y borrar |
| `admin_users` | nada | cada usuario lee su propia fila; nadie escribe desde el cliente |

"Administrador" = `auth.uid()` presente en `admin_users`; estar autenticado no basta.
Desactiva el registro público de usuarios y crea la cuenta del administrador a mano.

## Storage

Bucket `event-media`, lectura pública, escritura y borrado solo para el administrador.
Configura en el bucket los mismos límites de `app/config/media.config.ts`:
tamaño máximo (50 MB) y tipos `image/jpeg`, `image/png`, `image/webp`, `video/mp4`, `video/webm`.
El límite de 8 MB para imágenes y la verificación del contenido real requieren una política o Edge Function adicional.

## Abuso

El campo trampa del formulario solo frena bots simples. Antes de publicar, limita la frecuencia de
`register_participant` (por ejemplo con una Edge Function y un CAPTCHA).

Nunca uses la `service_role` key en el frontend.
