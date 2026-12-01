export type Registro = { id: string | number; titulo: string; categoria: string; resumo?: string; comunidade?: string; ano?: number; periodo?: string; valor?: number; meta?: number; unidade?: string };
export type Status = 'carregando' | 'erro' | 'sucesso';
export type Tela = 'carregando' | 'erro' | 'vazia' | 'conteudo' | 'semResultado';
export type Barra = { nome: string; valor: number; unidade: string; largura: number; texto: string };
export function classificarTela(status: Status, base: readonly Registro[], visiveis: readonly Registro[]): Tela;
export function filtrar<T extends Registro>(registros: readonly T[], busca: string, categoria?: string, periodo?: string): T[];
export function prepararLista<T extends Registro>(visiveis: readonly T[]): { key: string; item: T }[];
export function resumir(visiveis: readonly Registro[], trilha: 'memorias' | 'eda'): { total: number; segundo: number; barras: Barra[] };
export function validarRegistro(titulo: string, resumo: string): { dados: {titulo: string; resumo: string}; erros: {titulo: string; resumo: string}; valido: boolean };
