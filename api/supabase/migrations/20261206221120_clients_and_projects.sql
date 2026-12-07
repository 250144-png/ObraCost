create table public.clients (
    id uuid primary key default gen_random_uuid(),
    organization_id uuid not null references public.organizations(id),
    name text not null check (char_length(btrim(name)) between 1 and 160),
    created_at timestamptz not null default now(),
    unique (organization_id, id)
);

create table public.projects (
    id uuid primary key default gen_random_uuid(),
    organization_id uuid not null references public.organizations(id),
    client_id uuid not null,
    name text not null check (char_length(btrim(name)) between 1 and 160),
    created_at timestamptz not null default now(),
    foreign key (organization_id, client_id)
        references public.clients (organization_id, id)
);

create index projects_organization_client_idx on public.projects (organization_id, client_id);

alter table public.clients enable row level security;
alter table public.projects enable row level security;
revoke all on public.clients, public.projects from anon, authenticated;
grant select on public.clients, public.projects to authenticated;
grant insert (organization_id, name) on public.clients to authenticated;
grant insert (organization_id, client_id, name) on public.projects to authenticated;

create policy clients_read_member on public.clients for select to authenticated
    using (organization_id in (
        select organization_id from public.organization_members
        where user_id = (select auth.uid())
    ));

create policy projects_read_member on public.projects for select to authenticated
    using (organization_id in (
        select organization_id from public.organization_members
        where user_id = (select auth.uid())
    ));

create policy clients_create_owner on public.clients for insert to authenticated
    with check (organization_id in (
        select organization_id from public.organization_members
        where user_id = (select auth.uid()) and role = 'owner'
    ));

create policy projects_create_owner on public.projects for insert to authenticated
    with check (organization_id in (
        select organization_id from public.organization_members
        where user_id = (select auth.uid()) and role = 'owner'
    ));
