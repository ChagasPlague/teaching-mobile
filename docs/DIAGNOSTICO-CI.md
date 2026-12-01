# Diagnóstico das primeiras execuções de CI

- Rotina do aluno: cinco projetos Expo e avaliador passaram. Estruturas falhou com TS5103: o TypeScript 5.9.2 instalado não aceita ignoreDeprecations 6.0. A opção foi removida do tsconfig, sem editar o avaliador.
- QA do professor: Playwright 1.57 não aceita Ubuntu 26.04; fixada a imagem Ubuntu 24.04. O teste G0 exige hash exato do arquivo inicial src/missoes.mjs, que deve ser editado pelo aluno na Aula 07. Esta divergência é esperada no fork resolvido; o teste de integridade original foi mantido e não deve ser contornado. Use a rotina do aluno para avaliar o código desenvolvido.
- Publicação Expo: etapa de compilação passou; deploy recebeu HTTP 404 porque Pages não está habilitado/configurado. Configurar Settings > Pages > Source: GitHub Actions se desejar publicar.

A nova execução precisa ser conferida no Actions; resultados iniciais não certificam teste presencial.
