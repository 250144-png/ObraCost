import { useEffect, useState } from 'react'
import { Pressable, Text, View } from 'react-native'
import type { Session } from '@supabase/supabase-js'
import { auth } from '../auth'
import { apiBase } from '../data'
import { Button, ErrorText, Input, Screen, s } from '../ui'

type Org = { id: string; name: string }

export default function Account() {
  const [session, setSession] = useState<Session | null>(null)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [signup, setSignup] = useState(false)
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')
  const [orgs, setOrgs] = useState<Org[]>([])
  const [name, setName] = useState('')

  useEffect(() => {
    if (!auth) return
    void auth.auth.getSession().then(({ data }) => setSession(data.session))
    const { data } = auth.auth.onAuthStateChange((_event, current) => {
      setSession(current)
      if (!current) setOrgs([])
    })
    return () => data.subscription.unsubscribe()
  }, [])

  useEffect(() => {
    if (!session) return
    let active = true
    void fetch(apiBase + '/api/v1/organizations', {
      headers: { Authorization: `Bearer ${session.access_token}` },
    }).then(async r => {
      const body = await r.json()
      if (!r.ok) throw new Error(body.detail ?? 'No fue posible cargar tus empresas.')
      if (active) setOrgs(body)
    }).catch(e => { if (active) setMessage(e.message) })
    return () => { active = false }
  }, [session])

  async function submit() {
    if (!auth) return
    setBusy(true); setMessage('')
    try {
      const result = signup
        ? await auth.auth.signUp({ email: email.trim(), password })
        : await auth.auth.signInWithPassword({ email: email.trim(), password })
      if (result.error) throw result.error
      if (signup && !result.data.session) setMessage('Revisa tu correo para confirmar la cuenta.')
    } catch (e) { setMessage(e instanceof Error ? e.message : 'No fue posible iniciar sesión.') }
    finally { setBusy(false) }
  }

  async function createOrg() {
    if (!session || !name.trim()) return
    setBusy(true); setMessage('')
    try {
      const response = await fetch(apiBase + '/api/v1/organizations', {
        method: 'POST', headers: { Authorization: `Bearer ${session.access_token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name.trim() }),
      })
      const body = await response.json()
      if (!response.ok) throw new Error(body.detail ?? 'No fue posible crear la empresa.')
      setOrgs(current => [...current, body]); setName('')
    } catch (e) { setMessage(e instanceof Error ? e.message : 'No fue posible guardar.') }
    finally { setBusy(false) }
  }

  if (!auth) return <Screen><Text style={s.title}>Cuenta</Text><ErrorText message="Configura Supabase en el archivo .env de móvil para conectar la cuenta."/></Screen>
  return <Screen>
    <Text style={s.title}>Cuenta ObraCost</Text>
    <Text style={s.description}>Tu sesión se guarda de forma segura en este dispositivo. La API valida el acceso a cada empresa.</Text>
    <ErrorText message={message}/>
    {!session ? <View style={s.panel}>
      <Input label="Correo electrónico" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" autoComplete="email" />
      <Input label="Contraseña" value={password} onChangeText={setPassword} secureTextEntry autoComplete={signup ? 'new-password' : 'current-password'} />
      <Button title={busy ? 'Un momento…' : signup ? 'Crear cuenta' : 'Iniciar sesión'} disabled={busy || !email.trim() || !password} press={() => void submit()}/>
      <Pressable onPress={() => { setSignup(!signup); setMessage('') }}><Text style={s.rowText}>{signup ? 'Ya tengo una cuenta' : 'Crear cuenta nueva'}</Text></Pressable>
    </View> : <View style={s.panel}>
      <Text style={s.rowTitle}>{session.user.email}</Text>
      <Button title="Cerrar sesión" secondary press={() => { void auth?.auth.signOut() }}/>
      <Text style={s.heading}>Empresas</Text>
      {!orgs.length && <Text style={s.description}>Todavía no perteneces a una empresa.</Text>}
      {orgs.map(org => <Text key={org.id} style={s.rowTitle}>{org.name}</Text>)}
      <Input label="Nombre de empresa" value={name} onChangeText={setName} maxLength={160}/>
      <Button title="Crear empresa" disabled={busy || !name.trim()} press={() => void createOrg()}/>
    </View>}
  </Screen>
}
