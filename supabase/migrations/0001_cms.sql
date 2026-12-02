create extension if not exists pgcrypto;

create table if not exists public.cms_admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.cms_admins enable row level security;

create or replace function public.is_cms_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.cms_admins where user_id = auth.uid()
  );
$$;

revoke all on function public.is_cms_admin() from public;
grant execute on function public.is_cms_admin() to authenticated;

create table if not exists public.works (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 1 and 140),
  slug text not null unique check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  summary text not null check (char_length(summary) between 1 and 360),
  content text not null,
  image_url text,
  youtube_id text check (youtube_id is null or youtube_id ~ '^[A-Za-z0-9_-]{11}$'),
  published boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.works enable row level security;

create policy "Published works are public" on public.works
for select to anon, authenticated using (published);
create policy "Admins read all works" on public.works
for select to authenticated using (public.is_cms_admin());
create policy "Admins create works" on public.works
for insert to authenticated with check (public.is_cms_admin());
create policy "Admins update works" on public.works
for update to authenticated using (public.is_cms_admin()) with check (public.is_cms_admin());
create policy "Admins delete works" on public.works
for delete to authenticated using (public.is_cms_admin());

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('works', 'works', true, 5242880, array['image/jpeg', 'image/png', 'image/webp', 'image/gif'])
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

create policy "Admins upload work images" on storage.objects
for insert to authenticated with check (bucket_id = 'works' and public.is_cms_admin());
create policy "Admins update work images" on storage.objects
for update to authenticated using (bucket_id = 'works' and public.is_cms_admin());
create policy "Admins delete work images" on storage.objects
for delete to authenticated using (bucket_id = 'works' and public.is_cms_admin());
