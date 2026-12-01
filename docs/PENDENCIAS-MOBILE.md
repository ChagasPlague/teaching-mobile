# Aulas 05 a 07 — continuação

Os projetos existentes em lessons/2 agora usam Expo Router. A versão anterior da tela foi mantida em components/Aula04.tsx. A coleção fica no provider durante a sessão. Em Memórias, a lista principal abre detalhes e cadastro; no EDA, indicadores e ações de apoio têm rotas e coleções distintas. Os dados originais foram mantidos; a segunda semana de indicadores é simulada.

As telas possuem pesquisa, filtros, FlatList, chaves estáveis, estados de erro/carregamento/vazio e gráficos com unidade explícita. O cadastro valida título e descrição, bloqueia repetição do envio e substitui a rota pelo detalhe após registrar.

## Verificação

Em cada projeto, use Node >=22.13 e npm >=11, conforme a configuração de dependências da aula. Execute npm ci, npm test, npm run typecheck e npm run web. A configuração de dependências segue as versões do projeto oficial da aula 07. Os testes de domínio são locais, não representam a nota da rubrica oficial. O ambiente remoto não permite instalar pacotes nem executar Expo; a execução no navegador/aparelho, a auditoria por outra dupla e as evidências de uso ainda precisam de validação presencial. Não há nota nem PDF novo gerado.
