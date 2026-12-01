import { Pressable, StyleSheet, Text, View, TextInput } from 'react-native';
import type { ReactNode } from 'react';
export const estilos = StyleSheet.create({
  tela: { flex:1, padding:16, backgroundColor:'#F8FAFC' },
  titulo:{fontSize:27,fontWeight:'800',color:'#166534',marginBottom:8},
  texto:{fontSize:16,color:'#334155',lineHeight:23},
  cartao:{backgroundColor:'#FFFFFF',borderColor:'#CBD5E1',borderWidth:1,borderRadius:12,padding:16,marginVertical:5,minHeight:48},
  nome:{fontSize:18,fontWeight:'700',color:'#0F172A'},
  linha:{flexDirection:'row',flexWrap:'wrap',gap:8,marginVertical:8},
  botao:{backgroundColor:'#166534',borderRadius:8,minHeight:48,padding:12,justifyContent:'center',alignItems:'center'},
  textoBotao:{color:'#FFFFFF',fontWeight:'700'},
  entrada:{borderColor:'#64748B',borderWidth:1,borderRadius:8,padding:12,minHeight:48,color:'#0F172A',backgroundColor:'#FFFFFF',marginVertical:6},
  erro:{color:'#991B1B',fontWeight:'600',marginBottom:8},
});
export function Botao({texto,acao,selecionado,desabilitado=false}:{texto:string;acao:()=>void;selecionado?:boolean;desabilitado?:boolean}) {
  return <Pressable accessibilityRole="button" accessibilityState={{selected:selecionado,disabled:desabilitado}} disabled={desabilitado} onPress={acao}
    style={({pressed})=>[estilos.botao,{opacity:pressed||desabilitado?0.6:1},selecionado===false&&{backgroundColor:'#475569'}]}>
    <Text style={estilos.textoBotao}>{texto}</Text>
  </Pressable>;
}
export function Campo({rotulo,valor,mudar,multiline=false,erro}:{rotulo:string;valor:string;mudar:(v:string)=>void;multiline?:boolean;erro?:string}) {
  return <View><Text style={estilos.texto}>{rotulo}</Text><TextInput accessibilityLabel={rotulo} value={valor} onChangeText={mudar}
    multiline={multiline} style={[estilos.entrada,multiline&&{minHeight:100,textAlignVertical:'top'}]} />{erro?<Text accessibilityRole="alert" style={estilos.erro}>{erro}</Text>:null}</View>;
}
export function Cartao({children,acao,rotulo}:{children:ReactNode;acao:()=>void;rotulo:string}) {
  return <Pressable accessibilityRole="button" accessibilityLabel={rotulo} onPress={acao} style={({pressed})=>[estilos.cartao,pressed&&{opacity:0.7}]}>{children}</Pressable>;
}
