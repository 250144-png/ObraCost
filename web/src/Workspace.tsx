import { useEffect, useState, type FormEvent } from 'react'
import { ArrowRight, Building2, CheckCircle2, Eye, EyeOff, HardHat, LockKeyhole, Mail, Ruler, ShieldCheck, Users, UserRound, Check } from 'lucide-react'
import type { Session } from '@supabase/supabase-js'
import { CLOUD_API } from './local'
import { supabase } from './auth'
import './auth.css'
const auth = supabase?.auth
const authRedirectUrl = () => import.meta.env.VITE_AUTH_REDIRECT_URL || window.location.origin

type RecordSummary = { id: string; name: string }
type OrganizationSummary = RecordSummary & { role: 'owner' | 'member' }
type Project = RecordSummary & { client_id: string }

function friendlyAuthError(reason: unknown) {
  const code = typeof reason === 'object' && reason !== null && 'code' in reason
    ? String(reason.code) : ''
  if (code === 'invalid_credentials') return 'El correo o la contraseña no coinciden.'
  if (code === 'email_not_confirmed') return 'Confirma tu correo desde el enlace que te enviamos.'
  if (code === 'user_already_exists') return 'Ya existe una cuenta con ese correo. Inicia sesión.'
  if (code === 'weak_password') return 'Usa una contraseña más segura, de al menos 8 caracteres.'
  if (code === 'over_email_send_rate_limit' || code === 'over_request_rate_limit') return 'Espera un momento antes de volver a intentarlo.'
  if (reason instanceof Error && reason.message.toLowerCase().includes('fetch')) return 'No pudimos conectar con el servicio de acceso. Revisa tu conexión.'
  return 'No fue posible completar la solicitud. Revisa los datos e inténtalo de nuevo.'
}

async function send<T>(token: string, path: string, payload?: object): Promise<T> {
  let response: Response
  try {
    response = await fetch(CLOUD_API + '/api/v1' + path, {
      method: payload ? 'POST' : 'GET',
      headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
      body: payload ? JSON.stringify(payload) : undefined,
    })
  } catch {
    throw new Error('No se pudo conectar con la API de ObraCost. Revisa tu conexión e inténtalo de nuevo.')
  }
  if (!response.ok) {
    const body = await response.json().catch(() => ({}))
    throw new Error(typeof body.detail === 'string' ? body.detail : 'No fue posible completar la operación.')
  }
  return response.json() as Promise<T>
}

function NameForm({ label, action, disabled, onSave, children }: {
  label: string; action: string; disabled?: boolean
  onSave: (name: string) => Promise<boolean>; children?: React.ReactNode
}) {
  const [name, setName] = useState('')
  async function submit(event: FormEvent) {
    event.preventDefault()
    if (await onSave(name.trim())) setName('')
  }
  return <form className="cloud-create-form" onSubmit={submit}>
    <label>{label}<input required maxLength={160} value={name} onChange={e => setName(e.target.value)} /></label>
    {children}
    <button type="submit" className="button primary" disabled={disabled || !name.trim()}>{action}<ArrowRight size={16}/></button>
  </form>
}

type WorkspaceView = 'account' | 'overview' | 'clients' | 'projects'

