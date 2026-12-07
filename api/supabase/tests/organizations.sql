begin;

insert into auth.users (id) values
    ('10000000-0000-0000-0000-000000000001'),
    ('10000000-0000-0000-0000-000000000002');

set local role authenticated;
select set_config('request.jwt.claim.sub', '10000000-0000-0000-0000-000000000001', true);
select public.create_organization('Empresa A');

select set_config('request.jwt.claim.sub', '10000000-0000-0000-0000-000000000002', true);
select public.create_organization('Empresa B');

do $$
begin
    if (select array_agg(name) from public.organizations)
        is distinct from array['Empresa B']::text[] then
        raise exception 'La empresa B puede leer datos ajenos o no puede ver los propios';
    end if;
    if (select count(*) from public.organization_members where role = 'owner') <> 1 then
        raise exception 'La membresía del propietario no está aislada';
    end if;
    begin
        insert into public.organizations (name, created_by)
        values ('Empresa ajena', '10000000-0000-0000-0000-000000000001');
        raise exception 'La política permitió crear una empresa a nombre de otro usuario';
    exception when insufficient_privilege then
        null;
    end;
end;
$$;

select set_config('request.jwt.claim.sub', '10000000-0000-0000-0000-000000000001', true);
do $$
begin
    if (select array_agg(name) from public.organizations)
        is distinct from array['Empresa A']::text[] then
        raise exception 'La empresa A puede leer datos ajenos o no puede ver los propios';
    end if;
end;
$$;

rollback;
