create table public.orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  customer text, phone text, address text,
  items jsonb not null, total numeric not null,
  status text not null default 'pending',
  created_at timestamptz not null default now()
);
alter table public.orders enable row level security;
create policy "own or admin read" on public.orders for select using (user_id = auth.uid() or public.is_admin());
create policy "admin update" on public.orders for update using (public.is_admin()) with check (public.is_admin());

-- prices are taken from the database, so a customer cannot change them
create function public.place_order(cart jsonb) returns public.orders
language plpgsql security definer set search_path = public as $$
declare line jsonb; p products; q int; list jsonb := '[]'; sum numeric := 0; meta jsonb; o orders;
begin
  if auth.uid() is null then raise exception 'Please log in'; end if;
  if jsonb_array_length(cart) = 0 then raise exception 'Cart is empty'; end if;
  for line in select * from jsonb_array_elements(cart) loop
    select * into p from products where id = (line->>'id')::uuid and published;
    q := (line->>'quantity')::int;
    if p.id is null then raise exception 'A product in your cart is no longer available'; end if;
    if q < 1 or q > p.stock then raise exception '% has only % in stock', p.name, p.stock; end if;
    sum := sum + coalesce(p.sale_price, p.regular_price) * q;
    list := list || jsonb_build_object('name', p.name, 'size', line->>'size', 'quantity', q);
  end loop;
  select raw_user_meta_data into meta from auth.users where id = auth.uid();
  insert into orders (customer, phone, address, items, total)
  values (meta->>'fullName', meta->>'phone', meta->>'address', list, sum) returning * into o;
  return o;
end $$;
