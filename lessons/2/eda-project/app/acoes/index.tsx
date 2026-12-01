import { useRouter } from 'expo-router';
import { FlatList,Text,View } from 'react-native';
import { useColecao } from '../../src/colecao';
import { Botao,Cartao,estilos } from '../../src/ui';
export default function Acoes(){
 const router=useRouter();const {registros}=useColecao();
 return <View style={estilos.tela}><FlatList data={registros} keyExtractor={item=>String(item.id)}
 ListHeaderComponent={<View><Text style={estilos.titulo}>Ações de apoio</Text><Text style={estilos.texto}>Coleção independente dos indicadores.</Text><View style={estilos.linha}><Botao texto="Nova ação" acao={()=>router.push('/acoes/nova')}/><Botao texto="Painel" acao={()=>router.replace('/')}/></View></View>}
 ListEmptyComponent={<Text style={estilos.texto}>Nenhuma ação cadastrada.</Text>}
 renderItem={({item})=><Cartao rotulo={item.titulo} acao={()=>router.push({pathname:'/acoes/[id]',params:{id:String(item.id)}})}><Text style={estilos.nome}>{item.titulo}</Text><Text style={estilos.texto}>{item.categoria}</Text></Cartao>}/></View>
}
