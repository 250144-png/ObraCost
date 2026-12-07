import { useCallback, useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { ArrowDownToLine, ArrowLeft, ArrowRight, Building2, Calculator, ChevronRight, ClipboardList, FileText, LayoutDashboard, Pencil, Plus, Search, SlidersHorizontal, Trash2, Users, X, Cloud } from 'lucide-react'
import Workspace from './Workspace.tsx'
import { API, LOCAL_API_AVAILABLE, decimal, money, request, root, type Estimate, type Named, type Suggestion, type WorkspaceData } from './local.ts'
import { supabase } from './auth.ts'
import type { Session } from '@supabase/supabase-js'
import './App.css'

const sections = [
  { name: 'Inicio', icon: LayoutDashboard },
  { name: 'Obras', icon: Building2 },
  { name: 'Presupuestos', icon: ClipboardList },
  { name: 'Clientes', icon: Users },
  { name: 'Tarifas', icon: SlidersHorizontal },
] as const
type Section = typeof sections[number]['name'] | 'Cuenta'
type Creation = 'clientes' | 'obras' | 'presupuestos' | 'tarifas'
const scopes = ['Completo', 'Mano de obra', 'Material']
const units = ['m²', 'm³', 'm', 'pieza', 'jornal']
const hints: Record<string,string> = {
  'Muro de block': 'Ej. block de 12 cm',
  'Losa': 'Ej. maciza de 12 cm con cimbra',
  'Piso o firme': 'Ej. firme de 8 cm con nivelación',
  'Barda de piedra': 'Ej. piedra braza, sin cimentación',
  'Colocación de azulejo': 'Ej. muro y pieza de 30 × 60 cm',
  'Revoque o aplanado': 'Ej. exterior, una cara',
  'Demolición': 'Ej. firme de concreto, con acarreo',
  'Cimentación': 'Ej. zapata corrida según plano',
}
const empty: WorkspaceData = { projects: [], clients: [], estimates: [], rules: [], concepts: {} }
const errorText = (reason: unknown) => reason instanceof Error && reason.message !== 'Failed to fetch'
  ? reason.message : 'No se pudo conectar con el espacio local.'
const field = (data: FormData, key: string) => String(data.get(key) ?? '').trim()
const searchable = (value: string) => value.normalize('NFD').replace(/\p{M}/gu, '').toLocaleLowerCase('es-MX')

function Dialog({ title, close, children }: { title: string; close: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => { ref.current?.showModal() }, [])
  return <dialog ref={ref} onClose={close} aria-labelledby="dialog-title">
    <div className="dialog-head"><h2 id="dialog-title">{title}</h2><button className="icon-button" aria-label="Cerrar" onClick={close}><X size={20} /></button></div>
    {children}
  </dialog>
}

function ItemEditor({ concepts, busy, add }: {
  concepts: Record<string, string[]>; busy: boolean
  add: (body: object) => Promise<boolean>
}) {
  const [concept, setConcept] = useState('')
  const [unit, setUnit] = useState('m²')
  const [scope, setScope] = useState('Completo')
  const [specification, setSpecification] = useState('')
  const [quantity, setQuantity] = useState('')
  const [suggestion, setSuggestion] = useState<Suggestion>()
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const [length, setLength] = useState('')
  const [width, setWidth] = useState('')
  const [depth, setDepth] = useState('')
  const [opening, setOpening] = useState('')
  const payload = { concept, unit, scope, specification }
  const invalidate = () => { setSuggestion(undefined); setMessage('') }
  async function suggest() {
    setLoading(true)
    invalidate()
    try {
      setSuggestion(await request('/suggestions', { method: 'POST', body: { ...payload, quantity: decimal(quantity) } }))
    } catch (reason) { setMessage(errorText(reason)) }
    finally { setLoading(false) }
  }
  async function measure() {
    setLoading(true)
    invalidate()
    try {
      const result = await request<{quantity:string}>('/measurements', {method:'POST', body:{
        length: decimal(length), width: decimal(width),
        ...(unit === 'm³' ? {depth: decimal(depth)} : {}),
        ...(opening.trim() ? {opening: decimal(opening)} : {}),
      }})
      setQuantity(result.quantity)
    } catch (reason) { setMessage(errorText(reason)) }
    finally { setLoading(false) }
  }
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const useRule = data.get('apply') === 'on' && suggestion
    if (await add({
      name: useRule ? concept : concept ? [concept, scope, specification.trim()].filter(Boolean).join(' · ') : field(data, 'name'),
      unit, quantity: decimal(quantity),
      ...(useRule ? { suggestion: payload } : { unit_price: decimal(field(data, 'price')) }),
    })) {
      form.reset()
      setConcept('')
      setUnit('m²')
      setScope('Completo')
      setSpecification('')
      setQuantity('')
      invalidate()
    }
  }
  return <form className="item-editor" onSubmit={submit}>
    <div className="panel-head"><div><h2>Nueva partida</h2></div><Calculator size={20}/></div>
    <fieldset disabled={loading || busy} className="fields">
      <label>Concepto<select value={concept} onChange={e => {
        const value = e.target.value
        setConcept(value); setUnit(concepts[value]?.[0] ?? 'm²'); invalidate()
      }}><option value="">Concepto libre</option>{Object.keys(concepts).map(name => <option key={name}>{name}</option>)}</select></label>
      {!concept && <label>Descripción<input name="name" required maxLength={160}/></label>}
      {concept && <><label>Alcance<select value={scope} onChange={e => { setScope(e.target.value); invalidate() }}>
        {scopes.map(name => <option key={name}>{name}</option>)}</select></label>
        <label>Especificación<input placeholder={hints[concept]} maxLength={80} value={specification} onChange={e => { setSpecification(e.target.value); invalidate() }}/></label></>}
      {concept && <input type="hidden" name="name" value={concept}/>}
      <div className="pair">
        <label>Cantidad<input required inputMode="decimal" value={quantity} onChange={e => { setQuantity(e.target.value); invalidate() }}/></label>
        <label>Unidad<select value={unit} onChange={e => { setUnit(e.target.value); invalidate() }}>{(concepts[concept] ?? units).map(item => <option key={item}>{item}</option>)}</select></label>
      </div>
      {(unit === 'm²' || unit === 'm³') && <details className="measure">
        <summary>Calcular cantidad con medidas</summary>
        <div className="pair"><label>Largo (m)<input inputMode="decimal" value={length} onChange={e => setLength(e.target.value)}/></label>
          <label>Ancho o alto (m)<input inputMode="decimal" value={width} onChange={e => setWidth(e.target.value)}/></label></div>
        {unit === 'm³' && <label>Espesor o profundidad (m)<input inputMode="decimal" value={depth} onChange={e => setDepth(e.target.value)}/></label>}
        <label>Área a descontar (m²)<input inputMode="decimal" value={opening} onChange={e => setOpening(e.target.value)}/></label>
        <button type="button" className="button secondary" disabled={!length || !width || (unit === 'm³' && !depth)} onClick={() => void measure()}>Usar cantidad calculada</button>
      </details>}
      <label>Precio unitario (MXN)<input name="price" inputMode="decimal" placeholder="0.00"/></label>
      {message && <p className="notice" role="status">{message}</p>}
      {suggestion && <div className="suggestion">
        <strong>{money(suggestion.amount)} por tarifa</strong>
        {suggestion.components.map((part, index) => <div key={index}>{part.quantity} {unit} × {money(part.rate)} = {money(part.amount)}</div>)}
        <label className="check"><input type="checkbox" name="apply" defaultChecked/> Aplicar tarifa sugerida</label>
      </div>}
      <div className="item-actions">
        {concept && <button type="button" className="button secondary" disabled={!quantity || loading} onClick={() => void suggest()}><Calculator size={16}/>Sugerir costo</button>}
        <button className="button primary" type="submit"><Plus size={16}/> Agregar partida</button>
      </div>
    </fieldset>
  </form>
}

