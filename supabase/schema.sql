-- Planes en Ibagué Deportes. Pegar completo en Supabase > SQL Editor y ejecutar UNA vez.
begin;

-- ---------- Tablas ----------
create table public.event_categories (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(btrim(name)) between 2 and 40),
  color text not null check (color ~* '^#[0-9a-f]{6}$'),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create unique index event_categories_name_key on public.event_categories (lower(btrim(name)));

create table public.events (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(btrim(name)) between 1 and 80),
  event_date date not null,
  start_time time not null,
  venue_name text not null check (char_length(btrim(venue_name)) between 1 and 100),
  latitude double precision check (latitude between -90 and 90),
  longitude double precision check (longitude between -180 and 180),
  maps_url text check (maps_url ~ '^https://'),
  participation text not null check (participation in ('women', 'men', 'mixed')),
  max_participants integer not null check (max_participants between 1 and 500),
  level text not null check (level in ('low', 'intermediate', 'advanced', 'betting')),
  category_id uuid not null references public.event_categories (id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index events_date_idx on public.events (event_date);
create index events_category_idx on public.events (category_id);

-- Igual que en el frontend: sin tildes, en minúsculas y con un solo espacio.
create function public.normalize_name(value text) returns text
language sql immutable set search_path = '' as $$
  select lower(regexp_replace(regexp_replace(normalize(btrim(value), NFD), '[̀-ͯ]', '', 'g'), '\s+', ' ', 'g'))
$$;

create table public.participants (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references public.events (id) on delete cascade,
  full_name text not null check (char_length(full_name) between 3 and 60),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create unique index participants_unique_name on public.participants (event_id, public.normalize_name(full_name));

create table public.event_media (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references public.events (id) on delete cascade,
  storage_path text not null unique,
  file_name text not null,
  mime_type text not null check (mime_type in ('image/jpeg', 'image/png', 'image/webp', 'video/mp4', 'video/webm')),
  size_bytes bigint not null check (size_bytes > 0 and size_bytes <= 52428800),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index event_media_event_idx on public.event_media (event_id);

create table public.admin_users (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users (id) on delete cascade,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ---------- Auditoría ----------
create function public.touch_updated_at() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.updated_at := now();
  return new;
end $$;

create trigger touch before update on public.event_categories for each row execute function public.touch_updated_at();
create trigger touch before update on public.events for each row execute function public.touch_updated_at();
create trigger touch before update on public.participants for each row execute function public.touch_updated_at();
create trigger touch before update on public.event_media for each row execute function public.touch_updated_at();
create trigger touch before update on public.admin_users for each row execute function public.touch_updated_at();

-- No permitir un cupo menor que los inscritos.
create function public.check_capacity() returns trigger
language plpgsql set search_path = '' as $$
begin
  if new.max_participants < (select count(*) from public.participants p where p.event_id = new.id) then
    raise exception 'CAPACITY_BELOW_ENROLLED';
  end if;
  return new;
end $$;
create trigger check_capacity before update of max_participants on public.events
  for each row execute function public.check_capacity();

-- ---------- Vista con contador ----------
create view public.events_with_counts with (security_invoker = true) as
  select e.*, (select count(*) from public.participants p where p.event_id = e.id)::integer as participant_count
  from public.events e;

-- ---------- Inscripción (única vía pública) ----------
create function public.register_participant(p_event_id uuid, p_full_name text) returns void
language plpgsql security definer set search_path = '' as $$
declare
  v_name text := regexp_replace(btrim(coalesce(p_full_name, '')), '\s+', ' ', 'g');
  v_event public.events%rowtype;
begin
  if char_length(v_name) not between 3 and 60 or normalize(v_name, NFD) !~ '^[[:alpha:]̀-ͯ .''-]+$' then
    raise exception 'INVALID_NAME';
  end if;

  -- El bloqueo pone en fila las inscripciones simultáneas del mismo evento.
  select * into v_event from public.events where id = p_event_id for update;
  if not found or (v_event.event_date + v_event.start_time) <= (now() at time zone 'America/Bogota') then
    raise exception 'EVENT_CLOSED';
  end if;

  if exists (select 1 from public.participants
             where event_id = p_event_id and public.normalize_name(full_name) = public.normalize_name(v_name)) then
    raise exception 'DUPLICATE_PARTICIPANT';
  end if;
  if (select count(*) from public.participants where event_id = p_event_id) >= v_event.max_participants then
    raise exception 'EVENT_FULL';
  end if;

  insert into public.participants (event_id, full_name) values (p_event_id, v_name);
end $$;

-- ---------- Administrador ----------
create function public.is_admin() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.admin_users where user_id = auth.uid())
$$;

-- ---------- Permisos ----------
revoke all on public.event_categories, public.events, public.participants, public.event_media,
  public.admin_users, public.events_with_counts from anon, authenticated;

grant select on public.event_categories, public.events, public.participants, public.event_media,
  public.events_with_counts to anon, authenticated;
grant insert, update, delete on public.event_categories, public.events, public.event_media to authenticated;
grant delete on public.participants to authenticated;
grant select on public.admin_users to authenticated;

revoke execute on function public.register_participant(uuid, text) from public;
grant execute on function public.register_participant(uuid, text) to anon, authenticated;
grant execute on function public.is_admin(), public.normalize_name(text) to anon, authenticated;

-- ---------- Row Level Security ----------
alter table public.event_categories enable row level security;
alter table public.events enable row level security;
alter table public.participants enable row level security;
alter table public.event_media enable row level security;
alter table public.admin_users enable row level security;

create policy "lectura publica" on public.event_categories for select using (true);
create policy "lectura publica" on public.events for select using (true);
create policy "lectura publica" on public.participants for select using (true);
create policy "lectura publica" on public.event_media for select using (true);

create policy "admin gestiona" on public.event_categories for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admin gestiona" on public.events for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admin gestiona" on public.event_media for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admin elimina" on public.participants for delete to authenticated using (public.is_admin());
create policy "leer propia fila" on public.admin_users for select to authenticated using (user_id = auth.uid());

-- ---------- Storage ----------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('event-media', 'event-media', true, 52428800,
        array['image/jpeg', 'image/png', 'image/webp', 'video/mp4', 'video/webm']);

create policy "admin ve event-media" on storage.objects for select to authenticated using (bucket_id = 'event-media' and public.is_admin());
create policy "admin sube event-media" on storage.objects for insert to authenticated with check (bucket_id = 'event-media' and public.is_admin());
create policy "admin borra event-media" on storage.objects for delete to authenticated using (bucket_id = 'event-media' and public.is_admin());

commit;
