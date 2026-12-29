create table if not exists public.admin_push_config (
 id boolean primary key default true check(id),
 public_key text not null,
 private_jwk jsonb not null
);
create table if not exists public.admin_push_devices (
 endpoint text primary key check (length(endpoint) between 1 and 2048),
 p256dh text not null, auth text not null,
 created_at timestamptz not null default now()
);
alter table public.admin_push_config enable row level security;
alter table public.admin_push_devices enable row level security;
revoke all on public.admin_push_config,public.admin_push_devices from public,anon,authenticated;
grant select,insert,update,delete on public.admin_push_config,public.admin_push_devices to service_role;
