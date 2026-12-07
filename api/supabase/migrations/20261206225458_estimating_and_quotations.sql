-- Catálogo público de referencia y registros de negocio aislados por empresa.
create table public.work_concepts (
    code text primary key check (code ~ '^[a-z][a-z0-9_]*$'),
    name text not null unique check (btrim(name) <> '')
);

create table public.work_concept_units (
    concept_code text not null references public.work_concepts(code),
    unit text not null check (unit in ('m²', 'm³', 'm', 'pieza', 'jornal')),
    primary key (concept_code, unit)
);

insert into public.work_concepts (code, name) values
    ('block_wall', 'Muro de block'), ('slab', 'Losa'),
    ('floor', 'Piso o firme'), ('stone_wall', 'Barda de piedra'),
    ('tile', 'Colocación de azulejo'), ('plaster', 'Revoque o aplanado'),
    ('demolition', 'Demolición'), ('foundation', 'Cimentación');

insert into public.work_concept_units (concept_code, unit) values
    ('block_wall', 'm²'), ('slab', 'm²'), ('slab', 'm³'),
    ('floor', 'm²'), ('floor', 'm'), ('stone_wall', 'm³'), ('stone_wall', 'm²'),
    ('tile', 'm²'), ('plaster', 'm²'), ('demolition', 'm²'), ('demolition', 'm³'),
    ('demolition', 'pieza'), ('foundation', 'm³'), ('foundation', 'pieza');

-- La versión conserva los valores cotizados. La API publica tramos completos.
create table public.pricing_rules (
    id uuid primary key default gen_random_uuid(),
    organization_id uuid not null references public.organizations(id),
    concept_code text not null,
    unit text not null,
    scope text not null check (scope in ('complete', 'labor', 'materials')),
    specification text not null default '' check (char_length(specification) <= 300),
    region text not null default '' check (char_length(region) <= 160),
    version integer not null check (version > 0),
    valid_from date not null default current_date,
    valid_until date check (valid_until >= valid_from),
    currency text not null default 'MXN' check (currency = 'MXN'),
    created_at timestamptz not null default now(),
    foreign key (concept_code, unit) references public.work_concept_units(concept_code, unit),
    unique (organization_id, id),
    unique (organization_id, id, concept_code, unit),
    unique (organization_id, concept_code, unit, scope, specification, region, version)
);
create index pricing_rules_concept_unit_idx on public.pricing_rules (concept_code, unit);

create table public.pricing_tiers (
    organization_id uuid not null,
    pricing_rule_id uuid not null,
    position smallint not null check (position between 1 and 12),
    upper_quantity numeric(16,4) check (upper_quantity > 0 and upper_quantity <> 'NaN'::numeric),
    unit_cost numeric(18,4) not null check (unit_cost >= 0 and unit_cost <> 'NaN'::numeric),
    primary key (organization_id, pricing_rule_id, position),
    foreign key (organization_id, pricing_rule_id) references public.pricing_rules(organization_id, id)
);
create unique index pricing_tiers_one_open_upper_idx
    on public.pricing_tiers (organization_id, pricing_rule_id, upper_quantity) nulls not distinct;

create unique index projects_organization_id_idx on public.projects (organization_id, id);

create table public.estimates (
    id uuid primary key default gen_random_uuid(),
    organization_id uuid not null references public.organizations(id),
    project_id uuid not null,
    name text not null check (char_length(btrim(name)) between 1 and 160),
    currency text not null default 'MXN' check (currency = 'MXN'),
    discount_percent numeric(5,2) not null default 0 check (discount_percent between 0 and 100),
    overhead_percent numeric(5,2) not null default 0 check (overhead_percent between 0 and 100),
    tax_percent numeric(5,2) not null default 0 check (tax_percent between 0 and 100),
    issuer text not null default '' check (char_length(issuer) <= 120),
    valid_until date,
    conditions text not null default '' check (char_length(conditions) <= 1500),
    revision integer not null default 1 check (revision > 0),
    created_at timestamptz not null default now(),
    foreign key (organization_id, project_id) references public.projects(organization_id, id),
    unique (organization_id, id)
);
create index estimates_project_idx on public.estimates (organization_id, project_id);

