import type { Registro } from './missoes.mjs';
const base = [
  {
    id: 1,
    titulo: "Frequência média",
    valor: 88,
    meta: 90,
    unidade: "%",
    situacao: "atencao",
  },
  {
    id: 2,
    titulo: "Atividades entregues",
    valor: 94,
    meta: 90,
    unidade: "%",
    situacao: "adequado",
  },
  {
    id: 3,
    titulo: "Estudantes em acompanhamento",
    valor: 7,
    meta: 5,
    unidade: "estudantes",
    situacao: "atencao",
  },
];
export const indicadores:Registro[] = [...base.map(item=>({...item,categoria:item.situacao,periodo:'Semana 1'})),...base.map((item,i)=>({...item,id:item.id+10,situacao:i===0?'adequado':'atencao',categoria:i===0?'adequado':'atencao',periodo:'Semana 2',valor:i===0?94:i===1?86:6}))];
export const dadosIniciais:Registro[] = [{id:'a1',titulo:'Revisar frequência',resumo:'Acompanhar frequência semanal de forma agregada.',categoria:'Acompanhamento'},{id:'a2',titulo:'Orientação de estudos',resumo:'Planejar atividades de revisão com a turma fictícia.',categoria:'Orientação'}];
