# Trilha90 | Auditoria de 28 de dezembro de 2026

Base do desenvolvimento `375a8aa`, principal `7319e88` e documentação `f24c96e`. [Execução histórica](https://github.com/autom4tico0/trilha90/actions/runs/52417221699) de 49 s. O ponto de recuperação do site de testes é a versão 2, revisão `14c4733`. Produção v4 em `93740df`. Os resultados locais e os controles adicionados neste ciclo estão abaixo. Conferir o resultado remoto de cada revisão em [Actions](https://github.com/autom4tico0/trilha90/actions/workflows/qualidade.yml).

## Cobertura e método

Dos 178 caminhos originais, os mesmos 178 e seis novos entram na verificação por conteúdo. A entrega gera `outputs/inventory.audit.json` com caminho, método, tamanho, SHA-256, categoria, controle, achados, teste relacionado e limite. O inventário é gerado fora da árvore para não apontar para seu próprio hash. O artefato **evidencias** do CI guarda os relatórios disponíveis por 14 dias.

- Revisão direcionada de persistência, API, esquema e migração de progresso, algoritmo, agenda, fontes, filtros, provas, recomendações, interface, testes, dependências, entrega e recuperação. D1 usa chave por titular e atualização condicionada à versão. Testes em contas sintéticas e base temporária.
- Análise automatizada dos arquivos próprios e de base, incluindo sintaxe de scripts, TypeScript, JSON, CSS, imagens, referências e controles do workflow. Limite de profundidade nos componentes genéricos, exemplos, ferramentas do provedor, PDF.js, fontes e licenças. Sem revisão manual linha a linha de todos os arquivos nem do código transitivo do npm.
- Cadernos 007, 006 e 010 conferidos por número e página. As 150 letras coincidiram com o gabarito consultado. Foram identificados 28 registros de recursos indeferidos para os três cadernos na publicação consultada. [Procedência](app/papers.ts). A correspondência não certifica trechos de vídeo, atualidade jurídica ou autorização para transcrição. O foco do edital de 2026 é distinto das provas de 2022.
- Cobertura V8 com `npm test` limitada aos 14 módulos TS e TSX de app carregados diretamente. Primeiro ciclo de 20 testes com 89,83% das linhas, 81,07% das ramificações e 85,86% das funções. O bundle do worker e a interface no navegador são testados separadamente.

## Registro de dívida técnica e correções

| ID e gravidade | Causa e impacto | Medida e evidência | Estado e critério para encerrar |
|---|---|---|---|
| D01 Alta | Corpo nulo retornava 500. Estado inválido podia bloquear a retomada | Validar entrada e cópia local, recusar gravações inválidas, manter a cópia original. [Testes](tests/pwa.mjs) | Corrigido nos cenários cobertos. HTTP 400, 403, 413 e disputa 200/409 sem sobrescrever |
| D02 Média | Filtro de banca único e sem ano | Seleção combinada, ano e recuperação da preferência anterior por cargo. [Testes](tests/learning.mjs) | Lógica aprovada. Repetir navegação e retorno para cada cargo |
| D03 Média | Recontagem do histórico por tópico | Agregar em uma passagem. [Medição](scripts/benchmark.mjs) | Aprovado no ensaio. Repetir a cada revisão |
| D04 Crítica | 37 pacotes sinalizados no lockfile, com 4 críticos, 14 altos, 18 moderados e 1 baixo | Atualização isolada, adaptação do Miniflare, instalação limpa e npm audit | Zero alertas na árvore de 945 dependências na consulta. Reavaliar as duas substituições transitivas ao atualizar |
| D05 Alta | Nove tópicos de Auditor sem aula direta. Player dependente do provedor | 324 metadados, 167 tópicos, controle de falha e troca | Aberto até validar as aulas em dispositivos, a pertinência e os nove tópicos restantes |
| D06 Média | Testes de interface e acessibilidade insuficientes | [Três motores e axe](scripts/ui-audit.mjs), contraste e redução de movimento | Requer CI aprovado, verificação com teclado, leitor de tela e aparelho físico |
| D07 Média | 22 endereços com acesso automatizado restrito | [Relatório de fontes](scripts/check-links.mjs). Seis PDFs, três respostas HTTP e 324 metadados positivos na consulta | Aberto até confirmar os endereços restritos por acesso permitido |
| D08 Alta | Ambiente privado e sem monitor de disponibilidade contínua | Sondagem sem credenciais, teste do pacote, revisão semanal | HTTP 401 é restrição. Medir a experiência autenticada e o funcionamento offline em equipamento real |

## Indicadores de referência

Mesmo ensaio Node com 25 mil tentativas, quatro aquecimentos, 30 medições de reforço e 20 de agenda. Cada uma das 100 medições de prova percorre os três cargos. P95 pelo posto superior. Comparação entre a base e o primeiro ciclo integrado, sujeita a carga e diferenças das dependências.

| Medida | Base | Ciclo integrado |
|---|---:|---:|
| Reforço p95 em ms | 24,27 | 1,84 |
| Agenda p95 em ms | 17,11 | 5,72 |
| Provas p95 em ms | 0,07 | 0,07 |
| Pico RSS do processo em KiB | 97.564 | 76.476 |
| JS e CSS gzip em bytes | 188.199 | 196.551 |
| Testes locais aprovados | 17 | 20 |
| Falhas finais nesses testes | 0 | 0 |

O pacote aumentou. O controle de regressão limita JS e CSS a 280 KiB compactados e p95 a 200, 500 e 100 ms para reforço, agenda e provas. São limites de engenharia para este ensaio, sem promessa de duração na rede do estudante.

## Diretrizes permanentes

| Diretriz | Anterior | Controle atual | Limite |
|---|---|---|---|
| 1 Autonomia | Ativa | D01 a D04 corrigidos na branch | Sem autorização para produção |
| 2 Auditoria | Parcial | Inventário por método em toda a árvore | Revisão individual dos componentes de base |
| 3 Autorrevisão | Implementada | Falha reproduzida, regressão e nova entrega | Repetir em cada alteração |
| 4 Estabilidade | Parcial | D03 e testes de concorrência | Rede e carga prolongada |
| 5 Segurança | Parcial | D01, D04 e restauração | Ambiente real e terceiros |
| 6 Código | Em evolução | Tipagem, lint sem avisos e D01 a D08 | Acompanhar débitos abertos |
| 7 Validação funcional | Parcial | Provas, pesos, filtros e agenda | D05 a D08 |
| 8 GitHub | Implementada | Conferência de árvore e execução por SHA | Integração separada |
| 9 Testes | Parcial | 20 casos e matriz de interface | Ver logs de cada execução e aparelhos físicos |
| 10 Melhoria | Ativa | Revisão semanal inclui comparação de indicadores | Sem monitor 24 horas |
| 11 Preservação | Atendida | Principal, produção e acervo preservados | Revalidar antes da integração |
| 12 Relatório | Aplicado | Este registro, inventário e roteiro | Acrescentar resultados de cada ciclo |
| 13 Permanência | Estabelecida | [Instruções](AGENTS.md) e CI | Incorporar na principal com autorização |

## Recuperação e integração

Seguir [RESTAURAR.md](RESTAURAR.md) em pasta vazia. Instalar novamente e executar a entrega. Comparar os arquivos portáteis e os resultados dos testes. O pacote não leva banco, credenciais ou progresso individual. Reverter mudanças por novo commit na branch de desenvolvimento. Para desfazer uma publicação autorizada, usar a versão anterior identificada e retestar. Não regravar histórico nem alterar os dados do estudante.

Antes de integrar, verificar novamente a ancestralidade de main, o diff, os checks do mesmo SHA, a restauração e a homologação. O agendamento do Actions depende da presença do workflow na branch padrão. Não mesclar nem publicar em produção sem autorização.
