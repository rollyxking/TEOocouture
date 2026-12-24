create table public.admins (user_id uuid primary key references auth.users on delete cascade);
alter table public.admins enable row level security;
create policy "see own admin row" on public.admins for select using (user_id = auth.uid());

create table public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text not null default '',
  regular_price numeric not null check (regular_price >= 0),
  sale_price numeric check (sale_price >= 0),
  sku text,
  stock int not null default 0 check (stock >= 0),
  sizes text[] not null default '{S,M,L,XL}',
  images text[] not null default '{}',
  featured boolean not null default false,
  published boolean not null default true,
  created_at timestamptz not null default now()
);
alter table public.products enable row level security;

create function public.is_admin() returns boolean language sql stable security definer set search_path = public
as $$ select exists (select 1 from admins where user_id = auth.uid()) $$;

create policy "read published" on public.products for select using (published or public.is_admin());
create policy "admin writes" on public.products for all using (public.is_admin()) with check (public.is_admin());

insert into storage.buckets (id, name, public) values ('products', 'products', true);
create policy "admin uploads" on storage.objects for insert with check (bucket_id = 'products' and public.is_admin());

-- After you sign up on the site, run this once with your email:
-- insert into public.admins select id from auth.users where email = 'you@example.com';
