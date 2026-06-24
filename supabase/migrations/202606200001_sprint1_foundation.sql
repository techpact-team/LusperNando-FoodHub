create extension if not exists pgcrypto;

create table if not exists public.restaurants (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  legal_name text,
  phone text,
  email text,
  address text,
  currency text default 'NGN',
  timezone text default 'Africa/Lagos',
  logo_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.branches (
  id uuid primary key default gen_random_uuid(),
  restaurant_id uuid not null references public.restaurants(id) on delete cascade,
  name text not null,
  location text,
  address text,
  phone text,
  status text not null default 'active',
  is_active boolean default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.roles (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  display_name text not null,
  description text,
  created_at timestamptz not null default now()
);

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  restaurant_id uuid references public.restaurants(id) on delete set null,
  branch_id uuid references public.branches(id) on delete set null,
  role_id uuid references public.roles(id) on delete set null,
  full_name text,
  phone text,
  status text default 'active',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.staff (
  id uuid primary key default gen_random_uuid(),
  restaurant_id uuid not null references public.restaurants(id) on delete cascade,
  branch_id uuid references public.branches(id) on delete set null,
  profile_id uuid references public.profiles(id) on delete set null,
  full_name text not null,
  phone text,
  position text,
  employment_status text not null default 'active',
  start_date date,
  salary numeric,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  restaurant_id uuid not null references public.restaurants(id) on delete cascade,
  user_id uuid references auth.users(id) on delete set null,
  action text not null,
  entity_type text,
  entity_id uuid,
  description text,
  metadata jsonb,
  created_at timestamptz not null default now()
);

alter table public.restaurants add column if not exists legal_name text;
alter table public.restaurants add column if not exists phone text;
alter table public.restaurants add column if not exists email text;
alter table public.restaurants add column if not exists address text;
alter table public.restaurants add column if not exists currency text default 'NGN';
alter table public.restaurants add column if not exists timezone text default 'Africa/Lagos';
alter table public.restaurants add column if not exists logo_url text;
alter table public.restaurants add column if not exists updated_at timestamptz default now();

alter table public.branches add column if not exists location text;
alter table public.branches add column if not exists address text;
alter table public.branches add column if not exists phone text;
alter table public.branches add column if not exists status text default 'active';
alter table public.branches add column if not exists is_active boolean default true;
alter table public.branches add column if not exists updated_at timestamptz default now();

do $$
begin
  if exists (
    select 1 from information_schema.columns
    where table_schema = 'public' and table_name = 'branches' and column_name = 'location'
  ) then
    update public.branches set address = coalesce(address, location) where address is null;
  end if;

  if exists (
    select 1 from information_schema.columns
    where table_schema = 'public' and table_name = 'branches' and column_name = 'is_active'
  ) then
    update public.branches
    set status = case when is_active is false then 'inactive' else coalesce(status, 'active') end
    where status is null or is_active is false;
  end if;
end $$;

alter table public.roles add column if not exists display_name text;
alter table public.roles add column if not exists description text;
alter table public.roles add column if not exists created_at timestamptz default now();

alter table public.profiles add column if not exists restaurant_id uuid;
alter table public.profiles add column if not exists branch_id uuid;
alter table public.profiles add column if not exists role_id uuid;
alter table public.profiles add column if not exists full_name text;
alter table public.profiles add column if not exists phone text;
alter table public.profiles add column if not exists status text default 'active';
alter table public.profiles add column if not exists updated_at timestamptz default now();

alter table public.staff add column if not exists branch_id uuid;
alter table public.staff add column if not exists profile_id uuid;
alter table public.staff add column if not exists phone text;
alter table public.staff add column if not exists position text;
alter table public.staff add column if not exists employment_status text default 'active';
alter table public.staff add column if not exists start_date date;
alter table public.staff add column if not exists salary numeric;
alter table public.staff add column if not exists notes text;
alter table public.staff add column if not exists updated_at timestamptz default now();

alter table public.audit_logs add column if not exists user_id uuid;
alter table public.audit_logs add column if not exists entity_type text;
alter table public.audit_logs add column if not exists entity_id uuid;
alter table public.audit_logs add column if not exists description text;
alter table public.audit_logs add column if not exists metadata jsonb;

insert into public.roles (name, display_name, description)
select 'owner_admin', 'Owner / Admin', 'Full Sprint 1 system access for restaurant ownership and administration.'
where not exists (select 1 from public.roles where name = 'owner_admin');

insert into public.roles (name, display_name, description)
select 'supervisor', 'Supervisor', 'Dashboard and staff view access. Later sprints add controlled operational workflows.'
where not exists (select 1 from public.roles where name = 'supervisor');

insert into public.roles (name, display_name, description)
select 'cashier', 'Cashier', 'Dashboard-only Sprint 1 access. Sales and payments arrive later.'
where not exists (select 1 from public.roles where name = 'cashier');

insert into public.roles (name, display_name, description)
select 'chef', 'Chef / Kitchen Staff', 'Kitchen placeholder access only for Sprint 1.'
where not exists (select 1 from public.roles where name = 'chef');

update public.roles set display_name = 'Owner / Admin' where name = 'owner_admin';
update public.roles set display_name = 'Supervisor' where name = 'supervisor';
update public.roles set display_name = 'Cashier' where name = 'cashier';
update public.roles set display_name = 'Chef / Kitchen Staff' where name = 'chef';

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists set_restaurants_updated_at on public.restaurants;
create trigger set_restaurants_updated_at
before update on public.restaurants
for each row execute function public.set_updated_at();

drop trigger if exists set_branches_updated_at on public.branches;
create trigger set_branches_updated_at
before update on public.branches
for each row execute function public.set_updated_at();

drop trigger if exists set_profiles_updated_at on public.profiles;
create trigger set_profiles_updated_at
before update on public.profiles
for each row execute function public.set_updated_at();

drop trigger if exists set_staff_updated_at on public.staff;
create trigger set_staff_updated_at
before update on public.staff
for each row execute function public.set_updated_at();

create or replace function public.current_profile_restaurant_id()
returns uuid
language sql
stable
security definer
set search_path = public
as $$
  select restaurant_id from public.profiles where id = auth.uid();
$$;

create or replace function public.current_user_role_name()
returns text
language sql
stable
security definer
set search_path = public
as $$
  select r.name
  from public.profiles p
  join public.roles r on r.id = p.role_id
  where p.id = auth.uid();
$$;

create or replace function public.is_owner_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select public.current_user_role_name() = 'owner_admin';
$$;

alter table public.restaurants enable row level security;
alter table public.branches enable row level security;
alter table public.roles enable row level security;
alter table public.profiles enable row level security;
alter table public.staff enable row level security;
alter table public.audit_logs enable row level security;

drop policy if exists "sprint1_restaurants_read_assigned" on public.restaurants;
create policy "sprint1_restaurants_read_assigned"
on public.restaurants for select to authenticated
using (id = public.current_profile_restaurant_id());

drop policy if exists "sprint1_restaurants_owner_update" on public.restaurants;
create policy "sprint1_restaurants_owner_update"
on public.restaurants for update to authenticated
using (public.is_owner_admin() and id = public.current_profile_restaurant_id())
with check (public.is_owner_admin() and id = public.current_profile_restaurant_id());

drop policy if exists "sprint1_branches_read_assigned_restaurant" on public.branches;
create policy "sprint1_branches_read_assigned_restaurant"
on public.branches for select to authenticated
using (restaurant_id = public.current_profile_restaurant_id());

drop policy if exists "sprint1_branches_owner_insert" on public.branches;
create policy "sprint1_branches_owner_insert"
on public.branches for insert to authenticated
with check (public.is_owner_admin() and restaurant_id = public.current_profile_restaurant_id());

drop policy if exists "sprint1_branches_owner_update" on public.branches;
create policy "sprint1_branches_owner_update"
on public.branches for update to authenticated
using (public.is_owner_admin() and restaurant_id = public.current_profile_restaurant_id())
with check (public.is_owner_admin() and restaurant_id = public.current_profile_restaurant_id());

drop policy if exists "sprint1_roles_authenticated_read" on public.roles;
create policy "sprint1_roles_authenticated_read"
on public.roles for select to authenticated
using (true);

drop policy if exists "sprint1_profiles_read_own" on public.profiles;
create policy "sprint1_profiles_read_own"
on public.profiles for select to authenticated
using (id = auth.uid());

drop policy if exists "sprint1_profiles_owner_read_restaurant" on public.profiles;
create policy "sprint1_profiles_owner_read_restaurant"
on public.profiles for select to authenticated
using (public.is_owner_admin() and restaurant_id = public.current_profile_restaurant_id());

drop policy if exists "sprint1_profiles_owner_update_restaurant" on public.profiles;
create policy "sprint1_profiles_owner_update_restaurant"
on public.profiles for update to authenticated
using (public.is_owner_admin() and restaurant_id = public.current_profile_restaurant_id())
with check (public.is_owner_admin() and restaurant_id = public.current_profile_restaurant_id());

drop policy if exists "sprint1_staff_read_owner_supervisor" on public.staff;
create policy "sprint1_staff_read_owner_supervisor"
on public.staff for select to authenticated
using (
  restaurant_id = public.current_profile_restaurant_id()
  and public.current_user_role_name() in ('owner_admin', 'supervisor')
);

drop policy if exists "sprint1_staff_owner_insert" on public.staff;
create policy "sprint1_staff_owner_insert"
on public.staff for insert to authenticated
with check (public.is_owner_admin() and restaurant_id = public.current_profile_restaurant_id());

drop policy if exists "sprint1_staff_owner_update" on public.staff;
create policy "sprint1_staff_owner_update"
on public.staff for update to authenticated
using (public.is_owner_admin() and restaurant_id = public.current_profile_restaurant_id())
with check (public.is_owner_admin() and restaurant_id = public.current_profile_restaurant_id());

drop policy if exists "sprint1_staff_owner_delete" on public.staff;
create policy "sprint1_staff_owner_delete"
on public.staff for delete to authenticated
using (public.is_owner_admin() and restaurant_id = public.current_profile_restaurant_id());

drop policy if exists "sprint1_audit_read_restaurant" on public.audit_logs;
create policy "sprint1_audit_read_restaurant"
on public.audit_logs for select to authenticated
using (restaurant_id = public.current_profile_restaurant_id());

drop policy if exists "sprint1_audit_insert_own_restaurant" on public.audit_logs;
create policy "sprint1_audit_insert_own_restaurant"
on public.audit_logs for insert to authenticated
with check (restaurant_id = public.current_profile_restaurant_id() and user_id = auth.uid());
