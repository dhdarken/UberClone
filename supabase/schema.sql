-- Ejecuta este SQL en Supabase → SQL Editor → New query → Run

-- Perfiles de usuario (vinculados a auth.users)
create table if not exists public.profiles (
  id uuid references auth.users on delete cascade primary key,
  full_name text,
  phone text,
  rating numeric(3, 2) default 5.0,
  ride_count integer default 0,
  created_at timestamptz default now()
);

-- Viajes
create table if not exists public.rides (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  pickup_address text not null default 'Ubicación actual',
  pickup_lat double precision,
  pickup_lng double precision,
  dropoff_address text not null,
  dropoff_lat double precision,
  dropoff_lng double precision,
  ride_type text not null,
  status text not null default 'requested'
    check (status in ('requested', 'accepted', 'in_progress', 'completed', 'cancelled')),
  price_cents integer not null default 0,
  created_at timestamptz default now(),
  completed_at timestamptz
);

-- Destinos guardados
create table if not exists public.saved_places (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  title text not null,
  subtitle text,
  icon text not null default 'location',
  created_at timestamptz default now()
);

-- Row Level Security
alter table public.profiles enable row level security;
alter table public.rides enable row level security;
alter table public.saved_places enable row level security;

-- Políticas: profiles
create policy "Ver propio perfil"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Actualizar propio perfil"
  on public.profiles for update
  using (auth.uid() = id);

create policy "Insertar propio perfil"
  on public.profiles for insert
  with check (auth.uid() = id);

-- Políticas: rides
create policy "Ver propios viajes"
  on public.rides for select
  using (auth.uid() = user_id);

create policy "Crear propios viajes"
  on public.rides for insert
  with check (auth.uid() = user_id);

create policy "Actualizar propios viajes"
  on public.rides for update
  using (auth.uid() = user_id);

-- Políticas: saved_places
create policy "Ver lugares guardados"
  on public.saved_places for select
  using (auth.uid() = user_id);

create policy "Crear lugares guardados"
  on public.saved_places for insert
  with check (auth.uid() = user_id);

-- Trigger: crear perfil y lugares al registrarse
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, full_name)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', 'Usuario')
  );

  insert into public.saved_places (user_id, title, subtitle, icon) values
    (new.id, 'Casa', 'Agrega tu dirección de casa', 'home'),
    (new.id, 'Trabajo', 'Agrega tu dirección de trabajo', 'briefcase');

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
