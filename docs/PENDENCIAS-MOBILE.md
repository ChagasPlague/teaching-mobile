# Aulas 05 a 07 — continuação

Os projetos existentes em lessons/2 agora usam Expo Router. A versão anterior da tela foi mantida em components/Aula04.tsx. A coleção fica no provider durante a sessão. Em Memórias, a lista principal abre detalhes e cadastro; no EDA, indicadores e ações de apoio têm rotas e coleções distintas. Os dados originais foram mantidos; foram acrescentadas duas memórias fictícias e uma segunda semana simulada de indicadores.

As telas possuem pesquisa, filtros, FlatList, chaves estáveis, estados de erro/carregamento/vazio e gráficos com unidade explícita. O cadastro valida título e descrição, bloqueia repetição do envio e substitui a rota pelo detalhe após registrar.

## Verificação

Em cada projeto, use Node >=22.13 e npm >=11, conforme a configuração de dependências da aula. Execute npm ci, npm test, npm run typecheck e npm run web. A configuração de dependências segue as versões do projeto oficial da aula 07. Os testes de domínio são locais, não representam a nota da rubrica oficial. O ambiente remoto não permite instalar pacotes nem executar Expo; a execução no navegador/aparelho, a auditoria por outra dupla e as evidências de uso ainda precisam de validação presencial. Não há nota nem PDF novo gerado.

## Resultados da revisão de lógica

Os arquivos de domínio publicados foram avaliados em JavaScript: 23 verificações próprias passaram em cada projeto. A rubrica pública do professor (`src/avaliacao.mjs`, com os dados de teste oficiais) também foi aplicada às funções de cada projeto, sem modificar a rubrica: 20 de 20 critérios em cada projeto. Esses resultados são técnicos e formativos, não nota oficial. O aplicativo e os testes de toque/navegação não foram executados.
