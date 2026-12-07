import { File, Paths } from 'expo-file-system'
import { useFocusEffect, useLocalSearchParams } from 'expo-router'
import { isAvailableAsync, shareAsync } from 'expo-sharing'
import { useCallback, useState } from 'react'
import { Pressable, Text, View } from 'react-native'
import { api, call, decimal, humanError, money, type Estimate, type Rule, type Suggestion, type Workspace } from '../../data'
import { Button, ErrorText, Input, Screen, s } from '../../ui'

export default function EstimateScreen() {
  const { id } = useLocalSearchParams<{id: string}>()
  const path = '/estimates/' + id
  const [detail, setDetail] = useState<Estimate>()
  const [rules, setRules] = useState<Rule[]>([])
  const [selected, setSelected] = useState<Rule>()
  const [showRules, setShowRules] = useState(false)
  const [suggestion, setSuggestion] = useState<Suggestion>()
  const [name, setName] = useState('')
  const [quantity, setQuantity] = useState('')
  const [price, setPrice] = useState('')
  const [unit, setUnit] = useState('m²')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [editing, setEditing] = useState<{id:number; quantity:string}>()
  const load = useCallback(async () => {
    const [estimate, workspace] = await Promise.all([call<Estimate>(path), call<Workspace>('/workspace')])
    setDetail(estimate); setRules(workspace.rules)
  }, [path])
  useFocusEffect(useCallback(() => { void load().catch(reason => setError(humanError(reason))) }, [load]))

  async function action(work: () => Promise<void>) {
    setBusy(true); setError('')
    try { await work() }
    catch (reason) { setError(humanError(reason)) }
    finally { setBusy(false) }
  }
  function suggest() {
    if (!selected) return Promise.resolve()
    return action(async () => setSuggestion(await call('/suggestions', { ...selected, quantity:decimal(quantity) })))
  }
  function save() {
    return action(async () => {
      await call(path + '/items', {
        name: selected?.concept ?? name, quantity:decimal(quantity), unit:selected?.unit ?? unit,
        ...(selected ? { suggestion:selected } : {unit_price:decimal(price)}),
      })
      setName(''); setQuantity(''); setPrice(''); setSuggestion(undefined); setSelected(undefined)
      await load()
    })
  }
  function share(quote: number) {
    return action(async () => {
      if (!await isAvailableAsync()) throw new Error('Compartir no está disponible.')
      const file = new File(Paths.cache, 'ObraCost-' + quote + '.pdf')
      await File.downloadFileAsync(api + '/quotes/' + quote + '/pdf', file, { idempotent:true })
      await shareAsync(file.uri, { mimeType:'application/pdf', dialogTitle:'Compartir cotización' })
    })
  }

  return <Screen>
    <Text style={s.title}>{detail?.name ?? 'Presupuesto'}</Text>
    {!!detail && <Text style={s.description}>{detail.project}{detail.client ? ' · ' + detail.client : ''}</Text>}
    <ErrorText message={error}/>
    {detail && <>
      <View style={s.total}><Text style={s.rowTitle}>Total</Text><Text style={s.rowTitle}>{money(detail.total)} MXN</Text></View>
      <Button title="Emitir cotización PDF" disabled={busy || !detail.items.length || !detail.client}
        press={() => void action(async () => { await call(path + '/quotes', {}); await load() })}/>
      {detail.quotes.slice(0, 1).map(quote => <Button key={quote.id} secondary disabled={busy}
        title={'Compartir PDF v' + quote.version + ' · ' + money(quote.total)} press={() => void share(quote.id)}/>)}
      {detail.items.map(item => editing?.id === item.id ? <View style={s.panel} key={item.id}>
        <Text style={s.rowTitle}>{item.name}</Text><Input label="Nueva cantidad" keyboardType="decimal-pad" value={editing.quantity}
          onChangeText={value => setEditing({id:item.id, quantity:value})}/>
        <Button title="Recalcular partida" disabled={busy || !editing.quantity.trim()} press={() => void action(async () => {
          const updated = await call<Estimate>(path + '/items/' + item.id + '/quantity', {quantity:decimal(editing.quantity)})
          setDetail(updated); setEditing(undefined)
        })}/>
        <Button title="Cancelar edición" secondary press={() => setEditing(undefined)}/>
      </View> : <Pressable style={s.row} key={item.id} accessibilityRole="button"
        accessibilityLabel={'Editar cantidad de ' + item.name} onPress={() => setEditing(item)}>
        <Text style={s.rowTitle}>{item.name}</Text>
        <Text style={s.rowText}>{item.quantity} {item.unit} · {money(item.amount)} · {item.source}</Text>
      </Pressable>)}
      <View style={s.panel}>
        <Text style={s.heading}>Nueva partida</Text>
        {rules.length > 0 && <>
          <Button title={showRules ? 'Ocultar tarifas' : (selected ? 'Cambiar tarifa' : 'Elegir una tarifa')} secondary disabled={busy}
            press={() => setShowRules(!showRules)}/>
          {showRules && rules.map(rule => <Pressable key={rule.id} disabled={busy} accessibilityRole="button" accessibilityState={{selected: selected?.id === rule.id}}
            style={[s.row, selected?.id === rule.id && s.selected]} onPress={() => { setSelected(rule); setSuggestion(undefined); setShowRules(false) }}>
            <Text style={s.rowTitle}>{rule.concept}</Text><Text style={s.rowText}>{rule.scope} · {rule.unit}{rule.specification ? ' · ' + rule.specification : ''}</Text></Pressable>)}
          {selected && <>
            <Text style={s.rowTitle}>{selected.concept} · {selected.unit}</Text>
            <Button title="Usar precio manual" secondary disabled={busy} press={() => { setSelected(undefined); setSuggestion(undefined) }}/>
          </>}
        </>}
        {!selected && <Input label="Concepto" value={name} onChangeText={setName} editable={!busy}/>}
        <Input label="Cantidad" keyboardType="decimal-pad" value={quantity} editable={!busy}
          onChangeText={value => { setQuantity(value); setSuggestion(undefined) }}/>
        {!selected && <>
          <Text style={s.label}>Unidad</Text>
          <View style={s.pair}>{['m²','m³','m','pieza','jornal'].map(value => <Pressable key={value} disabled={busy}
            style={[s.row,unit === value && s.selected]} accessibilityRole="button" accessibilityState={{selected: unit === value}} onPress={() => setUnit(value)}>
            <Text style={s.rowText}>{value}</Text></Pressable>)}</View>
          <Input label="Precio unitario en MXN" keyboardType="decimal-pad" value={price} onChangeText={setPrice} editable={!busy}/>
        </>}
        {selected && <Button title="Sugerir costo" press={() => void suggest()} secondary disabled={busy || !quantity}/>}
        {suggestion && <View style={s.total}><Text style={s.rowTitle}>Importe sugerido</Text><Text style={s.rowTitle}>{money(suggestion.amount)}</Text></View>}
        {suggestion?.components.map((part, index) => <Text key={index} style={s.rowText}>{part.quantity} × {money(part.rate)} = {money(part.amount)}</Text>)}
        <Button title="Agregar partida" press={() => void save()} disabled={busy || !quantity.trim() || (selected ? !suggestion : !name.trim() || !price.trim())}/>
      </View>
      {detail.quotes.length > 1 && <Text style={s.heading}>Versiones anteriores</Text>}
      {detail.quotes.slice(1).map(quote => <Button key={quote.id} secondary disabled={busy}
        title={'Compartir PDF v' + quote.version + ' · ' + money(quote.total)} press={() => void share(quote.id)}/>)}
    </>}
  </Screen>
}
