import { StatusBar } from 'expo-status-bar'
import { useState } from 'react'
import { Button, Platform, ScrollView, StyleSheet, Text, TextInput } from 'react-native'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context'

const api = process.env.EXPO_PUBLIC_API_URL ?? (Platform.OS === 'android'
  ? 'http://10.0.2.2:8000' : 'http://localhost:8000')

function EstimatePreview() {
  const [quantity, setQuantity] = useState('')
  const [price, setPrice] = useState('')
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)

  async function calculate() {
    setBusy(true)
    setMessage('')
    try {
      const response = await fetch(api + '/api/v1/estimates/preview', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lines: [{
          quantity: quantity.trim().replace(',', '.'),
          unit_price: price.trim().replace(',', '.'),
        }] }),
      })
      if (!response.ok) {
        setMessage(response.status === 422 ? 'Revisa la cantidad y el precio unitario.' : 'No pudimos calcular el importe.')
        return
      }
      const result: { subtotal: string } = await response.json()
      const amount = new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' })
        .format(Number(result.subtotal))
      setMessage('Importe: ' + amount + ' MXN')
    } catch {
      setMessage('No pudimos conectarnos con ObraCost.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar style="light" />
      <Text style={styles.brand}>ObraCost</Text>
      <ScrollView style={styles.body} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text accessibilityRole="header" style={styles.title}>Calcular partida</Text>
        <Text style={styles.label}>Cantidad</Text>
        <TextInput accessibilityLabel="Cantidad" keyboardType="decimal-pad" style={styles.input}
          editable={!busy} value={quantity} onChangeText={value => { setQuantity(value); setMessage('') }} />
        <Text style={styles.label}>Precio unitario en MXN</Text>
        <TextInput accessibilityLabel="Precio unitario en MXN" keyboardType="decimal-pad" style={styles.input}
          editable={!busy} value={price} onChangeText={value => { setPrice(value); setMessage('') }} />
        <Button title={busy ? 'Calculando…' : 'Calcular importe'} color="#102b3a"
          disabled={busy || !quantity.trim() || !price.trim()} onPress={() => { void calculate() }} />
        {message !== '' && <Text accessibilityLiveRegion="polite" style={styles.result}>{message}</Text>}
      </ScrollView>
    </SafeAreaView>
  )
}

export default function App() {
  return <SafeAreaProvider><EstimatePreview /></SafeAreaProvider>
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#102b3a' },
  brand: { padding: 20, color: '#fff', fontSize: 22, fontWeight: '700' },
  body: { flex: 1, backgroundColor: '#f3f7fa' },
  content: { padding: 20 },
  title: { color: '#102b3a', fontSize: 25, fontWeight: '700', marginBottom: 20 },
  label: { color: '#102b3a', marginBottom: 6 },
  input: { backgroundColor: '#fff', borderColor: '#95acb8', borderWidth: 1, borderRadius: 8, padding: 12, marginBottom: 16, color: '#102b3a' },
  result: { marginTop: 16, padding: 12, borderRadius: 8, color: '#102b3a', backgroundColor: '#e6f0f5' },
})
