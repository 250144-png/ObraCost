begin;

insert into auth.users (id) values
    ('10000000-0000-0000-0000-000000000001'),
    ('10000000-0000-0000-0000-000000000002');

set local role authenticated;
select set_config('request.jwt.claim.sub', '10000000-0000-0000-0000-000000000001', true);
select set_config('obracost_test.organization_a', public.create_organization('Empresa A')::text, true);
with saved as (
    insert into public.clients (organization_id, name)
    values (current_setting('obracost_test.organization_a')::uuid, 'Cliente A')
    returning id
) select set_config('obracost_test.client_a', id::text, true) from saved;

select set_config('request.jwt.claim.sub', '10000000-0000-0000-0000-000000000002', true);
select set_config('obracost_test.organization_b', public.create_organization('Empresa B')::text, true);
with saved as (
    insert into public.clients (organization_id, name)
    values (current_setting('obracost_test.organization_b')::uuid, 'Cliente B')
    returning id
) insert into public.projects (organization_id, client_id, name)
    select current_setting('obracost_test.organization_b')::uuid, id, 'Obra B' from saved;

do $$
begin
    if (select array_agg(name) from public.clients) is distinct from array['Cliente B']::text[] then
        raise exception 'Lectura de clientes fuera de la empresa';
    end if;
    if (select array_agg(name) from public.projects) is distinct from array['Obra B']::text[] then
        raise exception 'El propietario no puede leer su obra';
    end if;
    begin
        insert into public.clients (organization_id, name)
        values (current_setting('obracost_test.organization_a')::uuid, 'Intruso');
        raise exception 'Alta de cliente permitida en empresa ajena';
    exception when insufficient_privilege then null;
    end;
    begin
        insert into public.projects (organization_id, client_id, name)
        values (current_setting('obracost_test.organization_b')::uuid,
            current_setting('obracost_test.client_a')::uuid, 'Vínculo inválido');
        raise exception 'Vínculo de obra con cliente ajeno';
    exception when foreign_key_violation then null;
    end;
end;
$$;

select set_config('request.jwt.claim.sub', '10000000-0000-0000-0000-000000000001', true);
do $$
begin
    if exists (select 1 from public.projects) then
        raise exception 'Lectura de obras fuera de la empresa';
    end if;
end;
$$;

rollback;
