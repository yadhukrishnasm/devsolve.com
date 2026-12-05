-- Preserves existing works, links, images, media, admin access, and RLS policies.
begin;
alter table public.works drop constraint if exists works_kind_check;
alter table public.works add constraint works_kind_check
  check (kind in ('work', 'programme', 'resource', 'career', 'link', 'image'));
alter table public.works
  add column if not exists category text not null default 'Project',
  add column if not exists featured boolean not null default false,
  add column if not exists status text not null default 'Active',
  add column if not exists start_date date,
  add column if not exists end_date date,
  add column if not exists deadline date,
  add column if not exists location text not null default '',
  add column if not exists audience text not null default '',
  add column if not exists client text not null default '',
  add column if not exists outcomes text not null default '',
  add column if not exists document_url text;
update public.works set category = 'Link' where kind = 'link';
update public.works set category = 'Image' where kind = 'image';
commit;
