import { Stack } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import { palette } from '../ui'

export default function Layout() {
  return <>
    <StatusBar style="light" />
    <Stack screenOptions={{headerStyle:{backgroundColor:palette.navy},headerTintColor:'#fff',headerShadowVisible:false}}>
      <Stack.Screen name="index" options={{title:'ObraCost'}}/>
      <Stack.Screen name="cuenta" options={{title:'Cuenta'}}/>
      <Stack.Screen name="nuevo" options={{title:'Registro'}}/>
      <Stack.Screen name="presupuesto/[id]" options={{title:'Presupuesto'}}/>
    </Stack>
  </>
}
