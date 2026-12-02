alter table public.works
  add column if not exists kind text not null default 'work',
  add column if not exists external_url text;

do $$
begin
  if not exists (
    select 1
    from pg_constraint
    where conname = 'works_kind_check'
      and conrelid = 'public.works'::regclass
  ) then
    alter table public.works
      add constraint works_kind_check check (kind in ('work', 'link', 'image'));
  end if;
end $$;