function RuleFields({ concepts }: { concepts: Record<string, string[]> }) {
  const [concept, setConcept] = useState(Object.keys(concepts)[0] ?? '')
  const [unit, setUnit] = useState(concepts[concept]?.[0] ?? '')
  const [count, setCount] = useState(1)
  return <>
    <label>Concepto<select name="concept" value={concept} onChange={e => {setConcept(e.target.value); setUnit(concepts[e.target.value]?.[0] ?? '')}}>
      {Object.keys(concepts).map(name => <option key={name}>{name}</option>)}</select></label>
    <div className="pair"><label>Unidad<select name="unit" value={unit} onChange={e => setUnit(e.target.value)}>
      {concepts[concept]?.map(name => <option key={name}>{name}</option>)}</select></label>
      <label>Alcance<select name="scope">{scopes.map(name => <option key={name}>{name}</option>)}</select></label></div>
    <label>Especificación<input name="specification" placeholder={hints[concept]} maxLength={80}/></label>
    <input type="hidden" name="count" value={count}/>
    {Array.from({length: count}, (_, i) => <div className="pair" key={i}>
      {i < count - 1 ? <label>Hasta<input name={'upper'+i} inputMode="decimal" required/></label> : <div className="tier-note">Último tramo · sin límite</div>}
      <label>Tarifa / unidad<input name={'rate'+i} inputMode="decimal" required/></label>
    </div>)}
    <div className="item-actions"><button type="button" className="button secondary" disabled={count >= 12} onClick={() => setCount(count + 1)}>Agregar tramo</button>
      {count > 1 && <button type="button" className="button secondary" onClick={() => setCount(count - 1)}>Quitar tramo</button>}</div>
  </>
}

