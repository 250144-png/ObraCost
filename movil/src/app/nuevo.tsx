import { router, useLocalSearchParams } from 'expo-router'
import { useEffect, useState } from 'react'
import { Pressable, Text, View } from 'react-native'
import { call, humanError, type Named, type Workspace } from '../data'
import { Button, ErrorText, Input, Screen, s } from '../ui'

export default function NewEntry() {
  const {kind, flow} = useLocalSearchParams<{kind: string; flow?: string}>()
  return <Form key={kind} kind={kind} flow={flow === '1'}/>
}

function Form({kind, flow}: {kind: string; flow: boolean}) {
  const [data, setData] = useState<Workspace>()
  const [name, setName] = useState('')
  const [selection, setSelection] = useState<number>()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  useEffect(() => {
    let active = true
    void call<Workspace>('/workspace').then(value => { if (active) setData(value) })
      .catch(reason => { if (active) setError(humanError(reason)) })
    return () => { active = false }
  }, [])
  const options = kind === 'obra' ? data?.clients : kind === 'presupuesto' ? data?.projects : undefined
  const selected = selection ?? options?.[0]?.id

  async function save() {
    setError(''); setBusy(true)
    try {
      if (kind === 'obra') {
        await call('/projects', {name, client_id: selected})
        if (flow) {
          router.replace({pathname:'/nuevo',params:{kind:'presupuesto',flow:'1'}})
          return
        }
      }
      else if (kind === 'presupuesto') {
        const result = await call<Named>('/estimates', {name, project_id: selected})
        router.replace({pathname:'/presupuesto/[id]',params:{id:String(result.id)}})
        return
      } else {
        await call('/clients', {name})
        if (flow) {
          router.replace({pathname:'/nuevo',params:{kind:'obra',flow:'1'}})
          return
        }
      }
      router.back()
    } catch (reason) { setError(humanError(reason)) }
    finally { setBusy(false) }
  }
  const title = kind === 'obra' ? 'Nueva obra' : kind === 'presupuesto' ? 'Nuevo presupuesto' : 'Nuevo cliente'
  return <Screen>
    <Text style={s.title}>{title}</Text>
    {flow && <Text style={s.description}>{kind === 'cliente' ? 'Paso 1 de 3 · Cliente' : kind === 'obra' ? 'Paso 2 de 3 · Obra' : 'Paso 3 de 3 · Presupuesto'}</Text>}
    <ErrorText message={error}/>
    <View style={s.panel}>
      <Input label="Nombre" value={name} onChangeText={setName} maxLength={160}/>
      {options && <><Text style={s.label}>{kind === 'obra' ? 'Cliente' : 'Obra'}</Text>
        {options.map(item => <Pressable style={[s.row, selected === item.id && s.selected]} key={item.id}
          accessibilityRole="button" accessibilityState={{selected:selected === item.id}} onPress={() => setSelection(item.id)}>
          <Text style={s.rowTitle}>{item.name}</Text></Pressable>)}</>}
      <Button title={busy ? 'Guardando…' : 'Guardar'} press={() => void save()}
        disabled={busy || !data || !name.trim() || ((kind === 'obra' || kind === 'presupuesto') && !selected)}/>
    </View>
  </Screen>
}
