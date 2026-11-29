-- Bảng cho ứng dụng quản lý kho (đã chạy trên project Supabase của bạn)
create table public.kho_items (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  sku text not null,
  name text not null,
  pos text not null default '',
  qty integer not null default 0 check (qty >= 0),
  min_qty integer not null default 0,
  price numeric not null default 0,
  created_at timestamptz not null default now(),
  unique (user_id, sku)
);
create table public.kho_log (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  sku text not null,
  delta integer not null,
  qty_after integer not null,
  created_at timestamptz not null default now()
);
create index on public.kho_items (user_id);
create index on public.kho_log (user_id, created_at desc);
alter table public.kho_items enable row level security;
alter table public.kho_log enable row level security;
create policy "own items" on public.kho_items for all to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "own log" on public.kho_log for all to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);