function Dashboard({ userEmail }: { userEmail?: string }) {
  const [section, setSection] = useState<Section>('Inicio')
  const [organizations, setOrganizations] = useState<{id:string; name:string; role:'owner'|'member'}[] | null>(userEmail ? null : [])
  const [organizationsError, setOrganizationsError] = useState('')
  const [organizationsRetry, setOrganizationsRetry] = useState(0)
  const organizationsRef = useRef<{id:string; name:string; role:'owner'|'member'}[] | null>(null)
  const [data, setData] = useState<WorkspaceData>(empty)
  const [estimate, setEstimate] = useState<Estimate>()
  const [creation, setCreation] = useState<Creation>()
  const [query, setQuery] = useState('')
  const [guided, setGuided] = useState(false)
  const [projectId, setProjectId] = useState<number>()
  const [busy, setBusy] = useState(false)
  const [ready, setReady] = useState(false)
  const [message, setMessage] = useState('')
  const [modalError, setModalError] = useState('')
  const [editing, setEditing] = useState<{id:number; name:string; quantity:string}>();
  const onOrganizationsLoaded = useCallback((items: {id:string; name:string; role:'owner'|'member'}[]) => {
    const previous = organizationsRef.current
    organizationsRef.current = items
    setOrganizationsError('')
    setOrganizations(items)
    if (items.length === 0) setSection('Cuenta')
    else if (previous?.length === 0) setSection('Inicio')
  }, [])
  const onOrganizationsError = useCallback((reason: string) => {
    setOrganizationsError(reason)
  }, [])
  const load = useCallback(async () => {
    setData(await request('/workspace'))
    setReady(true)
  }, [])
  const currentEstimateId = estimate?.id
  useEffect(() => {
    if (!LOCAL_API_AVAILABLE) return
    let active = true
    const refresh = () => {
      if (currentEstimateId !== undefined) {
        void request<Estimate>('/estimates/' + currentEstimateId).then(updated => {
          if (active) setEstimate(updated)
        }).catch(reason => { if (active) setMessage(errorText(reason)) })
      }
      void request<WorkspaceData>('/workspace').then(updated => {
        if (active) { setData(updated); setReady(true) }
      }).catch(reason => { if (active) setMessage(errorText(reason)) })
    }
    window.addEventListener('focus', refresh)
    return () => { active = false; window.removeEventListener('focus', refresh) }
  }, [currentEstimateId])
  useEffect(() => {
    if (!LOCAL_API_AVAILABLE) return
    let current = true
    void request<WorkspaceData>('/workspace').then(value => {
      if (current) { setData(value); setReady(true) }
    }).catch(reason => { if (current) setMessage(errorText(reason)) })
    return () => { current = false }
  }, [])
  const open = async (id: number) => {
    setSection('Presupuestos')
    setMessage('')
    try { setEstimate(await request('/estimates/' + id)) }
    catch (reason) { setMessage(errorText(reason)) }
  }
  const start = (kind: Creation, project?: number) => {
    setModalError('')
    setProjectId(project)
    const needsSetup = kind === 'presupuestos' && !data.projects.length
    setGuided(needsSetup)
    setCreation(needsSetup ? (data.clients.length ? 'obras' : 'clientes') : kind)
  }
  const navigate = (value: Section) => {
    setEstimate(undefined); setMessage(''); setQuery(''); setSection(value)
  }
  async function create(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!creation) return
    const form = new FormData(event.currentTarget)
    const name = field(form, 'name')
    const options = {
      clientes: ['/clients', {name}],
      obras: ['/projects', {name, client_id: Number(field(form, 'client')) || null}],
      presupuestos: ['/estimates', {name, project_id: Number(field(form, 'project'))}],
      tarifas: ['/rules', {
        concept: field(form, 'concept'), unit: field(form, 'unit'), scope: field(form, 'scope'),
        specification: field(form, 'specification'),
        tiers: Array.from({length: Number(field(form, 'count'))}, (_, index) => ({
          upper: decimal(field(form, 'upper' + index)) || null, rate: decimal(field(form, 'rate' + index)),
        })),
      }],
    } as const
    setBusy(true); setModalError('')
    try {
      const [path, body] = options[creation]
      const result = await request<Named>(path, {method: 'POST', body})
      await load()
      if (guided && creation === 'clientes') {
        setCreation('obras')
        return
      }
      if (guided && creation === 'obras') {
        setProjectId(result.id)
        setCreation('presupuestos')
        return
      }
      setCreation(undefined)
      setGuided(false)
      if (creation === 'presupuestos') await open(result.id)
      else navigate(creation === 'obras' ? 'Obras' : creation === 'clientes' ? 'Clientes' : 'Tarifas')
    } catch (reason) { setModalError(errorText(reason)) }
    finally { setBusy(false) }
  }
  async function mutate(path: string, method: 'POST' | 'DELETE', body?: object) {
    if (!estimate) return false
    setBusy(true)
    setMessage('')
    try {
      await request(path, {method, body})
      setEstimate(await request('/estimates/' + estimate.id))
      await load()
      return true
    } catch (reason) {
      setMessage(errorText(reason))
      return false
    } finally { setBusy(false) }
  }

  const matches = (...values: (string | null)[]) => searchable(values.filter(Boolean).join(' ')).includes(searchable(query.trim()))
  const matchingEstimates = data.estimates.filter(item => matches(item.name, item.project))
  const matchingRules = data.rules.filter(item => matches(item.concept, item.scope, item.unit, item.specification))
  const noResults = <div className="empty"><Search size={25}/><p>No encontramos resultados. Prueba con otro término.</p></div>
  const unavailable = (label: string) => <div className="empty connection-empty"><Cloud size={25}/><p>Conecta el espacio local para cargar {label}.</p><button className="button secondary" onClick={() => void load().catch(reason => setMessage(errorText(reason)))}>Reintentar conexión</button></div>
  const sectionCopy: Record<Section, string> = {
    Inicio: 'Organiza tus obras y prepara sus cotizaciones.',
    Obras: 'Ubica cada proyecto y abre su presupuesto.',
    Presupuestos: 'Consulta tus propuestas y continúa editando sus partidas.',
    Clientes: 'Mantén a la mano las personas para quienes cotizas.',
    Tarifas: 'Administra tus precios sugeridos por concepto y alcance.',
    Cuenta: 'Administra la empresa y los registros de tu espacio en la nube.',
  }
  const sectionCount = section === 'Obras' ? data.projects.length
    : section === 'Presupuestos' ? data.estimates.length
      : section === 'Clientes' ? data.clients.length : data.rules.length
  const sectionUnit = section === 'Obras' ? ['obra', 'obras']
    : section === 'Presupuestos' ? ['presupuesto', 'presupuestos']
      : section === 'Clientes' ? ['cliente', 'clientes'] : ['tarifa', 'tarifas']
  const estimates = (limit?: number) => <div className="list">
    {!ready && unavailable('los presupuestos')}
    {ready && matchingEstimates.slice(0, limit ?? matchingEstimates.length).map(item => <button key={item.id} className="list-row" onClick={() => void open(item.id)}>
      <span className="tile-icon"><FileText size={20}/></span>
      <span><strong>{item.name}</strong><small>{item.project} · {item.count} {item.count === 1 ? 'partida' : 'partidas'}</small></span>
      <ChevronRight size={18} className="end"/>
    </button>)}
    {ready && !data.estimates.length && <div className="empty"><ClipboardList size={25}/><p>Todavía no hay presupuestos.</p>
      <button className="button secondary" disabled={!ready} onClick={() => start('presupuestos')}>Crear presupuesto <ArrowRight size={16}/></button></div>}
    {ready && data.estimates.length > 0 && matchingEstimates.length === 0 && noResults}
  </div>
  const action = {
    Inicio: ['Nuevo presupuesto', 'presupuestos'],
    Obras: ['Nueva obra', 'obras'],
    Presupuestos: ['Nuevo presupuesto', 'presupuestos'],
    Clientes: ['Nuevo cliente', 'clientes'],
    Tarifas: ['Nueva tarifa', 'tarifas'],
    Cuenta: ['', 'clientes'],
  } as const
  const accountEnabled = Boolean(import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY)
  const productionCloud = Boolean(userEmail && !import.meta.env.DEV)
  const visibleSections = sections.filter(({name}) => !productionCloud || !['Presupuestos', 'Tarifas'].includes(name))
  const hasOrganization = Boolean(organizations?.length)

  if (userEmail && organizations === null) return <main className="auth-loading">
    {organizationsError ? <section className="auth-card auth-connection-error" role="alert">
      <img className="auth-mark-image" src="/obracost-mark.svg" alt=""/>
      <span className="auth-kicker">NO SE PUDO VALIDAR EL ACCESO</span>
      <h1>Revisa tu conexión</h1>
      <p>{organizationsError}</p>
      <p>Conservamos tu sesión. Cuando la API responda, podremos comprobar a qué espacios tienes acceso.</p>
      <div className="auth-connection-actions">
        <button className="auth-submit" type="button" onClick={() => { setOrganizationsError(''); setOrganizationsRetry(value => value + 1) }}>Reintentar<ArrowRight size={17}/></button>
        <button className="button secondary" type="button" onClick={() => void supabase?.auth.signOut()}>Cerrar sesión</button>
      </div>
    </section> : <>
      <img src="/obracost-mark.svg" alt=""/><p role="status">Comprobando tu acceso…</p>
      <Workspace key={organizationsRetry} view="overview" onOrganizationsLoaded={onOrganizationsLoaded} onOrganizationsError={onOrganizationsError}/>
    </>}
  </main>

  return <div className="app">
    <aside className="sidebar">
      <button className="brand" onClick={() => navigate('Inicio')} aria-label="Ir al inicio de ObraCost"><img src="/obracost-logo.svg" alt="ObraCost"/></button>
      <nav aria-label="Navegación principal">{(userEmail && !hasOrganization ? [] : visibleSections).map(({name, icon: Icon}) =>
        <button key={name} className={section === name ? 'active' : ''} aria-current={section === name ? 'page' : undefined} onClick={() => navigate(name)}><Icon size={19}/><span>{name}</span></button>
      )}{accountEnabled && <button className={section === 'Cuenta' ? 'active' : ''} aria-current={section === 'Cuenta' ? 'page' : undefined} onClick={() => navigate('Cuenta')}><Users size={19}/> Cuenta</button>}</nav>
      <div className="sidebar-foot"><span className={userEmail || ready ? 'dot connected' : 'dot'}/>{userEmail ? 'Espacio de trabajo conectado' : ready ? 'Espacio local conectado' : 'API local no disponible'}</div>
    </aside>
    <main className="content">
      <div className="topbar"><span>Espacio de trabajo</span><ChevronRight size={14}/><strong>{section}</strong>{userEmail && <span className="topbar-user"><span className="dot connected"/> Sesión: {userEmail}</span>}</div>
      <div className="page">
        {['Inicio', 'Presupuestos', 'Tarifas'].includes(section) && userEmail && !productionCloud && <div className={'pilot-notice' + (!ready ? ' is-warning' : '')}><Cloud size={18}/><span><strong>Empresas, clientes y obras están conectados a la nube.</strong> {ready ? 'Presupuestos, tarifas y PDFs siguen guardándose en este equipo.' : 'El módulo local de presupuestos no está disponible; los datos de empresa siguen funcionando en la nube.'}</span>{!ready && LOCAL_API_AVAILABLE && <button className="text-button" onClick={() => void load().then(() => setMessage('')).catch(reason => setMessage(errorText(reason)))}>Reintentar módulo local</button>}{section !== 'Inicio' && <button className="text-button" onClick={() => navigate('Cuenta')}>Cuenta <ArrowRight size={15}/></button>}</div>}
        {message && !userEmail && <div className="notice" role="alert">{message} {!ready && <button className="button secondary" onClick={() => void load().then(() => setMessage('')).catch(reason => setMessage(errorText(reason)))}>Reintentar</button>}</div>}
        {userEmail && !hasOrganization ? <Workspace view="account" onOrganizationsLoaded={onOrganizationsLoaded} onOrganizationsError={onOrganizationsError}/> : section === 'Cuenta' ? <Workspace view="account" onOrganizationsLoaded={onOrganizationsLoaded} onOrganizationsError={onOrganizationsError}/> : section === 'Clientes' ? <Workspace view="clients" onOrganizationsLoaded={onOrganizationsLoaded} onOrganizationsError={onOrganizationsError}/> : section === 'Obras' ? <Workspace view="projects" onOrganizationsLoaded={onOrganizationsLoaded} onOrganizationsError={onOrganizationsError}/> : estimate ? <>
          <button className="back" onClick={() => navigate('Presupuestos')}><ArrowLeft size={17}/> Presupuestos</button>
          <div className="page-head"><div><p>{estimate.project}{estimate.client ? ' · ' + estimate.client : ''}</p><h1>{estimate.name}</h1></div>
            <button className="button primary" disabled={busy || !estimate.items.length || !estimate.client} onClick={() => void mutate('/estimates/' + estimate.id + '/quotes','POST')}><FileText size={18}/> Emitir PDF</button></div>
          {!estimate.client && <p className="notice">La obra necesita un cliente para emitir una cotización.</p>}
          <div className="estimate-grid">
            <section className="panel"><div className="panel-head"><h2>Partidas</h2><span>{estimate.items.length} registradas</span></div>
              {estimate.items.length ? <div className="table-wrap"><table><thead><tr><th>Concepto</th><th>Cantidad</th><th>Importe</th><th aria-label="Acciones"/></tr></thead><tbody>
                {estimate.items.map(item => <tr key={item.id}><td><strong>{item.name}</strong><small>{item.source}</small></td>
                  <td>{item.quantity} {item.unit}</td><td>{money(item.amount)}</td><td>
                    <button disabled={busy} className="icon-button" aria-label={'Editar cantidad de ' + item.name} onClick={() => setEditing(item)}><Pencil size={16}/></button>
                    <button disabled={busy} className="icon-button" aria-label={'Quitar ' + item.name} onClick={() => void mutate('/estimates/' + estimate.id + '/items/' + item.id, 'DELETE')}><Trash2 size={16}/></button>
                  </td></tr>)}
              </tbody></table></div> : <div className="empty"><p>Agrega una partida para calcular el presupuesto.</p></div>}
              <details className="adjustments"><summary>Ajustes e impuestos</summary>
                <form key={estimate.id + JSON.stringify(estimate.adjustments)} className="fields" onSubmit={event => {
                  event.preventDefault()
                  const form = new FormData(event.currentTarget)
                  void mutate('/estimates/' + estimate.id + '/adjustments', 'POST', {
                    discount: decimal(field(form,'discount')), overhead: decimal(field(form,'overhead')),
                    tax: decimal(field(form,'tax')),
                  })
                }}>
                  <div className="adjustment-fields">
                    <label>Descuento (%)<input name="discount" inputMode="decimal" required defaultValue={estimate.adjustments.discount}/></label>
                    <label>Indirectos (%)<input name="overhead" inputMode="decimal" required defaultValue={estimate.adjustments.overhead}/></label>
                    <label>Impuesto (%)<input name="tax" inputMode="decimal" required defaultValue={estimate.adjustments.tax}/></label>
                  </div>
                  <button className="button secondary" disabled={busy}>Guardar ajustes</button>
                </form>
              </details>
              <details className="adjustments"><summary>Vigencia y condiciones del PDF</summary>
                <form key={estimate.id + JSON.stringify(estimate.terms)} className="fields" onSubmit={event => {
                  event.preventDefault()
                  const form = new FormData(event.currentTarget)
                  void mutate('/estimates/' + estimate.id + '/terms', 'POST', {
                    issuer:field(form,'issuer'), valid_until:field(form,'valid_until') || null,
                    conditions:field(form,'conditions'),
                  })
                }}>
                  <div className="pair"><label>Emisor<input name="issuer" maxLength={120} defaultValue={estimate.terms.issuer}/></label>
                    <label>Vigencia hasta<input name="valid_until" type="date" defaultValue={estimate.terms.valid_until ?? ''}/></label></div>
                  <label>Inclusiones y exclusiones<textarea name="conditions" maxLength={1500} rows={3} defaultValue={estimate.terms.conditions}/></label>
                  <button className="button secondary" disabled={busy}>Guardar condiciones</button>
                </form>
              </details>
              <div className="subtotals"><span>Subtotal <b>{money(estimate.subtotal)}</b></span>
                {Number(estimate.discount) !== 0 && <span>Descuento <b>−{money(estimate.discount)}</b></span>}
                {Number(estimate.overhead) !== 0 && <span>Indirectos <b>{money(estimate.overhead)}</b></span>}
                {Number(estimate.tax) !== 0 && <span>Impuesto <b>{money(estimate.tax)}</b></span>}
              </div>
              <div className="total"><span>Total</span><strong>{money(estimate.total)} <small>MXN</small></strong></div>
            </section>
            <section className="panel"><ItemEditor key={estimate.id} concepts={data.concepts} busy={busy} add={body => mutate('/estimates/' + estimate.id + '/items','POST',body)}/></section>
          </div>
          {estimate.quotes.length > 0 && <section className="panel quotes"><div className="panel-head"><h2>Cotizaciones emitidas</h2></div>{estimate.quotes.map(quote =>
            <a className="list-row" key={quote.id} href={API + root + '/quotes/' + quote.id + '/pdf'}><span className="tile-icon"><FileText size={19}/></span><span><strong>Versión {quote.version}</strong><small>{money(quote.total)}</small></span><ArrowDownToLine size={18} className="end"/></a>
          )}</section>}
        </> : <>
          <div className="page-head"><div><h1>{section === 'Inicio' ? 'Control de obra' : section}</h1>
            <p>{sectionCopy[section]}</p></div>
            {section !== 'Inicio' && <button className="button primary" disabled={!ready} onClick={() => start(action[section][1])}><Plus size={18}/> {action[section][0]}</button>}
          </div>
          {section !== 'Inicio' && <div className="collection-toolbar"><label className="search"><Search size={17}/><input type="search" aria-label={'Buscar ' + section.toLowerCase()} placeholder={'Buscar ' + section.toLowerCase()} value={query} onChange={event => setQuery(event.target.value)}/></label><span className="collection-count">{ready ? `${sectionCount} ${sectionUnit[sectionCount === 1 ? 0 : 1]}` : 'Datos locales sin cargar'}</span></div>}
          {section === 'Inicio' && productionCloud && hasOrganization && <>
            <div className="hero"><div><span className="hero-eyebrow">ESPACIO ACTIVO</span><h2>{organizations?.[0]?.name ? `Bienvenido a ${organizations[0].name}` : 'Prepara tu espacio de trabajo'}</h2><p>Administra tus contactos y obras desde un solo lugar.</p>
              <button className="button primary" onClick={() => navigate('Clientes')}><Users size={18}/>Registrar cliente</button></div><Building2 className="hero-icon" size={146} strokeWidth={.8} aria-hidden="true"/></div>
            <Workspace view="overview" onOrganizationsLoaded={onOrganizationsLoaded} onOrganizationsError={onOrganizationsError}/>
          </>}
          {section === 'Inicio' && !productionCloud && <>
            <div className="hero"><div><h2>Tu espacio de obra está conectado</h2><p>Empresas, clientes y obras se guardan en la nube. Presupuestos y PDFs siguen en el módulo local.</p>
              <button className="button primary" disabled={!ready} onClick={() => start('presupuestos')}><Plus size={18}/>{ready ? 'Nuevo presupuesto' : 'Módulo local no disponible'}</button></div><ClipboardList className="hero-icon" size={146} strokeWidth={.8} aria-hidden="true"/></div>
            <Workspace view="overview"/>
            {ready && <section className="panel"><div className="panel-head"><h2>Presupuestos recientes · equipo local</h2><button className="text-button" onClick={() => navigate('Presupuestos')}>Ver todos <ArrowRight size={15}/></button></div>{estimates(5)}</section>}
          </>}
          {section === 'Presupuestos' && <section className="panel"><div className="panel-head"><h2>Todos los presupuestos</h2><span>{ready ? data.estimates.length : '—'}</span></div>{estimates()}</section>}
          {section === 'Tarifas' && <section className="panel list">{!ready ? unavailable('las tarifas') : <>
            {matchingRules.map(item => <div className="list-row rule-row" key={item.id}><span className="tile-icon"><SlidersHorizontal size={20}/></span>
              <span><strong>{item.concept}</strong><small>{item.scope} · {item.unit}{item.specification ? ' · ' + item.specification : ''}</small></span>
              <span className="rule-rate"><strong>Desde {money(item.tiers[0]?.rate ?? '0')} / {item.unit}</strong><small>{item.tiers.length} {item.tiers.length === 1 ? 'tramo' : 'tramos'}</small></span></div>)}
            {!data.rules.length && <div className="empty"><SlidersHorizontal size={25}/><p>Agrega una tarifa para sugerir costos en tus partidas.</p><button className="button secondary" onClick={() => start('tarifas')}>Crear tarifa <Plus size={16}/></button></div>}
            {!!data.rules.length && !matchingRules.length && noResults}</>}</section>}
        </>}
      </div>
    </main>
    {editing && estimate && <Dialog close={() => setEditing(undefined)} title={'Editar cantidad · ' + editing.name}>
      <form className="fields" onSubmit={event => {
        event.preventDefault()
        void mutate('/estimates/' + estimate.id + '/items/' + editing.id + '/quantity','POST',{
          quantity:decimal(editing.quantity),
        }).then(ok => { if(ok) setEditing(undefined) })
      }}>
        <label>Nueva cantidad<input inputMode="decimal" required value={editing.quantity} onChange={event => setEditing({...editing, quantity:event.target.value})}/></label>
        {message && <p className="notice" role="alert">{message}</p>}
        <div className="dialog-actions"><button className="button secondary" type="button" onClick={() => setEditing(undefined)}>Cancelar</button>
          <button className="button primary" disabled={busy}>Recalcular partida</button></div>
      </form>
    </Dialog>}
    {creation && <Dialog key={creation} close={() => setCreation(undefined)} title={{clientes:'Nuevo cliente',obras:'Nueva obra',presupuestos:'Nuevo presupuesto',tarifas:'Nueva tarifa'}[creation]}>
      <form onSubmit={create} className="fields">
        {guided && <p className="description">{creation === 'clientes' ? 'Paso 1 de 3 · Cliente' : creation === 'obras' ? 'Paso 2 de 3 · Obra' : 'Paso 3 de 3 · Presupuesto'}</p>}
        {creation === 'tarifas' ? <RuleFields concepts={data.concepts}/> : <label>Nombre<input name="name" required maxLength={160} autoFocus/></label>}
        {creation === 'obras' && <label>Cliente<select name="client" required defaultValue={guided ? data.clients[0]?.id : ''}><option value="">Selecciona un cliente</option>{data.clients.map(client => <option key={client.id} value={client.id}>{client.name}</option>)}</select>
          {!data.clients.length && <button type="button" className="text-button" onClick={() => start('clientes')}>Registrar un cliente <ArrowRight size={14}/></button>}</label>}
        {creation === 'presupuestos' && <label>Obra<select name="project" defaultValue={projectId} required>{data.projects.map(project => <option key={project.id} value={project.id}>{project.name}</option>)}</select></label>}
        {modalError && <p className="notice" role="alert">{modalError}</p>}
        <div className="dialog-actions"><button type="button" className="button secondary" onClick={() => setCreation(undefined)}>Cancelar</button>
          <button className="button primary" type="submit" disabled={busy}>{busy ? 'Guardando…' : 'Guardar'}</button></div>
      </form>
    </Dialog>}
  </div>
}

export default function App() {
  const [session, setSession] = useState<Session | null>(null)
  const [ready, setReady] = useState(!supabase)
  const [recovery, setRecovery] = useState(false)

  useEffect(() => {
    if (!supabase) return
    const { data } = supabase.auth.onAuthStateChange((event, current) => {
      setSession(current)
      setReady(true)
      if (event === 'PASSWORD_RECOVERY') setRecovery(true)
      if (event === 'SIGNED_OUT') setRecovery(false)
    })
    return () => data.subscription.unsubscribe()
  }, [])

  if (!supabase) return <Dashboard />
  if (!ready) return <main className="auth-loading"><img src="/obracost-mark.svg" alt=""/><p>Preparando tu espacio…</p></main>
  if (recovery) return <Workspace mode="reset" />
  if (!session) return <Workspace mode="login" />
  return <Dashboard userEmail={session.user.email} />
}
