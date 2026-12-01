import { useRouter } from 'expo-router';
import { useRef,useState } from 'react';
import { ScrollView,Text,View } from 'react-native';
import { useColecao } from '../../src/colecao';
import { validarRegistro } from '../../src/missoes.mjs';
import { Botao,Campo,estilos } from '../../src/ui';
const categorias=["Acompanhamento","Orientação","Apoio"];
export default function Novo(){
  const router=useRouter();
  const {cadastrar}=useColecao();
  const [titulo,setTitulo]=useState('');
  const [resumo,setResumo]=useState('');
  const [categoria,setCategoria]=useState(categorias[0]);
  const [erros,setErros]=useState({titulo:'',resumo:''});
  const [enviando,setEnviando]=useState(false);
  const trava=useRef(false);
  function salvar(){
    if(trava.current)return;
    const resultado=validarRegistro(titulo,resumo);
    setErros(resultado.erros);
    if(!resultado.valido)return;
    trava.current=true;setEnviando(true);
    const id=cadastrar(resultado.dados,categoria);
    router.replace({pathname:'/acoes/[id]',params:{id}});
  }
  return <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={[estilos.tela,{flex:undefined,flexGrow:1}]}>
    <Text style={estilos.titulo}>Nova ação de apoio</Text>
    <Campo rotulo="Título (mínimo 3 caracteres)" valor={titulo} mudar={v=>{setTitulo(v);setErros(e=>({...e,titulo:''}));}} erro={erros.titulo}/>
    <Campo rotulo="Descrição (mínimo 10 caracteres)" valor={resumo} mudar={v=>{setResumo(v);setErros(e=>({...e,resumo:''}));}} erro={erros.resumo} multiline/>
    <Text style={estilos.texto}>Categoria</Text>
    <View style={estilos.linha}>{categorias.map(c=><Botao key={c} texto={c} selecionado={c===categoria} acao={()=>setCategoria(c)}/>)}</View>
    <Botao texto={enviando?'Registrando…':'Registrar'} acao={salvar} desabilitado={enviando}/>
    <View style={estilos.linha}><Botao texto="Cancelar" acao={()=>{if(router.canGoBack())router.back();else router.replace('/acoes');}}/></View>
  </ScrollView>;
}
