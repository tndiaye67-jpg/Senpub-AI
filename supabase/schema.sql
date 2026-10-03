create table if not exists public.requests (
  id text primary key,
  client_description text not null check (char_length(client_description) between 1 and 5000),
  service text not null check (service in ('affiche', 'video', 'logo')),
  brief text not null check (char_length(brief) between 1 and 20000),
  prompt text not null check (char_length(prompt) between 1 and 30000),
  script text not null default '' check (char_length(script) <= 20000),
  production_info text not null default '' check (char_length(production_info) <= 10000),
  order_price_fcfa integer check (order_price_fcfa is null or order_price_fcfa >= 0),
  status text not null default 'prompt_ready' check (status = 'prompt_ready'),
  treated boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists public.portfolio_items (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 1 and 120),
  service text not null check (service in ('affiche', 'video', 'logo')),
  caption text not null default '' check (char_length(caption) <= 240),
  image_path text not null,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('senpub-portfolio', 'senpub-portfolio', true, 8388608, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do update
set public = true,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;

alter table public.requests enable row level security;
alter table public.admin_users enable row level security;
alter table public.portfolio_items enable row level security;

revoke all on public.requests from anon, authenticated;
revoke all on public.admin_users from anon, authenticated;
revoke all on public.portfolio_items from anon, authenticated;
grant insert on public.requests to anon, authenticated;
grant select, update on public.requests to authenticated;
grant select on public.portfolio_items to anon, authenticated;
grant insert, update, delete on public.portfolio_items to authenticated;

drop policy if exists "public_can_submit_requests" on public.requests;
create policy "public_can_submit_requests"
on public.requests
for insert
to anon, authenticated
with check (
  status = 'prompt_ready'
  and treated = false
  and service in ('affiche', 'video', 'logo')
  and char_length(client_description) between 1 and 5000
  and char_length(brief) between 1 and 20000
  and char_length(prompt) between 1 and 30000
);

create or replace function public.is_senpub_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.admin_users
    where user_id = (select auth.uid())
  );
$$;

revoke all on function public.is_senpub_admin() from public, anon;
grant execute on function public.is_senpub_admin() to authenticated;

drop policy if exists "public_can_read_active_portfolio" on public.portfolio_items;
create policy "public_can_read_active_portfolio"
on public.portfolio_items for select to anon, authenticated
using (is_active = true);

drop policy if exists "admins_can_read_all_portfolio" on public.portfolio_items;
create policy "admins_can_read_all_portfolio"
on public.portfolio_items for select to authenticated
using ((select public.is_senpub_admin()));

drop policy if exists "admins_can_publish_portfolio" on public.portfolio_items;
create policy "admins_can_publish_portfolio"
on public.portfolio_items for insert to authenticated
with check ((select public.is_senpub_admin()));

drop policy if exists "admins_can_update_portfolio" on public.portfolio_items;
create policy "admins_can_update_portfolio"
on public.portfolio_items for update to authenticated
using ((select public.is_senpub_admin()))
with check ((select public.is_senpub_admin()));

drop policy if exists "admins_can_delete_portfolio" on public.portfolio_items;
create policy "admins_can_delete_portfolio"
on public.portfolio_items for delete to authenticated
using ((select public.is_senpub_admin()));

drop policy if exists "public_can_view_portfolio_images" on storage.objects;
create policy "public_can_view_portfolio_images"
on storage.objects for select to anon, authenticated
using (bucket_id = 'senpub-portfolio');

drop policy if exists "admins_can_upload_portfolio_images" on storage.objects;
create policy "admins_can_upload_portfolio_images"
on storage.objects for insert to authenticated
with check (bucket_id = 'senpub-portfolio' and (select public.is_senpub_admin()));

drop policy if exists "admins_can_delete_portfolio_images" on storage.objects;
create policy "admins_can_delete_portfolio_images"
on storage.objects for delete to authenticated
using (bucket_id = 'senpub-portfolio' and (select public.is_senpub_admin()));

drop policy if exists "admins_can_read_requests" on public.requests;
create policy "admins_can_read_requests"
on public.requests
for select
to authenticated
using ((select public.is_senpub_admin()));

drop policy if exists "admins_can_update_requests" on public.requests;
create policy "admins_can_update_requests"
on public.requests
for update
to authenticated
using ((select public.is_senpub_admin()))
with check ((select public.is_senpub_admin()));