create table public.estimate_items (
    id uuid primary key default gen_random_uuid(),
    organization_id uuid not null,
    estimate_id uuid not null,
    position integer not null check (position > 0),
    name text not null check (char_length(btrim(name)) between 1 and 160),
    concept_code text,
    unit text not null check (unit in ('m²', 'm³', 'm', 'pieza', 'jornal')),
    quantity numeric(16,4) not null check (quantity > 0 and quantity <> 'NaN'::numeric),
    unit_price numeric(18,4) not null check (unit_price >= 0 and unit_price <> 'NaN'::numeric),
    amount numeric(32,2) not null check (amount >= 0 and amount <> 'NaN'::numeric),
    pricing_rule_id uuid,
    calculation jsonb check (jsonb_typeof(calculation) = 'object'),
    foreign key (organization_id, estimate_id) references public.estimates(organization_id, id),
    foreign key (concept_code, unit) references public.work_concept_units(concept_code, unit),
    foreign key (organization_id, pricing_rule_id, concept_code, unit)
        references public.pricing_rules(organization_id, id, concept_code, unit),
    unique (organization_id, estimate_id, position),
    check (
        (pricing_rule_id is null and calculation is null and amount = round(unit_price * quantity, 2))
        or (pricing_rule_id is not null and concept_code is not null and calculation is not null)
    )
);
create index estimate_items_rule_idx on public.estimate_items (organization_id, pricing_rule_id, concept_code, unit)
    where pricing_rule_id is not null;
create index estimate_items_concept_unit_idx on public.estimate_items (concept_code, unit);

create table public.quotations (
    id uuid primary key default gen_random_uuid(),
    organization_id uuid not null,
    estimate_id uuid not null,
    version integer not null check (version > 0),
    currency text not null default 'MXN' check (currency = 'MXN'),
    subtotal numeric(32,2) not null check (subtotal >= 0 and subtotal <> 'NaN'::numeric),
    discount numeric(32,2) not null default 0 check (discount between 0 and subtotal),
    overhead numeric(32,2) not null default 0 check (overhead >= 0 and overhead <> 'NaN'::numeric),
    tax numeric(32,2) not null default 0 check (tax >= 0 and tax <> 'NaN'::numeric),
    total numeric(32,2) generated always as (subtotal - discount + overhead + tax) stored,
    snapshot jsonb not null check (jsonb_typeof(snapshot) = 'object' and snapshot <> '{}'::jsonb),
    pdf_path text generated always as (organization_id::text || '/' || id::text || '.pdf') stored,
    issued_at timestamptz not null default now(),
    foreign key (organization_id, estimate_id) references public.estimates(organization_id, id),
    unique (organization_id, estimate_id, version),
    unique (pdf_path)
);

-- Protege el historial incluso si cambia una tarifa o desaparece un borrador.
create function private.reject_quotation_mutation()
returns trigger language plpgsql set search_path = '' as $$
begin
    raise exception 'Las cotizaciones emitidas son inmutables' using errcode = '23514';
end;
$$;
revoke all on function private.reject_quotation_mutation() from public, anon, authenticated;
create trigger quotations_are_immutable before update or delete on public.quotations
    for each row execute function private.reject_quotation_mutation();

-- Los clientes leen según membresía. La API autentica y autoriza las escrituras financieras.
alter table public.work_concepts enable row level security;
alter table public.work_concept_units enable row level security;
revoke all on public.work_concepts, public.work_concept_units from public, anon, authenticated, service_role;
grant select on public.work_concepts, public.work_concept_units to authenticated, service_role;
create policy work_concepts_read on public.work_concepts for select to authenticated using (true);
create policy work_concept_units_read on public.work_concept_units for select to authenticated using (true);

do $$
declare relation text;
begin
    foreach relation in array array['pricing_rules','pricing_tiers','estimates','estimate_items','quotations']
    loop
        execute format('alter table public.%I enable row level security', relation);
        execute format('revoke all on public.%I from public, anon, authenticated, service_role', relation);
        execute format('grant select on public.%I to authenticated', relation);
        execute format(
            'create policy member_read on public.%I for select to authenticated using '
            || '(organization_id in (select m.organization_id from public.organization_members m '
            || 'where m.user_id = (select auth.uid())))', relation);
    end loop;
end;
$$;
grant select, insert on public.pricing_rules, public.pricing_tiers, public.quotations to service_role;
grant select, insert, update, delete on public.estimates, public.estimate_items to service_role;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('obracost-quotations', 'obracost-quotations', false, 10485760, array['application/pdf']);

create policy obracost_quotation_pdf_member_read on storage.objects for select to authenticated
    using (bucket_id = 'obracost-quotations' and exists (
        select 1 from public.quotations q where q.pdf_path = storage.objects.name
    ));