export default function Workspace({
  mode = 'panel', view = 'account', onOrganizationsLoaded, onOrganizationsError,
}: {
  mode?: 'panel' | 'login' | 'reset'; view?: WorkspaceView
  onOrganizationsLoaded?: (items: OrganizationSummary[]) => void
  onOrganizationsError?: (message: string) => void
}) {
  const [session, setSession] = useState<Session | null>(null)
  const [ready, setReady] = useState(!auth)
  const [signup, setSignup] = useState(false)
  const [forgot, setForgot] = useState(false)
  const [busy, setBusy] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [message, setMessage] = useState('')
  const [organizations, setOrganizations] = useState<OrganizationSummary[]>([])
  const [selected, setSelected] = useState('')
  const [data, setData] = useState<{ org: string; clients: RecordSummary[]; projects: Project[] }>()
  const [clientId, setClientId] = useState('')
  const [revision, reload] = useState(0)
  const [resetSent, setResetSent] = useState(false)
  const [passwordSaved, setPasswordSaved] = useState(false)
  const token = session?.access_token
  const org = organizations.some(item => item.id === selected) ? selected : organizations[0]?.id
  const activeOrganization = organizations.find(item => item.id === org)
  const canManageWorkspace = activeOrganization?.role === 'owner'
  const current = data?.org === org ? data : undefined
  const client = current?.clients.find(item => item.id === clientId) ?? current?.clients[0]
  const [filter, setFilter] = useState('')
  const normalizedFilter = filter.trim().toLocaleLowerCase('es-MX')
  const visibleClients = (current?.clients ?? []).filter(item => item.name.toLocaleLowerCase('es-MX').includes(normalizedFilter))
  const visibleProjects = (current?.projects ?? []).filter(item => {
    const clientName = current?.clients.find(person => person.id === item.client_id)?.name ?? ''
    return `${item.name} ${clientName}`.toLocaleLowerCase('es-MX').includes(normalizedFilter)
  })

  useEffect(() => {
    const subscription = auth?.onAuthStateChange((_event, currentSession) => {
      setSession(currentSession)
      setReady(true)
      if (!currentSession) {
        setOrganizations([])
        setData(undefined)
      }
    })
    return () => subscription?.data.subscription.unsubscribe()
  }, [])
  useEffect(() => {
    if (!token) return
    let active = true
    void send<OrganizationSummary[]>(token, '/organizations').then(items => {
      if (active) {
        setOrganizations(items)
        onOrganizationsLoaded?.(items)
      }
    }).catch((error: Error) => {
      if (active) {
        setMessage(error.message)
        onOrganizationsError?.(error.message)
      }
    })
    return () => { active = false }
  }, [token, revision, onOrganizationsLoaded, onOrganizationsError])
  useEffect(() => {
    if (!token || !org) return
    let active = true
    const base = '/organizations/' + org
    void Promise.all([
      send<RecordSummary[]>(token, base + '/clients'),
      send<Project[]>(token, base + '/projects'),
    ]).then(([clients, projects]) => {
      if (active) setData({ org, clients, projects })
    }).catch((error: Error) => { if (active) setMessage(error.message) })
    return () => { active = false }
  }, [org, token, revision])

  async function authenticate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!auth) return
    setBusy(true)
    setMessage('')
    const data = new FormData(event.currentTarget)
    const credentials = { email: String(data.get('email')), password: String(data.get('password')) }
    try {
      const result = await (signup
        ? auth.signUp({ ...credentials, options: { emailRedirectTo: authRedirectUrl() } })
        : auth.signInWithPassword(credentials))
      if (result.error) throw result.error
      if (signup && !result.data.session) setMessage('Te enviamos un correo para confirmar la cuenta. Después podrás iniciar sesión aquí.')
    } catch (reason) {
      setMessage(friendlyAuthError(reason))
    } finally {
      setBusy(false)
    }
  }

  async function recover(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!auth) return
    const email = String(new FormData(event.currentTarget).get('email') ?? '').trim()
    setBusy(true); setMessage('')
    try {
      const { error } = await auth.resetPasswordForEmail(email, { redirectTo: authRedirectUrl() })
      if (error) throw error
      setResetSent(true)
      setMessage('Si el correo está registrado, recibirás las instrucciones para recuperar el acceso.')
    } catch (reason) {
      setMessage(friendlyAuthError(reason))
    } finally { setBusy(false) }
  }

  async function authenticateWithGoogle() {
    if (!auth) return
    setBusy(true)
    setMessage('')
    const { error } = await auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: authRedirectUrl() },
    })
    if (error) {
      setMessage(friendlyAuthError(error))
      setBusy(false)
    }
  }

  async function updatePassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!auth) return
    const values = new FormData(event.currentTarget)
    const password = String(values.get('password') ?? '')
    const confirmation = String(values.get('confirm') ?? '')
    if (password !== confirmation) { setMessage('Las contraseñas no coinciden.'); return }
    setBusy(true); setMessage('')
    try {
      const { error } = await auth.updateUser({ password })
      if (error) throw error
      setPasswordSaved(true)
    } catch (reason) {
      setMessage(friendlyAuthError(reason))
    } finally { setBusy(false) }
  }

  async function save(kind: 'organization' | 'client' | 'project', name: string) {
    if (!token) return false
    setBusy(true)
    setMessage('')
    try {
      if (kind === 'organization') {
        const created = await send<OrganizationSummary>(token, '/organizations', { name })
        setOrganizations(items => {
          const updated = [...items, created]
          onOrganizationsLoaded?.(updated)
          return updated
        })
        setSelected(created.id)
      } else if (org) {
        await send(token, '/organizations/' + org + (kind === 'client' ? '/clients' : '/projects'),
          kind === 'client' ? { name } : { name, client_id: client?.id })
      } else {
        return false
      }
      reload(value => value + 1)
      return true
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'No fue posible guardar.')
      return false
    } finally {
      setBusy(false)
    }
  }

  if (!auth) return mode === 'login' ? <main className="auth-screen"><section className="auth-card auth-unconfigured">
    <img className="auth-mark-image" src="/obracost-mark.svg" alt=""/><h1>Falta conectar la cuenta</h1>
    <p>Configura la URL de Supabase y la clave publicable en <code>web/.env.local</code>, luego reinicia Vite.</p>
  </section></main> : null
  if (mode === 'reset') return <main className="auth-screen auth-reset-screen"><section className="auth-card auth-reset-card">
    <a className="auth-brand auth-reset-brand" href="#inicio" aria-label="ObraCost, inicio"><img src="/obracost-logo.svg" alt="ObraCost"/></a>
    <div className="auth-heading-icon"><LockKeyhole size={21}/></div>
    <span className="auth-kicker">RECUPERAR ACCESO</span>
    <h2>{passwordSaved ? 'Contraseña actualizada' : 'Crea una contraseña nueva'}</h2>
    <p className="auth-lede">{passwordSaved ? 'Ya puedes entrar a ObraCost con tu nueva contraseña.' : 'Usa al menos 8 caracteres y confirma que esté escrita correctamente.'}</p>
    {passwordSaved ? <button className="auth-submit" type="button" onClick={() => { void auth.signOut() }}>Continuar al inicio de sesión<ArrowRight size={18}/></button> : <form className="auth-form" onSubmit={updatePassword}>
      <label htmlFor="new-password">Nueva contraseña</label><div className="auth-input"><LockKeyhole size={18}/><input id="new-password" name="password" type="password" autoComplete="new-password" minLength={8} required/></div>
      <label htmlFor="confirm-password">Confirmar contraseña</label><div className="auth-input"><LockKeyhole size={18}/><input id="confirm-password" name="confirm" type="password" autoComplete="new-password" minLength={8} required/></div>
      <button className="auth-submit" type="submit" disabled={busy}>{busy ? 'Guardando…' : 'Actualizar contraseña'}<ArrowRight size={18}/></button>
    </form>}
    {message && <p className="auth-message" role="alert">{message}</p>}
    <div className="auth-safe"><ShieldCheck size={17}/><span>La contraseña se actualiza de forma segura en Supabase Auth.</span></div>
  </section></main>
  if (mode === 'login') return <main className="auth-screen">
    <aside className="auth-story">
      <a className="auth-brand" href="#inicio" aria-label="ObraCost, inicio"><img src="/obracost-logo-light.svg" alt="ObraCost"/></a>
      <div className="auth-story-copy">
        <span className="eyebrow"><span/> COSTOS CLAROS. OBRAS EN ORDEN.</span>
        <h1>Cada obra,<br/>con sus números<br/><em>en su lugar.</em></h1>
        <p>Entra a tu espacio para organizar clientes, obras y cotizaciones con más claridad.</p>
        <div className="auth-points">
          <span><CheckCircle2 size={18}/> Empresas y obras por espacio</span>
          <span><CheckCircle2 size={18}/> Acceso seguro con tu cuenta</span>
          <span><CheckCircle2 size={18}/> Listo para web y móvil</span>
        </div>
      </div>
      <div className="auth-story-foot"><Ruler size={16}/> Construcción bien calculada, desde el primer trazo.</div>
      <div className="auth-blueprint" aria-hidden="true"><i/><i/><i/></div>
    </aside>
    <section className="auth-main">
      <div className="auth-mobile-brand"><img src="/obracost-logo.svg" alt="ObraCost"/></div>
      <div className="auth-card">
        <div className="auth-heading-icon"><HardHat size={22}/></div>
        <span className="auth-kicker">{resetSent ? 'RECUPERAR ACCESO' : signup ? 'EMPIEZA AQUÍ' : 'BIENVENIDO DE VUELTA'}</span>
        <h2>{resetSent ? 'Revisa tu correo' : signup ? 'Crea tu cuenta' : 'Inicia sesión'}</h2>
        <p className="auth-lede">{resetSent ? 'Te enviaremos un enlace seguro si encontramos una cuenta asociada a ese correo.' : signup ? 'Tu espacio de trabajo empieza con una cuenta.' : 'Accede a tu espacio de trabajo para continuar.'}</p>
        {!resetSent && !forgot && import.meta.env.VITE_GOOGLE_OAUTH_ENABLED === 'true' && <button className="auth-google" type="button" disabled={busy} onClick={() => void authenticateWithGoogle()}>
          <svg aria-hidden="true" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.76 7.18l7.73 6c4.51-4.18 7.07-10.34 7.07-17.65Z"/><path fill="#FBBC05" d="M10.53 28.59A14.4 14.4 0 0 1 9.75 24c0-1.59.27-3.13.75-4.59l-7.98-6.2A23.9 23.9 0 0 0 0 24c0 3.88.93 7.55 2.56 10.78l7.97-6.19Z"/><path fill="#34A853" d="M24 48c6.48 0 11.92-2.13 15.9-5.8l-7.73-6c-2.15 1.45-4.9 2.3-8.17 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48Z"/></svg>
          Continuar con Google
        </button>}
        {!resetSent && !forgot && import.meta.env.VITE_GOOGLE_OAUTH_ENABLED === 'true' && <div className="auth-divider"><span>o con tu correo</span></div>}
        {!resetSent && <form className="auth-form" onSubmit={forgot ? recover : authenticate}>
          <label htmlFor="auth-email">Correo electrónico</label>
          <div className="auth-input"><Mail size={18}/><input id="auth-email" name="email" type="email" placeholder="nombre@empresa.com" autoComplete="email" required/></div>
          {!forgot && <><label htmlFor="auth-password">Contraseña</label><div className="auth-input"><LockKeyhole size={18}/><input id="auth-password" name="password" type={showPassword ? 'text' : 'password'} placeholder={signup ? 'Al menos 8 caracteres' : ''} autoComplete={signup ? 'new-password' : 'current-password'} minLength={8} required/><button className="auth-password-toggle" type="button" aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'} aria-pressed={showPassword} onClick={() => setShowPassword(value => !value)}>{showPassword ? <EyeOff size={18}/> : <Eye size={18}/>}</button></div></>}
          {!signup && !forgot && <button className="auth-link auth-forgot" type="button" onClick={() => { setForgot(true); setMessage('') }}>¿Olvidaste tu contraseña?</button>}
          <button className="auth-submit" type="submit" disabled={busy}>{busy ? 'Un momento…' : forgot ? 'Enviar enlace de recuperación' : signup ? 'Crear mi cuenta' : 'Entrar a ObraCost'}<ArrowRight size={18}/></button>
        </form>}
        {message && <p className="auth-message" role="status">{message}</p>}
        {resetSent ? <button className="auth-link auth-switch" type="button" onClick={() => { setResetSent(false); setForgot(false); setMessage('') }}>Volver al inicio de sesión</button> : <div className="auth-switch-row">
          <span>{forgot ? '¿Ya recuerdas la contraseña?' : signup ? '¿Ya tienes cuenta?' : '¿Primera vez en ObraCost?'}</span>
          <button className="auth-link" type="button" onClick={() => { if (forgot) setForgot(false); else setSignup(!signup); setMessage('') }}>{forgot ? 'Volver' : signup ? 'Inicia sesión' : 'Crear cuenta'}</button>
        </div>}
        <div className="auth-safe"><ShieldCheck size={17}/><span>Tu acceso está protegido. Nunca compartimos tu contraseña.</span></div>
      </div>
      <p className="auth-legal">Inicio de sesión cifrado y protegido por Supabase Auth.</p>
    </section>
  </main>
  const needsOrganization = view === 'account' && ready && !!session && organizations.length === 0
  const title = needsOrganization ? 'Crea tu espacio de trabajo' : view === 'overview' ? 'Control de obra'
    : view === 'clients' ? 'Clientes' : view === 'projects' ? 'Obras' : 'Tu espacio ObraCost'
  const subtitle = needsOrganization ? 'Úsalo por tu cuenta, para un negocio o con tu equipo. Puedes empezar sin contratar un plan.' : view === 'overview' ? 'Empresas, clientes y obras de tu cuenta, guardados en la nube.'
    : view === 'clients' ? 'Personas y empresas a quienes preparas cotizaciones; estos contactos no necesitan cuenta.'
      : view === 'projects' ? 'Obras y responsables del espacio seleccionado.'
        : 'Empresas, clientes y obras vinculados a tu cuenta.'

  return <section className="cloud-workspace" aria-labelledby="workspace-title">
    <header className={'cloud-header' + (needsOrganization ? ' onboarding-header' : '')}><div><span className="auth-kicker">{needsOrganization ? 'CONFIGURACIÓN · 1 DE 2' : view === 'account' ? 'CUENTA CONECTADA' : 'DATOS EN LA NUBE'}</span><h1 id="workspace-title">{title}</h1>
      <p>{subtitle}</p></div>
      {session && <div className="cloud-user"><span className="cloud-avatar">{session.user.email?.slice(0,1).toUpperCase() ?? 'O'}</span><span><strong>{session.user.email}</strong><small>Cuenta verificada por Supabase</small></span>
        <button type="button" className="button secondary" onClick={async () => {
          if (!auth) return
          const { error } = await auth.signOut()
          if (error) setMessage('No fue posible cerrar la sesión.')
        }}>Cerrar sesión</button></div>}
    </header>
      {!needsOrganization && <div className="cloud-note"><ShieldCheck size={18}/><span>Los datos se consultan con tu sesión y el acceso asignado a cada espacio.</span></div>}
    {message && <p className="auth-message" role="status">{message}</p>}
    {!ready ? <div className="cloud-loading" role="status">Conectando con Supabase y ObraCost…</div> : !session ? <div className="cloud-empty"><p>Inicia sesión para administrar tu espacio.</p></div> : <>
        {organizations.length > 1 && view !== 'account' && <label className="cloud-select-label cloud-org-picker">Empresa activa<select value={org} onChange={event => { setSelected(event.target.value); setClientId(''); setFilter(''); setMessage('') }}>
        {organizations.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}
      </select></label>}
      {view === 'overview' && <>
        <div className="cloud-stats" aria-label="Resumen de la empresa">
          <article><span>{organizations.length === 1 ? 'Espacio activo' : 'Espacios'}</span><strong>{organizations.length === 1 ? organizations[0].name : organizations.length}</strong></article>
          <article><span>Clientes</span><strong>{current?.clients.length ?? 0}</strong></article>
          <article><span>Obras abiertas</span><strong>{current?.projects.length ?? 0}</strong></article>
        </div>
        {org ? <div className="cloud-grid">
          <section className="cloud-card"><div className="cloud-card-title"><span className="cloud-card-icon"><Users size={20}/></span><div><h2>Clientes recientes</h2><p>{current?.clients.length ?? 0} en este espacio</p></div></div>
            {current?.clients.length ? <ul className="cloud-projects">{current.clients.slice(0, 5).map(item => <li key={item.id}><span><Users size={16}/>{item.name}</span><small>{current.projects.filter(project => project.client_id === item.id).length} obras</small></li>)}</ul> : <div className="cloud-empty cloud-onboarding-empty"><span className="cloud-empty-icon"><UserRound size={21}/></span><p>Agrega tu primer cliente para mantener sus datos junto a sus obras y cotizaciones.</p></div>}
          </section>
          <section className="cloud-card"><div className="cloud-card-title"><span className="cloud-card-icon"><Building2 size={20}/></span><div><h2>Obras recientes</h2><p>{current?.projects.length ?? 0} en esta empresa</p></div></div>
            {current?.projects.length ? <ul className="cloud-projects">{current.projects.slice(0, 5).map(item => <li key={item.id}><span><Building2 size={16}/>{item.name}</span><small>{current.clients.find(person => person.id === item.client_id)?.name ?? 'Obra'}</small></li>)}</ul> : <div className="cloud-empty cloud-onboarding-empty"><span className="cloud-empty-icon"><Building2 size={21}/></span><p>Cuando registres una obra podrás asociarla a uno de tus clientes.</p></div>}
          </section>
        </div> : <div className="cloud-empty"><p>Completa la configuración de tu empresa para activar tu espacio.</p></div>}
      </>}
      {view === 'clients' && <>
        {!org ? <div className="cloud-empty"><p>Primero crea o selecciona una empresa desde Cuenta.</p></div> : <div className="cloud-card cloud-list-card">
          <div className="cloud-card-title"><span className="cloud-card-icon"><Users size={20}/></span><div><h2>Contactos para cotizar</h2><p>{current?.clients.length ?? 0} clientes registrados</p></div></div>
          <p className="cloud-helper">Registra a las personas o empresas a quienes prepararás presupuestos. Estos contactos no reciben acceso al sistema.</p>
          {canManageWorkspace ? <NameForm key={org + ':client'} label="Nombre del nuevo cliente" action="Agregar cliente" disabled={busy} onSave={name => save('client', name)} /> : <p className="cloud-helper">Tu acceso es de miembro. El propietario administra clientes y obras.</p>}
          <label className="cloud-search">Buscar cliente<input type="search" value={filter} onChange={event => setFilter(event.target.value)} placeholder="Nombre del cliente"/></label>
          {current ? visibleClients.length ? <ul className="cloud-projects">{visibleClients.map(item => <li key={item.id}><span><Users size={16}/>{item.name}</span><small>{current.projects.filter(project => project.client_id === item.id).length} obras</small></li>)}</ul>
            : <div className="cloud-empty"><p>{current.clients.length ? 'No encontramos clientes con esa búsqueda.' : 'Todavía no hay clientes. Agrega el primero arriba.'}</p></div>
            : <div className="cloud-loading" role="status">Cargando clientes…</div>}
        </div>}
      </>}
      {view === 'projects' && <>
        {!org ? <div className="cloud-empty"><p>Primero crea o selecciona un espacio desde Cuenta.</p></div> : <div className="cloud-card cloud-list-card">
          <div className="cloud-card-title"><span className="cloud-card-icon"><Building2 size={20}/></span><div><h2>Obras del espacio</h2><p>{current?.projects.length ?? 0} registradas en la nube</p></div></div>
          {canManageWorkspace && current?.clients.length ? <NameForm key={org + ':project'} label="Nombre de la nueva obra" action="Crear obra" disabled={busy} onSave={name => save('project', name)}>
            <label>Cliente<select value={client?.id} onChange={event => setClientId(event.target.value)}>{current.clients.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label>
          </NameForm> : canManageWorkspace ? <div className="cloud-empty"><p>Agrega un cliente antes de crear una obra.</p></div> : <p className="cloud-helper">Tu acceso es de miembro. El propietario administra clientes y obras.</p>}
          <label className="cloud-search">Buscar obra o cliente<input type="search" value={filter} onChange={event => setFilter(event.target.value)} placeholder="Nombre de la obra o cliente"/></label>
          {current ? visibleProjects.length ? <ul className="cloud-projects">{visibleProjects.map(item => <li key={item.id}><span><Building2 size={16}/>{item.name}</span><small>{current.clients.find(person => person.id === item.client_id)?.name ?? 'Obra'}</small></li>)}</ul>
            : <div className="cloud-empty"><p>{current.projects.length ? 'No encontramos obras con esa búsqueda.' : 'Las obras que registres aparecerán aquí.'}</p></div>
            : <div className="cloud-loading" role="status">Cargando obras…</div>}
        </div>}
      </>}
      {view === 'account' && <>
      {needsOrganization && <div className="onboarding-progress" aria-label="Paso 1 de 2"><span className="complete"><Check size={14}/>Cuenta creada</span><i/><span className="current">Espacio de trabajo</span><i/><span>Primeros datos</span></div>}
      <div className={needsOrganization ? 'cloud-grid onboarding-grid' : 'cloud-grid'}>
        <section className="cloud-card">
          <div className="cloud-card-title"><span className="cloud-card-icon"><Building2 size={20}/></span><div><h2>{needsOrganization ? 'Un espacio para tus proyectos' : 'Empresa y espacio'}</h2><p>{needsOrganization ? 'Personal, negocio o equipo; puedes empezar como único usuario.' : organizations.length ? `${organizations.length} espacio${organizations.length === 1 ? '' : 's'}` : 'Espacio de trabajo'}</p></div></div>
          {needsOrganization && <div className="plan-preview"><strong>Primero configura tu espacio</strong><p>Crear la cuenta y registrar el espacio no requiere pago. Todavía no hay cobros ni invitaciones a trabajadores en la app; esa capacidad llegará con sus permisos y facturación.</p></div>}
          {organizations.length > 0 && <label className="cloud-select-label">Espacio activo<select value={org} onChange={event => { setSelected(event.target.value); setClientId(''); setMessage('') }}>
            {organizations.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}
          </select></label>}
          <NameForm label={needsOrganization ? 'Nombre del espacio (tu nombre o el de tu negocio)' : 'Nombre de la empresa o espacio'} action={needsOrganization ? 'Crear espacio y continuar' : 'Crear empresa'} disabled={busy} onSave={name => save('organization', name)} />
        </section>
        {!needsOrganization && <section className="cloud-card">
          <div className="cloud-card-title"><span className="cloud-card-icon"><Ruler size={20}/></span><div><h2>Clientes y obras</h2><p>{org ? 'Registros del espacio seleccionado' : 'Primero crea una empresa'}</p></div></div>
          {org ? <>
            {canManageWorkspace ? <NameForm key={org + ':client'} label="Nuevo cliente" action="Agregar cliente" disabled={busy} onSave={name => save('client', name)} /> : <p className="cloud-helper">Tu acceso es de miembro. El propietario administra clientes y obras.</p>}
            {canManageWorkspace && current?.clients.length ? <NameForm key={org + ':project'} label="Nueva obra" action="Crear obra" disabled={busy} onSave={name => save('project', name)}>
              <label>Cliente<select value={client?.id} onChange={event => setClientId(event.target.value)}>
                {current.clients.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}
              </select></label>
            </NameForm> : canManageWorkspace ? <div className="cloud-empty"><p>Agrega un cliente para comenzar una obra.</p></div> : null}
            {!!current?.projects.length && <ul className="cloud-projects" aria-label="Obras de la empresa">{current.projects.map(project => <li key={project.id}><span><Building2 size={16}/>{project.name}</span><small>{current.clients.find(item => item.id === project.client_id)?.name ?? 'Obra'}</small></li>)}</ul>}
          </> : <div className="cloud-empty"><p>Los clientes y las obras se guardan dentro de una empresa.</p></div>}
        </section>}
      </div>
      </>}
    </>}
  </section>
}
