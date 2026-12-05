-- Connect completed and ongoing work to the four visitor-facing areas of work.
begin;
alter table public.works
  add column if not exists focus_area text not null default '';

alter table public.works drop constraint if exists works_focus_area_check;
alter table public.works add constraint works_focus_area_check check (
  focus_area in (
    '',
    'local-governance',
    'education-skills-leadership',
    'technology-innovation',
    'climate-disaster'
  )
);
commit;
