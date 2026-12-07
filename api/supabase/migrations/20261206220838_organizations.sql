create schema if not exists private;
revoke all on schema private from public;

create table public.organizations (
    id uuid primary key default gen_random_uuid(),
    name text not null check (char_length(btrim(name)) between 1 and 160),
    created_by uuid not null references auth.users(id),
    created_at timestamptz not null default now()
);

create table public.organization_members (
    organization_id uuid not null references public.organizations(id) on delete cascade,
    user_id uuid not null references auth.users(id) on delete cascade,
    role text not null check (role in ('owner', 'member')),
    primary key (organization_id, user_id)
);

create index organization_members_user_idx
    on public.organization_members (user_id, organization_id);

alter table public.organizations enable row level security;
alter table public.organization_members enable row level security;
revoke all on public.organizations, public.organization_members from anon, authenticated;
grant select on public.organizations, public.organization_members to authenticated;
grant insert (name, created_by) on public.organizations to authenticated;

create policy organization_members_read_own
    on public.organization_members for select to authenticated
    using (user_id = (select auth.uid()));

create policy organizations_read_member
    on public.organizations for select to authenticated
    using (id in (
        select member.organization_id from public.organization_members member
        where member.user_id = (select auth.uid())
    ));

create policy organizations_insert_as_self
    on public.organizations for insert to authenticated
    with check (created_by = (select auth.uid()));

create function private.add_organization_owner()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
    insert into public.organization_members (organization_id, user_id, role)
    values (new.id, new.created_by, 'owner');
    return new;
end;
$$;

revoke all on function private.add_organization_owner() from public, anon, authenticated;

create trigger organizations_add_owner
    after insert on public.organizations
    for each row execute function private.add_organization_owner();

create function public.create_organization(organization_name text)
returns uuid
language plpgsql
security invoker
set search_path = ''
as $$
declare
    organization_id uuid := gen_random_uuid();
begin
    insert into public.organizations (id, name, created_by)
    values (organization_id, btrim(organization_name), auth.uid());
    return organization_id;
end;
$$;

grant insert (id) on public.organizations to authenticated;
revoke all on function public.create_organization(text) from public, anon;
grant execute on function public.create_organization(text) to authenticated;
