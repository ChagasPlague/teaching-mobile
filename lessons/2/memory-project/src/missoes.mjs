export function classificarTela(status, base, visiveis) {
  if (status === 'carregando' || status === 'erro') return status
  if (base.length === 0) return 'vazia'
  return visiveis.length ? 'conteudo' : 'semResultado'
}
export function filtrar(registros, busca, categoria = 'Todas', periodo = 'Todos') {
  const termo = busca.trim().toLowerCase()
  return registros.filter(item => item.titulo.trim().toLowerCase().includes(termo)
    && (categoria === 'Todas' || item.categoria === categoria)
    && (periodo === 'Todos' || item.periodo === periodo))
}
export function prepararLista(visiveis) {
  return visiveis.map(item => ({ key: String(item.id), item }))
}
export function resumir(visiveis, trilha) {
  const total = visiveis.length
  if (trilha === 'memorias') {
    const contagens = new Map()
    for (const item of visiveis) contagens.set(item.categoria, (contagens.get(item.categoria) || 0) + 1)
    const max = Math.max(1, ...contagens.values())
    return { total, segundo: contagens.size, barras: Array.from(contagens, ([nome, valor]) => ({
      nome, valor, unidade: 'memórias', largura: 100 * valor / max, texto: nome + ': ' + valor + ' memórias'
    })) }
  }
  return { total, segundo: visiveis.filter(item => item.categoria === 'atencao').length,
    barras: visiveis.filter(item => item.unidade === '%' && Number.isFinite(item.valor) && item.valor >= 0 && item.valor <= 100)
      .map(item => { const nome = item.titulo + ' — ' + (item.periodo || 'sem período'); return { nome, valor: item.valor, unidade: '%', largura: item.valor, texto: nome + ': ' + item.valor + '%' } }) }
}
export function validarRegistro(titulo, resumo) {
  const dados = { titulo: titulo.trim(), resumo: resumo.trim() }
  const erros = { titulo: dados.titulo.length < 3 ? 'Digite pelo menos 3 caracteres.' : '',
    resumo: dados.resumo.length < 10 ? 'Digite pelo menos 10 caracteres.' : '' }
  return { dados, erros, valido: !erros.titulo && !erros.resumo }
}
