import { useLocalSearchParams,useRouter } from 'expo-router';
import { Text,View } from 'react-native';
import { indicadores } from '../../src/dados';
import { Botao,estilos } from '../../src/ui';
export default function Indicador(){
 const {id}=useLocalSearchParams<{id:string}>();const router=useRouter();const item=indicadores.find(x=>String(x.id)===id);
 return <View style={estilos.tela}><Text style={estilos.titulo}>{item?.titulo??'Indicador não encontrado'}</Text>{item&&<><Text style={estilos.texto}>{item.periodo} · {item.categoria}</Text><Text style={estilos.texto}>Valor: {item.valor} {item.unidade}</Text><Text style={estilos.texto}>Meta: {item.meta} {item.unidade}</Text></>}<Botao texto="Voltar ao painel" acao={()=>{if(router.canGoBack())router.back();else router.replace('/');}}/></View>
}
