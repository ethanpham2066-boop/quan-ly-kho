-- Quản lý kho dùng chung: cấu trúc đầy đủ (bản mới nhất)
-- Chạy một lần trong Supabase > SQL Editor trên project trống.

-- ===== Bảng =====
create table public.kho_shops (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  owner_id uuid not null references auth.users(id),
  created_at timestamptz not null default now()
);

create table public.kho_members (
  shop_id uuid not null references public.kho_shops(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  email text not null,
  role text not null check (role in ('owner','staff')),
  created_at timestamptz not null default now(),
  primary key (shop_id, user_id)
);
create index on public.kho_members (user_id);

create table public.kho_items (
  id bigint generated always as identity primary key,
  shop_id uuid not null references public.kho_shops(id),
  created_by uuid not null default auth.uid() references auth.users(id) on delete cascade,
  created_by_email text not null default '',
  updated_by uuid,
  updated_by_email text not null default '',
  updated_at timestamptz not null default now(),
  sku text not null,
  name text not null,
  pos text not null default '',
  qty integer not null default 0 check (qty >= 0),
  min_qty integer not null default 0,
  price numeric not null default 0,
  created_at timestamptz not null default now(),
  constraint kho_items_shop_sku_key unique (shop_id, sku)
);
create index on public.kho_items (shop_id);

create table public.kho_log (
  id bigint generated always as identity primary key,
  shop_id uuid not null references public.kho_shops(id),
  actor_id uuid references auth.users(id) on delete cascade,
  actor_email text not null default '',
  sku text not null,
  action text not null default 'edit',   -- create | in | out | edit | delete
  delta integer not null,
  qty_after integer not null,
  note text,
  created_at timestamptz not null default now()
);
create index on public.kho_log (shop_id, created_at desc);

alter table public.kho_shops enable row level security;
alter table public.kho_members enable row level security;
alter table public.kho_items enable row level security;
alter table public.kho_log enable row level security;

-- ===== Hàm hỗ trợ phân quyền =====
create function public.kho_is_member(p_shop uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.kho_members
                 where shop_id = p_shop and user_id = (select auth.uid()))
$$;

create function public.kho_is_owner(p_shop uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.kho_members
                 where shop_id = p_shop and user_id = (select auth.uid()) and role = 'owner')
$$;

-- ===== Hàm cho web gọi =====
create function public.kho_create_shop(p_name text) returns uuid
language plpgsql security definer set search_path = '' as $$
declare s uuid;
begin
  if auth.uid() is null then raise exception 'Chưa đăng nhập'; end if;
  if length(trim(coalesce(p_name,''))) = 0 then raise exception 'Nhập tên kho'; end if;
  insert into public.kho_shops(name, owner_id) values (trim(p_name), auth.uid()) returning id into s;
  insert into public.kho_members(shop_id, user_id, email, role)
    values (s, auth.uid(), coalesce(auth.jwt()->>'email',''), 'owner');
  return s;
end $$;

create function public.kho_add_member(p_shop uuid, p_email text) returns void
language plpgsql security definer set search_path = '' as $$
declare uid uuid; em text;
begin
  if not public.kho_is_owner(p_shop) then raise exception 'Chỉ chủ kho mới thêm được nhân viên'; end if;
  select id, email into uid, em from auth.users where lower(email) = lower(trim(p_email));
  if uid is null then raise exception 'Email này chưa có tài khoản. Hãy bảo họ tạo tài khoản trước.'; end if;
  insert into public.kho_members(shop_id, user_id, email, role) values (p_shop, uid, em, 'staff')
    on conflict do nothing;
end $$;

-- ===== Trigger: ghi người sửa và lịch sử =====
create function public.kho_items_stamp() returns trigger
language plpgsql set search_path = '' as $$
begin
  if tg_op = 'INSERT' then
    new.created_by := coalesce(auth.uid(), new.created_by);
    new.created_by_email := coalesce(auth.jwt()->>'email', '');
  end if;
  new.updated_by := auth.uid();
  new.updated_by_email := coalesce(auth.jwt()->>'email', '');
  new.updated_at := now();
  return new;
end $$;

create function public.kho_items_audit() returns trigger
language plpgsql security definer set search_path = '' as $$
declare e text := coalesce(auth.jwt()->>'email', '');
begin
  if tg_op = 'INSERT' then
    insert into public.kho_log(shop_id, actor_id, actor_email, sku, action, delta, qty_after, note)
    values (new.shop_id, auth.uid(), e, new.sku, 'create', new.qty, new.qty, 'Thêm mặt hàng ' || new.name);
  elsif tg_op = 'UPDATE' then
    if new.qty <> old.qty then
      insert into public.kho_log(shop_id, actor_id, actor_email, sku, action, delta, qty_after)
      values (new.shop_id, auth.uid(), e, new.sku,
              case when new.qty > old.qty then 'in' else 'out' end, new.qty - old.qty, new.qty);
    end if;
    if (new.name, new.pos, new.min_qty, new.price) is distinct from (old.name, old.pos, old.min_qty, old.price) then
      insert into public.kho_log(shop_id, actor_id, actor_email, sku, action, delta, qty_after, note)
      values (new.shop_id, auth.uid(), e, new.sku, 'edit', 0, new.qty,
        'Sửa: ' || concat_ws(', ',
          case when new.name <> old.name then 'tên' end,
          case when new.pos <> old.pos then 'vị trí' end,
          case when new.min_qty <> old.min_qty then 'mức tối thiểu' end,
          case when new.price <> old.price then 'đơn giá' end));
    end if;
  else
    insert into public.kho_log(shop_id, actor_id, actor_email, sku, action, delta, qty_after, note)
    values (old.shop_id, auth.uid(), e, old.sku, 'delete', -old.qty, 0, 'Xóa mặt hàng ' || old.name);
  end if;
  return null;
end $$;

create trigger kho_items_stamp_t before insert or update on public.kho_items
  for each row execute function public.kho_items_stamp();
create trigger kho_items_audit_t after insert or update or delete on public.kho_items
  for each row execute function public.kho_items_audit();

-- ===== Quy tắc RLS =====
-- Thành viên: xem, thêm, sửa. Chỉ chủ kho: xóa hàng, thêm/gỡ nhân viên, đổi tên kho.
create policy "shops read" on public.kho_shops for select to authenticated
  using (public.kho_is_member(id));
create policy "shops rename" on public.kho_shops for update to authenticated
  using (public.kho_is_owner(id)) with check (public.kho_is_owner(id));

create policy "members read" on public.kho_members for select to authenticated
  using (public.kho_is_member(shop_id));
create policy "members remove staff" on public.kho_members for delete to authenticated
  using (public.kho_is_owner(shop_id) and role = 'staff');

create policy "items read" on public.kho_items for select to authenticated
  using (public.kho_is_member(shop_id));
create policy "items add" on public.kho_items for insert to authenticated
  with check (public.kho_is_member(shop_id));
create policy "items edit" on public.kho_items for update to authenticated
  using (public.kho_is_member(shop_id)) with check (public.kho_is_member(shop_id));
create policy "items delete owner" on public.kho_items for delete to authenticated
  using (public.kho_is_owner(shop_id));

create policy "log read" on public.kho_log for select to authenticated
  using (public.kho_is_member(shop_id));   -- chỉ trigger được ghi, web không ghi trực tiếp

-- ===== Quyền gọi hàm =====
revoke all on function public.kho_is_member(uuid), public.kho_is_owner(uuid),
  public.kho_create_shop(text), public.kho_add_member(uuid, text) from public, anon;
grant execute on function public.kho_is_member(uuid), public.kho_is_owner(uuid),
  public.kho_create_shop(text), public.kho_add_member(uuid, text) to authenticated;
revoke all on function public.kho_items_stamp(), public.kho_items_audit()
  from public, anon, authenticated;