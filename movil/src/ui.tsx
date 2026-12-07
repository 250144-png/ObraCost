import type { ReactNode } from 'react'
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View, type TextInputProps } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

export const palette = { navy:'#102b3a', blue:'#184458', ink:'#163440', orange:'#ff8a24', muted:'#526b79', bg:'#f1f6f8', border:'#d7e4eb', white:'#ffffff' }
export function Screen({ children }: { children: ReactNode }) {
  return <SafeAreaView style={s.screen} edges={['left','right','bottom']}><ScrollView keyboardShouldPersistTaps="handled" style={s.screen} contentContainerStyle={s.body}>{children}</ScrollView></SafeAreaView>
}
export function Button({ title, press, secondary, disabled }: { title: string; press: () => void; secondary?: boolean; disabled?: boolean }) {
  return <Pressable accessibilityRole="button" accessibilityState={{ disabled }} disabled={disabled}
    onPress={press} style={[s.button, secondary && s.secondary, disabled && s.disabled]}><Text style={s.buttonText}>{title}</Text></Pressable>
}
export function Input({ label, ...props }: TextInputProps & { label: string }) {
  return <View style={s.field}><Text style={s.label}>{label}</Text><TextInput {...props} accessibilityLabel={label}
    placeholderTextColor="#607784" style={s.input}/></View>
}
export function ErrorText({ message }: { message: string }) {
  return message ? <Text style={s.error} accessibilityLiveRegion="polite">{message}</Text> : null
}
export const s = StyleSheet.create({
  screen:{ flex:1,backgroundColor:palette.bg }, body:{ padding:18,gap:15 },
  title:{color:palette.ink,fontSize:28,fontWeight:'800',letterSpacing:-.7},
  heading:{color:palette.ink,fontSize:18,fontWeight:'700'}, description:{color:palette.muted,fontSize:14,lineHeight:20},
  hero:{backgroundColor:palette.blue,borderRadius:15,padding:18,gap:10},
  inverse:{color:'#fff'}, light:{color:'#d6e7ee',fontSize:14,lineHeight:20},
  button:{minHeight:45,paddingHorizontal:13,paddingVertical:11,justifyContent:'center',alignItems:'center',backgroundColor:palette.orange,borderRadius:8,borderWidth:1,borderColor:palette.orange},
  secondary:{backgroundColor:'#fff',borderColor:'#bacfd9'}, buttonText:{fontWeight:'700',color:palette.navy},
  disabled:{opacity:.5}, field:{gap:6}, label:{color:palette.ink,fontWeight:'700',fontSize:13},
  input:{backgroundColor:'#fff',borderWidth:1,borderColor:'#aec6d2',borderRadius:8,paddingHorizontal:11,minHeight:45,color:palette.ink},
  panel:{padding:14,gap:12,backgroundColor:'#fff',borderColor:palette.border,borderWidth:1,borderRadius:12},
  row:{paddingVertical:12,paddingHorizontal:13,gap:4,borderColor:palette.border,borderWidth:1,borderRadius:9,backgroundColor:'#fff'},
  rowTitle:{fontWeight:'700',color:palette.ink,fontSize:15}, rowText:{color:palette.muted,fontSize:13},
  metrics:{flexDirection:'row',gap:8}, metric:{flex:1,backgroundColor:'#fff',borderRadius:9,borderWidth:1,borderColor:palette.border,padding:9,gap:3},
  metricLabel:{color:palette.muted,fontSize:12}, metricNumber:{fontWeight:'800',color:palette.ink,fontSize:20}, pair:{flexDirection:'row',gap:8}, grow:{flex:1},
  error:{backgroundColor:'#fff0e0',color:'#803f1f',padding:10,borderRadius:8}, selected:{borderColor:'#346f8a',backgroundColor:'#e5f0f6'},
  total:{flexDirection:'row',justifyContent:'space-between',backgroundColor:'#e3eef3',padding:12,borderRadius:9},
})
