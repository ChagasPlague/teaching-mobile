import { createContext, useContext, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import type { Registro } from './missoes.mjs';
import { dadosIniciais } from './dados';
type Contexto = { registros:Registro[]; busca:string; setBusca:(s:string)=>void; categoria:string; setCategoria:(s:string)=>void; periodo:string; setPeriodo:(s:string)=>void; cadastrar:(dados:{titulo:string;resumo:string},categoria:string)=>string };
const Context = createContext<Contexto|null>(null);
export function ColecaoProvider({children}:{children:ReactNode}) {
  const [registros,setRegistros]=useState<Registro[]>(dadosIniciais);
  const [busca,setBusca]=useState('');
  const [categoria,setCategoria]=useState('Todas');
  const [periodo,setPeriodo]=useState('Todos');
  const proximo=useRef(1);
  function cadastrar(dados:{titulo:string;resumo:string},categoria:string) {
    const id='novo-'+proximo.current++;
    setRegistros(atual=>[...atual,{...dados,id,categoria,comunidade:'Registro didático'}]);
    return id;
  }
  return <Context.Provider value={{registros,busca,setBusca,categoria,setCategoria,periodo,setPeriodo,cadastrar}}>{children}</Context.Provider>;
}
export function useColecao() {
  const ctx=useContext(Context);
  if(!ctx) throw new Error('ColecaoProvider ausente');
  return ctx;
}
