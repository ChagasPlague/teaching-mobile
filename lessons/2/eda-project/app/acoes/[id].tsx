import { useLocalSearchParams, useRouter } from 'expo-router';
import { ScrollView, Text } from 'react-native';
import { useColecao } from '../../src/colecao';
import { Botao, estilos } from '../../src/ui';
export default function Detalhe(){
  const {id}=useLocalSearchParams<{id:string}>();
  const router=useRouter();
  const {registros}=useColecao();
  const item=registros.find(r=>String(r.id)===id);
  function voltar(){if(router.canGoBack())router.back();else router.replace('/acoes');}
  return <ScrollView contentContainerStyle={[estilos.tela,{flex:undefined,flexGrow:1}]}>
    <Text style={estilos.titulo}>{item?.titulo??'Registro não encontrado'}</Text>
    {item&&<><Text style={estilos.texto}>{item.categoria}{item.comunidade?' · '+item.comunidade:''}</Text><Text style={estilos.texto}>{item.resumo}</Text>{item.ano!==undefined&&<Text style={estilos.texto}>Ano: {item.ano}</Text>}</>}
    <Botao texto="Voltar à lista" acao={voltar}/>
  </ScrollView>;
}
