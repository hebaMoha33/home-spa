-- Additive migration. Existing bookings stay intact.
alter table public.bookings
  add column if not exists lead_source text not null default 'form' check (lead_source in ('form','whatsapp','phone','other')),
  add column if not exists received_at timestamptz,
  add column if not exists last_contact_at timestamptz,
  add column if not exists paid_amount numeric check (paid_amount >= 0 and paid_amount <= 100000),
  add column if not exists paid_at timestamptz,
  add column if not exists ad_click_id text check (char_length(ad_click_id) <= 300),
  add column if not exists ad_click_kind text check (ad_click_kind in ('gclid','gbraid','wbraid')),
  add column if not exists ads_consent boolean not null default false;

create table if not exists public.contact_clicks (
  id uuid primary key,
  created_at timestamptz not null default now(),
  channel text not null check (channel in ('whatsapp','phone'))
);
alter table public.contact_clicks enable row level security;
revoke all on table public.contact_clicks from public, anon, authenticated;
grant select, insert on table public.contact_clicks to service_role;
create index if not exists contact_clicks_created_idx on public.contact_clicks (created_at desc);
