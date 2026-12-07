import { router, useFocusEffect } from 'expo-router'
import { useCallback, useState } from 'react'
import { Image, Pressable, Text, View } from 'react-native'
import { call, humanError, type Workspace } from '../data'
import { Button, ErrorText, Screen, s } from '../ui'

export default function Home() {
  const [data, setData] = useState<Workspace>()
  const [error, setError] = useState('')
  const load = useCallback(() => {
    let current = true
    void call<Workspace>('/workspace').then(value => {
      if (current) { setData(value); setError('') }
    }).catch(reason => { if (current) setError(humanError(reason)) })
    return () => { current = false }
  }, [])
  useFocusEffect(load)
  function create() {
    const kind = !data?.clients.length ? 'cliente' : !data.projects.length ? 'obra' : 'presupuesto'
    router.push({ pathname:'/nuevo', params:{ flow:kind === 'presupuesto' ? '0' : '1', kind } })
  }

  return <Screen>
    <View style={{flexDirection:'row',alignItems:'center',gap:10}}>
      <Image source={require('../../assets/brand-mark-light.png')} style={{width:38,height:38}} accessibilityLabel="Logo ObraCost"/>
      <Text style={s.title}>Control de obra</Text>
    </View>
    <Button title="Cuenta y espacio en la nube" secondary press={() => router.push('/cuenta')}/>
    <ErrorText message={error}/>
    {error && <Button title="Reintentar conexión" press={() => { load() }} secondary/>}
    <View style={s.hero}>
      <Text style={[s.heading,s.inverse]}>Presupuesta desde obra</Text>
      <Text style={s.light}>Agrega partidas y comparte la cotización en PDF.</Text>
      <Button title="Nuevo presupuesto" press={create} disabled={!data}/>
    </View>
    <View style={s.metrics}>{[
      ['Obras', data?.projects.length], ['Presupuestos',data?.estimates.length], ['Clientes',data?.clients.length],
    ].map(([label,value]) => <View style={s.metric} key={label}><Text style={s.metricLabel}
      numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.8}>{label}</Text><Text style={s.metricNumber}>{value ?? '—'}</Text></View>)}</View>
    <View style={s.pair}>
      <View style={s.grow}><Button title="Nuevo cliente" secondary disabled={!data} press={() => router.push({pathname:'/nuevo',params:{kind:'cliente'}})}/></View>
      <View style={s.grow}><Button title="Nueva obra" secondary disabled={!data?.clients.length} press={() => router.push({pathname:'/nuevo',params:{kind:'obra'}})}/></View>
    </View>
    <Text style={s.heading}>Tus presupuestos</Text>
    {data?.estimates.map(item => <Pressable key={item.id} style={s.row} accessibilityRole="button"
      onPress={() => router.push({pathname:'/presupuesto/[id]',params:{id:String(item.id)}})}>
      <Text style={s.rowTitle}>{item.name}</Text><Text style={s.rowText}>{item.project} · {item.count} partidas</Text>
    </Pressable>)}
    {data?.estimates.length === 0 && <View style={s.panel}><Text style={s.description}>Todavía no hay presupuestos.</Text></View>}
  </Screen>
}
