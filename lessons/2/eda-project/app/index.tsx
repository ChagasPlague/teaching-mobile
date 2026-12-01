import { useRouter } from 'expo-router';
import { useState,useEffect } from 'react';
import { FlatList,Text,View,Image,ActivityIndicator } from 'react-native';
import { useColecao } from '../src/colecao';
import { classificarTela,filtrar,prepararLista,resumir } from '../src/missoes.mjs';
import { indicadores } from '../src/dados';
import { Botao,Campo,Cartao,estilos } from '../src/ui';
import type { Status } from '../src/missoes.mjs';
const categorias=["Todas","adequado","atencao"];
export default function Lista(){
  const router=useRouter();
  const ctx=useColecao();
  const [status,setStatus]=useState<Status>('sucesso');
  const [vazia,setVazia]=useState(false);
  useEffect(()=>{if(status!=='carregando')return;const timer=setTimeout(()=>setStatus('sucesso'),500);return()=>clearTimeout(timer);},[status]);
  const base=vazia?[]:indicadores;
  const recorte=filtrar(base,ctx.busca,ctx.categoria,ctx.periodo);
  const tela=classificarTela(status,base,recorte);
  const resumo=resumir(recorte,'eda');
  function limpar(){ctx.setBusca('');ctx.setCategoria('Todas');ctx.setPeriodo('Todos');}
  return <View style={estilos.tela}>
    <FlatList data={tela==='conteudo'?prepararLista(recorte):[]} keyExtractor={linha=>linha.key}
      ListHeaderComponent={<View>
        <View style={estilos.linha}><Image source={require('../assets/icon.png')} accessible={false} style={{width:56,height:56,borderRadius:12}}/><Text style={estilos.titulo}>Painel EDA</Text></View>
        <Text style={estilos.texto}>Dados fictícios, apenas para estudo.</Text>
        <View style={estilos.linha}><Botao texto="Ações de apoio" acao={()=>router.push('/acoes')}/></View>
        <Campo rotulo="Buscar por título" valor={ctx.busca} mudar={ctx.setBusca}/>
        <View style={estilos.linha}>{categorias.map(c=><Botao key={c} texto={c} selecionado={ctx.categoria===c} acao={()=>ctx.setCategoria(c)}/>)}</View>
        <View style={estilos.linha}>{['Todos','Semana 1','Semana 2'].map(c=><Botao key={c} texto={c} selecionado={ctx.periodo===c} acao={()=>ctx.setPeriodo(c)}/>)}</View>
        <View style={estilos.linha}><Botao texto="Limpar filtros" acao={limpar}/><Botao texto="Base vazia" acao={()=>{setVazia(true);setStatus('sucesso');}}/><Botao texto="Com dados" acao={()=>{setVazia(false);setStatus('sucesso');}}/><Botao texto="Simular erro" acao={()=>setStatus('erro')}/><Botao texto="Carregar" acao={()=>{setVazia(false);setStatus('carregando');}}/></View>
        {tela==='carregando'&&<><ActivityIndicator/><Text accessibilityLiveRegion="polite" style={estilos.texto}>Carregando dados…</Text></>}
        {tela==='erro'&&<><Text accessibilityRole="alert" style={estilos.erro}>Erro simulado ao carregar.</Text><Botao texto="Tentar novamente" acao={()=>{setVazia(false);setStatus('carregando');}}/></>}
        {tela==='vazia'&&<Text style={estilos.texto}>A coleção está vazia.</Text>}
        {tela==='semResultado'&&<Text style={estilos.texto}>Nenhum registro corresponde aos filtros.</Text>}
        {status==='sucesso'&&<View style={estilos.cartao}><Text style={estilos.nome}>{resumo.total} indicadores · {resumo.segundo} em atenção</Text>{resumo.barras.map(b=><View key={b.nome} style={{marginTop:8}}><Text style={estilos.texto}>{b.texto}</Text><View style={{height:12,backgroundColor:'#CBD5E1',borderRadius:6,overflow:'hidden'}}><View style={{height:12,width:`${b.largura}%`,backgroundColor:'#166534'}}/></View></View>)}</View>}
        </View>}
      renderItem={({item:{item}})=><Cartao rotulo={item.titulo} acao={()=>router.push({pathname:'/indicadores/[id]',params:{id:String(item.id)}})}><Text style={estilos.nome}>{item.titulo}</Text><Text style={estilos.texto}>{item.categoria} · {item.periodo} · {item.valor}{item.unidade}</Text></Cartao>}/>
  </View>;
}
