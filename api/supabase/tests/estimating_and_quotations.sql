begin;
insert into auth.users(id) values ('20000000-0000-0000-0000-000000000001'),('20000000-0000-0000-0000-000000000002');
set local role authenticated;
select set_config('request.jwt.claim.sub','20000000-0000-0000-0000-000000000001',true);
select public.create_organization('Prueba estimaciones A');
select set_config('request.jwt.claim.sub','20000000-0000-0000-0000-000000000002',true);
select public.create_organization('Prueba estimaciones B');
reset role;

insert into public.clients (id,organization_id,name)
select '20000000-0000-0000-0000-000000000011',id,'Cliente de prueba' from public.organizations where name='Prueba estimaciones A';
insert into public.projects (id,organization_id,client_id,name)
select '20000000-0000-0000-0000-000000000021',organization_id,id,'Proyecto de prueba'
from public.clients where id='20000000-0000-0000-0000-000000000011';
insert into public.estimates (id,organization_id,project_id,name)
select '20000000-0000-0000-0000-000000000031',organization_id,id,'Presupuesto de prueba'
from public.projects where id='20000000-0000-0000-0000-000000000021';
insert into public.estimate_items (organization_id,estimate_id,position,name,unit,quantity,unit_price,amount)
select organization_id,id,1,'Muro','m²',32,520,16640
from public.estimates where id='20000000-0000-0000-0000-000000000031';
insert into public.quotations (organization_id, estimate_id, version, subtotal, discount, overhead, tax, snapshot)
select organization_id,id,1,16640,640,100,300,'{"test":true}'::jsonb
from public.estimates where id='20000000-0000-0000-0000-000000000031';

do $$
begin
    if not exists (select 1 from public.quotations where estimate_id='20000000-0000-0000-0000-000000000031' and total=16400) then
        raise exception 'Total incorrecto';
    end if;
    begin
        update public.quotations set subtotal=0,discount=0 where estimate_id='20000000-0000-0000-0000-000000000031';
        raise exception 'Cotización mutable';
    exception when check_violation then null;
    end;
end $$;

set local role authenticated;
do $$
begin
    if exists (select 1 from public.estimates where id='20000000-0000-0000-0000-000000000031') then
        raise exception 'La empresa B puede leer estimaciones de A';
    end if;
    if exists (select 1 from public.quotations where estimate_id='20000000-0000-0000-0000-000000000031') then
        raise exception 'La empresa B puede leer cotizaciones de A';
    end if;
end $$;
select set_config('request.jwt.claim.sub','20000000-0000-0000-0000-000000000001',true);
do $$
begin
    if not exists (select 1 from public.estimates where id='20000000-0000-0000-0000-000000000031') then
        raise exception 'La empresa A no puede leer su estimación';
    end if;
    if not exists (select 1 from public.quotations where estimate_id='20000000-0000-0000-0000-000000000031') then
        raise exception 'La empresa A no puede leer su cotización';
    end if;
    if has_table_privilege('authenticated','public.quotations','INSERT') then
        raise exception 'La escritura de la cotización quedó expuesta';
    end if;
end $$;
rollback;
