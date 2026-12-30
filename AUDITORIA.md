# Trilha90 — evidências e histórico da auditoria

## OR01 — orquestração e verificação de execuções (30/12/2026)

A referência oficial permanece no [roteiro](ROTEIRO.md). A seção 21.1 da missão de orquestração complementa as regras de engenharia e preserva o anexo de 27 seções. A origem é a branch feat/videoaulas-e-metas em 57f55053630bd788e3d5a24062a713715a4ebf39, árvore 108cdf29a758b7854a7e2e33e518c9040315ac83. Git e API concordaram. A execução [52585316537](https://github.com/autom4tico0/trilha90/actions/runs/52585316537) aprovou a base. O teste de links foi omitido no push. Main em 7319e880fe23711dc26299f217f964e6b16cd341. A cópia de trabalho isolada manteve as nove alterações locais do player fora desta entrega.

- Consulta de procedência em rafaelquintanilha/skills, revisão c5b73abf2b57d7a90afa0fc343561611a8bc1959. A árvore da pasta orchestrate contém SKILL.md e agents/openai.yaml, sem executáveis. A API não identificou licença. Usado como referência de procedimento, sem executar npx global ou redistribuir seu texto. Procedimento próprio do Trilha90 em .agents/skills/trilha90-orquestrar. Reconhecimento automático por outras sessões ainda a confirmar.
- A ferramenta de colaboração listou 12 opções de modelo. Houve seis delegações incluindo um subagente de segundo nível. O inventário solicitou revisão de arquitetura, recebeu o retorno e conferiu o código. Engenharia e QA atuaram em paralelo com arquivos distintos. Foram pedidos Luna médio, Astra alto, Sol alto, Sol extra alto, Sol médio e Astra extra alto. O agente de QA em outro nível foi criado separadamente. Não houve alteração de nível no mesmo agente.
- O teste de revisão final foi acompanhado em tempo real pelo CLI. As ferramentas nativas mostraram nomes, estados e resultados, sem o ID de execução associado a modelo e esforço. Resultado de identidade em todas as tentativas 🟡 não verificável. Nenhuma recomendação de redução do principal. As demais delegações precederam o monitor e foram consolidadas por observação. As provas assinadas dos testes são sintéticas e ficam isoladas. O coletor de produção e a chave de confiança do ambiente não estão disponíveis nesta sessão.
- O validador ignorava OR01 mesmo com remoção da linha. Corrigidos campos, referências e vínculos. A revisão encontrou aceitação de respostas autodeclaradas, tentativa de troca de destino, agrupamento de missões, ciclo com referência repetida e despacho a revisor incompatível. Acrescentamos verificações antes do envio, correlação, separação dos resultados e testes de regressão.
- Revisar o Trilha90 recebeu a conferência de OR01, condicional à presença dos arquivos no SHA remoto. Releitura confirmou tarefa única ativa e mesma agenda, próxima previsão 04/01/2027 às 21h31min59s em Brasília. A execução futura ainda não ocorreu.

### Validação local de OR01

- Primeira entrega integrada com 60 testes aprovados, lint e tipos, compilação, inventário de 194 arquivos rastreados, JSON com 211 arquivos restaurados e três ZIPs conferidos. No conjunto de três módulos do Harness, a bateria focal final passou em 33 testes e registrou 97,86% de linhas, 93,31% de ramos e 98,06% de funções. O teste adicional rejeita o falso vínculo da seção 21.1 com a contagem 21.183 do calendário. O controle de roteiro verificou 122 linhas, 16 testes negativos e o hash canônico da missão original. Validar novamente após editar a documentação.
- Nove jornadas locais em Chromium 156, Firefox 162 e WebKit 27.2 com larguras de 390, 820 e 1366 px. As 24 análises axe no Chromium não reportaram violações. Chromium local alternativo devido ao bloqueio HTTP 403 do download padrão. Dependências do WebKit fornecidas por bibliotecas locais do ciclo anterior. Nenhum teste autenticado de homologação ou reprodução do player. npm audit retornou zero vulnerabilidades na consulta. A compilação mantém avisos de configuração Vite e de diretivas de módulos.
- Instalação pelo lockfile, Node 24.24.0. A consulta remota funcionou com a cadeia de certificados fornecida pelo ambiente. O teste de envio por Git exigiu autenticação ausente. Não atribuir a esta revisão o resultado do CI anterior. Conferir a nova árvore e o Actions do próprio SHA após publicação.
- O supervisor atua apenas sobre subtarefas. O seletor da conversa principal permanece sob controle do usuário. Sem evidência nativa, transferir um pacote mínimo ao especialista e solicitar revisão manual independente. Manter a identidade como não verificável e preservar P07.03.

### Publicação da OR01 e resultado do CI técnico · 2026-12-30 11:58 -0300

A submissão direta pelo terminal não tinha credencial de escrita. A sessão autenticada no GitHub permitiu concluir a publicação dos 14 arquivos na branch de desenvolvimento. A limitação temporária da revisão automática adiou a última etapa. O arquivo restante foi aprovado pelo fluxo normal e conferido por Git.

| Etapa | Commit | Evidência |
|---|---|---|
| Documentos oficiais e proteção dos registros | [3bfd1b7](https://github.com/autom4tico0/trilha90/commit/3bfd1b7238defa310320bee0769b6ccf440d389d) | Execução intermediária cancelada pela sequência de atualizações |
| Roteamento, eventos e supervisor | [34c2bd4](https://github.com/autom4tico0/trilha90/commit/34c2bd4edda2c7040695523c80cf12acbe3b9780) | Execução intermediária cancelada pela sequência de atualizações |
| Procedimento local | [79f498a](https://github.com/autom4tico0/trilha90/commit/79f498a908459989c4c188b9224245dcb4fb5d4b) | Execução intermediária cancelada pela sequência de atualizações |
| Validação do roteiro e da orquestração | [973c377](https://github.com/autom4tico0/trilha90/commit/973c37790e65a470b4928f935a929701198aa628) | Execução intermediária cancelada pela sequência de atualizações |
| Testes da OR01 | [0be38f8](https://github.com/autom4tico0/trilha90/commit/0be38f81664cbf052299e5b8ffa3bc6e0248342b) | [CI aprovado](https://github.com/autom4tico0/trilha90/actions/runs/52697971008) |
| Integração ao inventário e ao release | [7aa2924](https://github.com/autom4tico0/trilha90/commit/7aa29245cba4797fe637a29286879d561d38e9a0) | [CI aprovado](https://github.com/autom4tico0/trilha90/actions/runs/52774672177) |

A árvore remota 7b2f4d62b3a7b40a37a080ca3594e39d2eadbd94 do commit técnico é idêntica à cópia local validada c1094e3. A comparação integral por Git não encontrou diferenças. O CI desse SHA remoto aprovou instalação, entrega, conferência de alterações, dependências, navegadores, acessibilidade e artefato. A etapa de links foi omitida por ser push. O CI da revisão documental é conferido no relatório após o envio.

Em checkout limpo, 61 de 61 testes passaram, sem falhas ou testes omitidos, incluindo os 33 específicos. Após restaurar o JSON, a cópia recompilou e os 33 testes passaram novamente. O Codex CLI 0.172.0-alpha.2 identificou trilha90-orquestrar como habilitada no escopo do repositório. Não há evidência de carregamento automático em todas as interfaces.

O monitor registrou a solicitação final, o processamento, a criação do agente e o resultado. O ID nativo da execução, o modelo utilizado e o nível aplicado permaneceram desconhecidos. Uma transferência entre dois agentes com níveis pedidos diferentes não comprova mudança interna. Os controles de CI trabalham com dados sintéticos para casos positivos e negativos. A validação nativa das quatro direções e a prova dos oito passos continuam abertas. Não foi alterado o modelo principal.

## UN01 — registro de unificação (2026-12-29 15:20 -0300)

O [ROTEIRO.md](ROTEIRO.md) é o único registro atual de estados. As matrizes antigas abaixo são fotografias de ciclos anteriores, inclusive o bloqueio intermediário de publicação; não representam estado atual. As regras estão em [AGENTS.md](AGENTS.md).

- Recuperados os 27 capítulos completos, os 24 módulos, as 13 diretrizes, as 12 pendências, os 16 critérios explicitados no índice C (15 verificações mais objetivo global) e os 14 entregáveis. O texto original foi preservado integralmente ao final, SHA-256 `26fe58edb9f6684136e479627bc652fcfbc76b73d552bcc9b0125f7f501dba08`.
- Nova consulta direta ao GitHub confirmou a head técnica b5d44d851e9ea8b365cd8a80a052adcdcaaeab0a, árvore c483bc72bd31eebb50871cf1446d2b0fa672d601. O [Actions 52457095254](https://github.com/autom4tico0/trilha90/actions/runs/52457095254/job/162276941524) concluiu com sucesso, inclusive instalação, código, testes/cópias, diff rastreado, dependências, navegadores e artefato. A verificação de links foi pulada em push. O envio de scripts 1fc4357 e testes b5d44d8 sanou a sincronização parcial histórica. Main permanece 7319e880fe23711dc26299f217f964e6b16cd341.
- Consulta de metadados confirmou HML v3 ativa e produção v4 ativa, sem alteração ou acesso a dados reais. A publicação HML v3 anterior corresponde a 9f0dc44 e precisa de aceite após login. Produção v4 anterior corresponde a 93740df.
- Revisão semanal "Revisar o Trilha90" atualizada e ativa. Horário e periodicidade preservados; próxima previsão 04/01/2027 21h31min59s em Brasília. O registro anterior da execução indica no_update, sem comprovação de um ciclo verde da nova rotina.
- A P07.03 fica preservada: a prévia mostrou 0:00; tentativas anteriores registraram ERR_EMPTY_RESPONSE e ERR_CERT_AUTHORITY_INVALID em Chromium e SEC_ERROR_UNKNOWN_ISSUER em Firefox. Falhas pertencem à infraestrutura de consulta; não comprovam causa no código, vídeo indisponível ou reprodução. P07.04 (continuidade de aula durante navegação) continua planejada. Nenhuma intervenção no player durante UN01.
- Autorrevisão documental local concluída: 121 registros e 7 testes negativos aprovados pelo validador, 186 arquivos no inventário, 28/28 testes de release, 203 arquivos restaurados e validados. Diff restrito aos três documentos e dois scripts de consistência. O texto original e o histórico foram comparados. A confirmação do novo SHA remoto e seu CI pertence a UN01.05; este registro não presume aprovação futura.
- A documentação histórica abaixo foi conservada integralmente em conteúdo, com rótulos de snapshot para evitar divergência de status. O histórico remoto anterior permanece acessível pelo Git. A missão de auditoria original continua aberta.

---

# Trilha90 | Auditoria e retomada de 29/12/2026

## Resumo executivo

O ponto de partida foi a árvore de 184 arquivos de [d57cb45](https://github.com/autom4tico0/trilha90/commit/d57cb4517660a1c1eb916ce0410eb1719d9c2403). A [execução 52421416678](https://github.com/autom4tico0/trilha90/actions/runs/52421416678) passou. O job durou 153 segundos, dos quais parte foi usada para validar os três motores. A execução completa levou 440 segundos incluindo fila. A etapa de links foi pulada por ser um push. O fluxo anterior de [375a8aa](https://github.com/autom4tico0/trilha90/actions/runs/52417221699) tinha escopo menor.

A aplicação preserva o histórico na edição de um plano, impede que uma versão antiga da conta substitua a local e aplica a origem escolhida também nos atalhos. Uma seleção ilegível exige nova escolha. O primeiro envio, [196f354](https://github.com/autom4tico0/trilha90/commit/196f354b0aee35524eae12ec48b71c035c9a9082), continha os sete arquivos da aplicação. O [job intermediário](https://github.com/autom4tico0/trilha90/actions/runs/52455026714/job/162270017476) falhou em 36 segundos. O teste de filtros ainda esperava 50 itens diante de preferência ilegível. A expectativa atual exige zero até nova seleção e mantém os 50 quando não há preferência salva. A suíte completa passou localmente. Na última consulta, a revisão pública continuava nesse commit intermediário. A revisão automática de publicação bloqueou a continuação do envio de scripts e testes por envolver divulgação do conteúdo em um repositório público. Os três documentos atualizados também permanecem locais.

O pacote técnico validado foi gerado em checkout limpo da revisão local 71f63a2, árvore c483bc72bd31eebb50871cf1446d2b0fa672d601 antes dos três documentos. Foram alterados sete arquivos de aplicação, cinco de ferramentas e dois de testes, incluindo um novo. O estado remoto final deve ser comparado pelo conteúdo e pelo SHA da execução. O registro de fechamento acompanha a entrega. Consulte o [roteiro](ROTEIRO.md) e a [branch de desenvolvimento](https://github.com/autom4tico0/trilha90/tree/feat/videoaulas-e-metas).

## Matriz histórica das 13 diretrizes — checkpoint anterior à unificação

| Diretriz | 28/12/2026 | Estado na retomada | Melhoria | Evidência | Pendência |
|---|---|---|---|---|---|
| 1 Autonomia | Ativa | Aplicada | Correções reversíveis e recuperação de ferramentas | D09 a D14 | Respeitar limites nas operações externas |
| 2 Auditoria integral | Parcial | Parcial | Todos os caminhos classificados e sujeitos a análise de conteúdo | Inventário de 185 arquivos | Revisão semântica integral de terceiros e base |
| 3 Autorrevisão | Implementada | Aplicada | Casos reproduzidos antes da correção e nova instalação | 6 falhas iniciais e teste de foco | Repetir em novos diffs |
| 4 Estabilidade | Parcial | Parcial | Limites de memória, tempos, regressão de versão e conectividade | Cinco séries e teste de reconexão | Uso prolongado em ambiente conectado |
| 5 Segurança | Parcial | Parcial | Validação de progresso, cópia e restauração reforçadas | Auditoria npm, Worker e D1 temporários | Autenticação real e revisão transitiva |
| 6 Código | Em evolução | Controles locais aprovados | Origem centralizada e restrições de validação compartilhadas | ESLint, tipos e D09 a D15 | Avisos de empacotamento |
| 7 Validação funcional | Parcial | Parcial | Atalhos e edição de plano testados em navegador | D10, D11 e matriz de interface | Reprodução externa, PWA físico e sessão hospedada |
| 8 GitHub | Implementada | Sincronização parcial | Rastreio de árvore, commits e falha intermediária | 196f354 e job 162270017476 | Exigir igualdade da entrega e CI verde no SHA final |
| 9 Testes e qualidade | Parcial | Ampliada | 28 casos, nove jornadas padrão e ensaios complementares | Testes e relatórios de interface | Cobertura em aparelho físico e rede real |
| 10 Melhoria contínua | Ativa | Agendada | Auditoria semanal e limites de regressão | Próximo ciclo previsto em 04/01/2027 | Sem monitor de sessão permanente |
| 11 Preservação | Atendida | Atendida no escopo | Produção v4 e principal mantidas. Histórico preservado | 93740df, 7319e88 e D11 | Revalidar antes de integrar |
| 12 Relatório | Aplicado | Aplicado | Matrizes, indicadores, evidências e condições de aceite | Este documento e o roteiro | Atualizar por entrega |
| 13 Prioridade permanente | Estabelecida | Mantida no desenvolvimento | Critérios de retomada e instruções preventivas | AGENTS.md e rotina semanal | Incorporação na principal depende de autorização |

## Matriz histórica das 12 pendências — checkpoint anterior à unificação

| ID | Pendência | Situação anterior e causa | Solução e dependência | Testes e critério de aceite | Estado | Evidência |
|---|---|---|---|---|---|---|
| P01 | Auditoria por arquivo | 178 caminhos sem profundidade uniforme | Análise por formato, imports, referências sensíveis e acervo | Cada item com controle e limite. Aprofundar a revisão de terceiros | Parcial | [Inventário](scripts/inventory.mjs) |
| P02 | Segurança | 37 sinais no primeiro levantamento. Falhas no formato de dados | Atualizações anteriores preservadas e validação compartilhada | Zero avisos npm e nenhum descarte nos casos cobertos. Falta sessão real | Parcial | D01, D04, D09 e [testes](tests/pwa.mjs) |
| P03 | Regressão | 17 casos originais, 20 na retomada | Oito casos adicionais de dados, atalhos e cópias | 28 aprovações e zero falhas locais | Resolvida no escopo local | [Retomada](tests/retomada.mjs) |
| P04 | Instabilidades | Sem sinal autenticado contínuo | Sondagem, repetição limitada e alertas de execução | Falhas e restrições classificadas. Necessário medir sessões autorizadas | Parcial | D08 e [sondagem](scripts/check-links.mjs) |
| P05 | Desempenho | Sem série comparável da interface | Carga isolada, CPU, RSS e gzip | Cinco séries abaixo dos limites. Sem teste prolongado de infraestrutura | Validada no ensaio | [Medição](scripts/benchmark.mjs) |
| P06 | Ponta a ponta | Cobertura de interface limitada | Jornada de estudo, filtros, prova, recarga, edição e falha de rede | Nove jornadas padrão e 12 por HTTP local aprovadas. Pendente a sessão autenticada hospedada | Parcial | [Jornadas](scripts/ui-audit.mjs) |
| P07 | Links e aulas | PDFs avaliados por assinatura inicial e portais omitidos | Hash integral, canal, título, identificação e links condicionais | 358 destinos. Acesso restrito e reprodução seguem pendentes | Parcial | D05, D07 e D13 |
| P08 | Motores | Resultados remotos desconhecidos | Chromium, Firefox e WebKit | 3 motores × 3 larguras sem falha e sem extrapolar para aparelhos reais | Validada localmente | Relatórios ui-*.audit.json |
| P09 | Acessibilidade | Foco perdido ao fechar a janela | Restaurar controle de origem e validar Escape | 24 análises padrão e 96 no ensaio HTTP local sem violação reportada. Leitor de tela pendente | Parcial | D06 e D12 |
| P10 | Dívida | Oito registros históricos | Registro por impacto, evidência e aceite | 15 itens identificados, incluindo avisos de compilação | Implantado | D01 a D15 |
| P11 | Homologação | Estática privada v2 | Pacote portátil publicado na v3 | 16 arquivos iguais ao build e publicação confirmada. Falta validar após login | Publicada, aceite parcial | [Homologação](https://trilha90-homologacao.solarjewel128.chatgpt.site) |
| P12 | Principal | Diretrizes restritas ao desenvolvimento | Ancestralidade, diff e integração simulada | Sem conflito na árvore local. Exigir CI final, aceite e autorização | Preparada localmente | Histórico Git e seção de integração |

## Indicadores e limites

| Indicador | Base histórica ou último ciclo | Retomada verificada |
|---|---|---|
| Testes Node | 17/17 em 28/12, depois 20/20 | 28/28 em checkout limpo. Nenhum pulado |
| Cobertura V8 de linhas, ramos e funções | 89,83%, 81,07% e 85,86% em 14 módulos | 71,56%, 83,69% e 75,76% em 20 módulos carregados. A inclusão da camada de interface mudou o denominador |
| Cobertura funcional | 4 estados por largura com axe | 8 estados e 3 larguras em Chromium. Jornadas funcionais nos três motores |
| Análise estática | 16 erros corrigidos na linha de base informada | ESLint com zero avisos e erros, TypeScript e actionlint aprovados. D15 registra avisos distintos |
| Dependências | 37 sinais no primeiro levantamento e zero na correção anterior | 945 dependências computadas pelo npm, zero alertas nesta consulta |
| Reforço p95 | 24,27 ms antes da otimização e 1,84 ms no último pacote anterior | Mediana de cinco p95 de 3,83 ms, intervalo de 2,44 a 4,75 ms |
| Agenda p95 | 17,11 e depois 5,72 ms | Mediana de 5,50 ms, intervalo de 5,34 a 5,95 ms |
| Prova p95 | 0,07 ms | Mediana de 0,08 ms, intervalo de 0,06 a 0,10 ms |
| Pico de RSS e CPU | 76.476 KiB no ciclo integrado anterior | RSS mediano de 75.752 KiB nas cinco séries. CPU de usuário de 218,054 a 248,991 ms por série |
| JS e CSS gzip | 196.551 bytes | 197.271 bytes, acréscimo de 720 bytes |
| Cópias | 195 arquivos na linha de base, 201 na retomada | 202 arquivos no JSON e 3 ZIPs conferidos |
| Disponibilidade | Login obrigatório | Sondagem anônima HTTP 401. Sem percentual de disponibilidade autenticada |
| Acervo | 355 destinos, 22 restrições | 358 destinos, 23 restrições, 6 PDFs idênticos, 5 outros retornos HTTP 200 e 324 metadados sem divergência de canal ou título |

As cinco séries independentes executaram o mesmo ensaio com 25 mil tentativas. A primeira entrega limpa, fora dessa série, registrou p95 de 3,00, 18,67 e 0,13 ms e RSS de 98.924 KiB. A dispersão impede atribuir ganho global à retomada. Orçamentos do processo isolado de 200, 500 e 100 ms, 384 MiB de RSS e 280 KiB compactados. A medição de abertura do painel usa origem de teste e recursos locais. Os tempos ficaram entre 141 e 339 ms na execução limpa. Não são latência de internet ou de produção.

## Ensaios complementares de aceitação

Estes ensaios foram executados à parte e não entram no total de 28 testes da suíte ou nas contagens do workflow.

- **Responsividade e acessibilidade.** Um servidor HTTP local serviu os arquivos da revisão de homologação 9f0dc44. A jornada foi executada em Chromium, Firefox e WebKit a 320, 390, 820 e 1366 px. As 12 combinações passaram. As oito telas em cada combinação totalizaram 96 avaliações axe sem violações reportadas pelas regras selecionadas. A duração até o painel ficou entre 140 e 334 ms. O endereço publicado exige sessão e não fez parte desse ensaio.
- **Sincronização.** O Worker e o Service Worker compilados foram executados com D1 temporário e duas contas fictícias em dois contextos de Chromium. A meta de 20h chegou ao segundo contexto. Sem servidor, a meta de 40h persistiu após recarga e chegou ao outro contexto com uma única mudança de versão após a reconexão. Outra conta não recebeu a meta anterior. O cache inspecionado continha dez recursos estáticos e nenhuma resposta da API.
- **Limites pedagógicos.** Foram verificadas as 21.183 combinações válidas de dias ativos e blocos de 15 minutos entre o mínimo de um bloco por dia ativo e o máximo de 12h por dia. Em 252 agendas e 6.258 dias foram checados prazo, limite diário, saldo semanal e prioridade de erros. Foram conferidas 153 provas com respostas sintéticas, uma para cada total de acertos de 0 a 50 em cada cargo. Os 7.650 registros cobrem pausa, tempo, correção por bloco e serialização. São repetições dos três cadernos existentes.

## Escopo e dívida técnica adicional

O inventário divide 185 arquivos em 41 de aplicação, 6 de acervo, 61 componentes de base, 35 ferramentas e testes, 29 de configuração, recursos e documentação, 3 gerados e 10 de terceiros. Todos receberam controles automatizados de conteúdo. Os 17 caminhos alterados neste ciclo receberam revisão direcionada de diff. Há revisão adicional de módulos relacionados. Não há evidência de revisão semântica individual integral dos 185 ou do código de cada dependência.

O esquema de progresso usa chave do titular, SQL parametrizado, versão condicional e respostas privadas. A identidade depende dos cabeçalhos autenticados pelo provedor. O teste usa titulares fictícios e um D1 descartável. O componente de gráfico genérico gera CSS por marcação dinâmica e não é importado pela aplicação. A análise automatizada bloqueia novas ocorrências diretas na pasta app. Os bundles PDF.js 5.6.205 foram comparados a hashes de referência locais. Essa comparação identifica mudanças e não certifica a procedência do fornecedor.

Responsáveis técnicos por área e condições de encerramento. O registro de 28/12 ao fim preserva D01 a D08. No recorte atual, D01 a D04 e D09 a D14 têm correções verificadas localmente. D05 a D08 e D15 permanecem abertos. D02 e D06 ganharam testes adicionais. D07 inclui agora três portais adicionais. D08 continua sem monitoramento autenticado contínuo.

| ID e gravidade | Área, causa e impacto | Correção e comprovação | Aceite e situação |
|---|---|---|---|
| D09 Alta | Persistência. Versão regressiva, rascunho misto ou formato incorreto podiam comprometer a retomada | Validação de cópia, versões, ordem de prova, tentativas, agenda e vídeos. Testes de conflito e dados antigos | Corrigido nos casos cobertos. Cópia original intacta e nenhum caderno misto aceito |
| D10 Alta | Pedagogia. Atalhos acessavam a coleção inteira sem observar o filtro | Seleção central por cargo, falha fechada e confirmação explícita | Corrigido localmente. Sem treino de outra origem em seleção insuficiente |
| D11 Alta | Histórico. A edição de edital podia excluir registros e perder IDs | Arquivar com confirmação, recuperar IDs na reinclusão e manter sessões, notas e contagens | Corrigido. Teste de reinclusão a 1366 px em três motores |
| D12 Média | Interface. Escape perdia o foco de origem | Guardar e devolver foco no fechamento. Teste falhou nas três larguras antes da alteração | Corrigido na jornada de configurações |
| D13 Média | Conteúdo. Só o prefixo PDF era conferido e havia links condicionais omitidos | Leitura limitada a 16 MiB com hash integral, mais portais e mudança de metadados | Controle executado. Substituição de PDF exige nova revisão dos seis documentos |
| D14 Média | Recuperação. Nomes incompatíveis ou colisões podiam interromper a escrita pela metade | Validação prévia de caixa, diretórios, nomes reservados, codificação e hash | Corrigido nos cinco casos de recusa sem criar destino |
| D15 Baixa | Ferramentas. Avisos de sourcemaps RSC, carregador futuro do Vite, pacotes descontinuados e chunk de 571,67 kB | Nenhum alerta suprimido. Build, limite gzip e testes aprovados | Aberto. Reavaliar ferramentas compatíveis e tamanho sem quebrar a cópia offline |

## Fontes, operação e aceite

Os cadernos 007, 006 e 010 foram conferidos com os PDFs referenciados em [papers.ts](app/papers.ts). As 150 letras e as páginas coincidiram. Os recursos encontrados somam 2, 3 e 23 indeferimentos, respectivamente. O gabarito consultado é o de divulgação. A comparação com a análise de recursos não comprova, por si só, a autorização de reprodução de conteúdo nem certifica toda a cadeia documental. O edital-alvo 02/2026 é distinto desses cadernos de 2022.

Na prévia, os players JQYZ60SZbgc e 22iA3PPjr7c exibiram seus controles. O tempo permaneceu em 0:00 após a tentativa de tocar. A troca manual funcionou. Nenhum dos vídeos foi marcado como assistido ou removido. A análise automática de WCAG 2.2 AA cobre regras do axe em Chromium, sem atestado integral de conformidade.

A homologação privada passou da versão 2 (14c4733) à versão 3 (9f0dc44). O manifesto da edição portátil tem SHA-256 16277514c95c2f6d3e83d296728fd6043f9d5c577e7480416c2b947a1e5c2b5f. O pacote enviado contém os 16 arquivos revisados e o descritor de hospedagem. A sessão do navegador encontrou a autenticação do ChatGPT. Os testes de PWA e D1 pertencem à edição conectada em isolamento. O site estático guarda progresso somente no navegador.

O fluxo do GitHub roda no push e em pull requests. Links dependem de execução manual ou agendada. A regra semanal do workflow só entra no calendário da branch padrão após integração. A tarefa semanal do ChatGPT é independente e estava ativa na consulta. Nenhum monitor permanente de usuário autenticado foi demonstrado.

Para integração, reconfirmar a ancestralidade de 7319e88, executar git diff --check, comparar os arquivos com a entrega e conferir o mesmo SHA no Actions. Preparar reversão por novos commits em ordem inversa e preservar o histórico. Em caso de regressão da homologação, a versão privada 2 é a referência anterior. A produção v4 e o banco real ficam fora desta entrega.

---

## Histórico da auditoria de 28 de dezembro de 2026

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


## Anexo — texto integral da missão prioritária original

Registro de requisitos de 28/12/2026, preservado para rastreabilidade; os estados atuais estão no ROTEIRO.md.

````text
# MISSÃO PRIORITÁRIA — AUDITORIA INTEGRAL, CORREÇÃO AUTÔNOMA E APERFEIÇOAMENTO CONTÍNUO DO TRILHA90

## 1. Objetivo principal

Acesse diretamente o repositório GitHub do projeto Trilha90:

https://github.com/autom4tico0/trilha90

Realize uma auditoria integral, aprofundada e sistemática de todo o projeto, resolvendo todas as pendências identificadas na auditoria de 28/12/2026, bem como quaisquer novos problemas, vulnerabilidades, instabilidades, inconsistências ou oportunidades de melhoria identificados durante a execução.

Utilize o máximo nível de raciocínio, profundidade analítica, capacidade de processamento e ferramentas disponíveis que sejam pertinentes à missão.

Atue simultaneamente como:

- Engenheiro de software sênior.
- Arquiteto de sistemas.
- Analista de sistemas.
- Especialista em segurança da informação.
- Especialista em qualidade de software.
- Especialista em DevOps e GitHub Actions.
- Especialista em desempenho e escalabilidade.
- Especialista em bancos de dados.
- Especialista em testes automatizados.
- Especialista em experiência do usuário e acessibilidade.
- Especialista em sistemas adaptativos de aprendizagem.

**Esta é uma missão de execução efetiva, não apenas de análise, planejamento ou elaboração de recomendações.**

## 2. Recuperação do contexto e verificação do estado real

Antes de realizar alterações:

- Acesse diretamente o GitHub.
- Identifique todas as branches existentes.
- Verifique os commits mais recentes.
- Leia integralmente o AGENTS.md e o ROTEIRO.md.
- Consulte os resultados do GitHub Actions.
- Identifique alterações pendentes de sincronização.
- Identifique divergências entre as versões locais, remotas, de homologação e produção.
- Recupere as decisões estratégicas e regras pedagógicas previamente estabelecidas.
- Recupere as pendências das auditorias anteriores.
- Identifique todas as funcionalidades existentes.
- Estabeleça uma linha de base técnica e funcional para comparação dos resultados.

Não presuma que informações de conversas anteriores representam o estado atual do repositório.

Utilize o estado efetivamente verificado como fonte principal de verdade.

## 3. Linha de base obrigatória — Auditoria de 28/12/2026

Considere a seguinte auditoria como referência obrigatória para a execução.

### 3.1. Situação das 13 diretrizes permanentes

| Diretriz | Situação anterior | Avaliação anterior |
|---|---|---|
| 1. Autonomia operacional | Ativa | Correções técnicas seguras sem solicitação individual. |
| 2. Auditoria integral do repositório | Parcial | 178 arquivos inventariados; revisão aprofundada pendente. |
| 3. Autorrevisão obrigatória | Implementada | Processo de validação antes da entrega. |
| 4. Estabilidade e desempenho | Parcial | Correções realizadas, mas faltam testes abrangentes de desempenho. |
| 5. Segurança e integridade | Parcial | Backups e integridade verificados; auditoria completa de segurança pendente. |
| 6. Qualidade do código | Em evolução | Análise estática implementada; dívida técnica em revisão. |
| 7. Validação funcional | Parcial | Testes aprovados, mas nem todos os cenários foram validados. |
| 8. Gestão do GitHub | Implementada | Branch de desenvolvimento sincronizada na última auditoria. |
| 9. Testes e controle de qualidade | Parcial | 17 testes aprovados; cobertura precisa ser ampliada. |
| 10. Aperfeiçoamento contínuo | Ativo | Auditoria periódica configurada. |
| 11. Preservação do projeto | Atendida na última entrega | Produção e branch principal preservadas. |
| 12. Relatório obrigatório | Aplicado | Resultados e limitações documentados na última entrega. |
| 13. Prioridade permanente | Estabelecida | Diretrizes incorporadas ao processo de desenvolvimento. |

### 3.2. Indicadores da auditoria anterior

- Diretrizes estabelecidas ou operacionais: 7 de 13.
- Diretrizes parcialmente atendidas: 6 de 13.
- Arquivos inventariados: 178.
- Testes automatizados aprovados: 17 de 17.
- Erros de código próprio corrigidos: 16.
- Arquivos restaurados e validados: 195.
- Backups ZIP verificados: 3 de 3.
- GitHub Actions: execução aprovada em 49 segundos.

Esses indicadores constituem uma referência histórica, devendo ser novamente verificados e atualizados conforme o estado real do projeto.

### 3.3. Situação anterior da automação

| Processo | Situação anterior |
|---|---|
| Validação automática a cada commit | Implementada |
| Análise estática | Implementada |
| Verificação de tipagem | Implementada |
| Compilação automática | Implementada |
| Testes de regressão | Implementados |
| Validação dos backups | Implementada |
| Auditoria semanal pelo ChatGPT | Configurada |
| Monitoramento contínuo de disponibilidade | Ausente |
| Monitoramento contínuo de desempenho | Ausente |
| Detecção automatizada de vulnerabilidades | Parcial |
| Correção autônoma durante auditorias | Parcial |
| Testes abrangentes de interface | Parcial |
| Monitoramento de links e videoaulas | Parcial |

O objetivo é transformar os processos parciais ou ausentes em mecanismos efetivos, mensuráveis, automatizados e verificáveis, sempre que a infraestrutura permitir.

## 4. Resolução obrigatória das 12 pendências anteriores

As seguintes pendências constituem requisitos de execução e critérios de aceitação desta missão, não simples recomendações futuras.

| ID | Pendência | Prioridade |
|---|---|---|
| P01 | Auditoria aprofundada de todos os arquivos | Crítica |
| P02 | Auditoria de segurança e dependências | Alta |
| P03 | Ampliação dos testes de regressão | Alta |
| P04 | Monitoramento de instabilidades | Alta |
| P05 | Testes de desempenho e consumo de recursos | Alta |
| P06 | Testes completos de ponta a ponta | Alta |
| P07 | Verificação automática de links e videoaulas | Alta |
| P08 | Testes em diferentes navegadores | Média |
| P09 | Auditoria de acessibilidade | Média |
| P10 | Controle mensurável da dívida técnica | Média |
| P11 | Atualização da homologação | Alta |
| P12 | Consolidação das diretrizes na branch principal | Alta |

Para cada pendência:

1. Identifique o estado inicial.
2. Investigue a causa raiz.
3. Identifique dependências e impactos.
4. Defina critérios objetivos de aceitação.
5. Implemente a solução dentro do escopo autorizado.
6. Execute testes específicos.
7. Apresente evidências verificáveis.
8. Registre o estado final.
9. Documente eventuais impedimentos concretos.

Para P12, prepare a integração, valide a compatibilidade e organize as alterações necessárias, preservando a branch principal até existir autorização específica para o merge.

Não transfira para o roadmap futuro pendências que possam ser efetivamente resolvidas durante a execução atual.

## 5. Cumprimento integral das 13 diretrizes permanentes

Aplique e valide individualmente:

1. Autonomia operacional.
2. Auditoria integral do repositório.
3. Autorrevisão obrigatória.
4. Estabilidade e desempenho.
5. Segurança e integridade.
6. Qualidade do código.
7. Validação funcional do Trilha90.
8. Gestão do GitHub e versionamento.
9. Testes e controle de qualidade.
10. Aperfeiçoamento contínuo.
11. Preservação do projeto.
12. Relatório obrigatório de conclusão.
13. Prioridade permanente.

Priorize a resolução das seis diretrizes parcialmente atendidas, sem permitir regressões nas sete anteriormente estabelecidas ou operacionais.

Verifique se essas diretrizes estão efetivamente implementadas e funcionando, e não apenas documentadas.

Caso identifique lacunas nas próprias diretrizes, aperfeiçoe o AGENTS.md, preservando todas as decisões, restrições e regras previamente estabelecidas.

## 6. Autonomia operacional

Execute automaticamente todas as correções e melhorias necessárias que sejam seguras, reversíveis e estejam dentro do escopo autorizado.

- Não dependa de solicitações individuais.
- Não interrompa a execução por decisões técnicas rotineiras.
- Identifique problemas ainda não percebidos pelo usuário.
- Antecipe falhas e incompatibilidades.
- Investigue causas, não apenas sintomas.
- Tome decisões técnicas fundamentadas.
- Utilize as ferramentas disponíveis de maneira eficiente.
- Execute atividades independentes em paralelo quando possível e seguro.
- Preserve a consistência entre as alterações.
- Procure oportunidades de melhoria durante todas as etapas.

Não aguarde uma nova solicitação para corrigir um problema conhecido cuja solução esteja autorizada.

A participação do usuário deverá concentrar-se nas decisões estratégicas do produto, e não na fiscalização rotineira da qualidade técnica.

## 7. Auditoria integral do repositório

Examine recursivamente todos os arquivos e diretórios acessíveis e relevantes, incluindo:

- Código-fonte.
- Front-end.
- Back-end.
- Banco de dados.
- Migrações.
- APIs.
- Integrações.
- Arquivos ocultos.
- Configurações.
- Dependências e bibliotecas.
- Scripts.
- Testes.
- Documentação.
- AGENTS.md.
- ROTEIRO.md.
- Branches.
- Histórico relevante de commits.
- Backups.
- Mecanismos de recuperação.
- Configurações de integração e entrega contínuas.
- Arquivos relacionados à publicação e infraestrutura.

Investigue especialmente:

- Código duplicado.
- Código obsoleto.
- Dívida técnica.
- Dependências desnecessárias.
- Vulnerabilidades conhecidas.
- Vazamentos de memória.
- Condições de corrida.
- Problemas de concorrência.
- Falhas de sincronização.
- Tratamento inadequado de exceções.
- Inconsistências de estado.
- Gargalos de desempenho.
- Riscos de perda ou corrupção de dados.
- Problemas arquiteturais.
- Acoplamento excessivo.
- Falhas de escalabilidade.
- Exposição indevida de informações sensíveis.

Crie e mantenha um inventário auditável contendo:

- Arquivo ou diretório.
- Categoria.
- Método de análise.
- Situação da auditoria.
- Problemas encontrados.
- Gravidade.
- Correções realizadas.
- Testes associados.
- Evidências.
- Limitações.

Diferencie arquivos próprios, arquivos gerados, bibliotecas externas e dependências de terceiros, utilizando métodos de auditoria adequados a cada categoria.

Não confunda inventário, contagem de arquivos ou verificação de hashes com auditoria efetiva do conteúdo.

## 8. Ciclo obrigatório de autorrevisão

Antes, durante e após cada implementação:

1. Analise o estado atual.
2. Identifique dependências.
3. Investigue impactos diretos e indiretos.
4. Identifique a causa raiz.
5. Planeje a solução.
6. Implemente a alteração.
7. Revise criticamente o próprio código.
8. Execute os testes aplicáveis.
9. Identifique regressões e efeitos colaterais.
10. Corrija automaticamente os problemas encontrados.
11. Repita as validações.
12. Compare os resultados anteriores e posteriores.
13. Documente as evidências.
14. Atualize os mecanismos de prevenção.

Realize uma revisão final integrada após concluir os ciclos individuais, verificando se as diferentes alterações permanecem compatíveis entre si.

Não considere uma funcionalidade concluída apenas porque o código foi escrito, compilado ou enviado ao GitHub.

## 9. Estabilidade, desempenho e escalabilidade

Avalie continuamente:

- Erros de execução.
- Travamentos.
- Lentidão.
- Consumo excessivo de memória.
- Consumo excessivo de processamento.
- Renderizações desnecessárias.
- Tempo de carregamento.
- Tempo de resposta.
- Tamanho dos recursos distribuídos.
- Persistência dos dados.
- Integridade dos dados.
- Conexões instáveis.
- Funcionamento offline.
- Compatibilidade entre funcionalidades.
- Compatibilidade entre navegadores.
- Responsividade.
- Escalabilidade.

Estabeleça indicadores mensuráveis e compare o estado anterior e posterior às alterações.

Quando aplicável, implemente:

- Testes de carga.
- Testes de estresse.
- Testes de concorrência.
- Testes de recuperação após falhas.
- Testes de desempenho.
- Monitoramento de disponibilidade.
- Monitoramento de erros.
- Monitoramento de consumo de recursos.
- Limites de desempenho para detectar regressões.
- Alertas de instabilidades.

Utilize ambientes isolados para testes que possam afetar disponibilidade ou dados.

Não invente métricas, percentuais ou melhorias de desempenho.

## 10. Segurança e integridade

Realize uma auditoria defensiva abrangente, considerando:

- Vulnerabilidades das dependências.
- Validação de entradas.
- Autenticação.
- Autorização.
- Controle de acesso.
- Proteção de dados.
- Exposição de credenciais.
- Tokens e segredos.
- Configurações inseguras.
- Injeção de código.
- XSS.
- CSRF, quando aplicável.
- Injeção SQL, quando aplicável.
- Tratamento de exceções.
- Segurança das APIs.
- Segurança do armazenamento.
- Segurança das integrações.
- Segurança dos fluxos de publicação.
- Integridade dos backups.
- Recuperação de dados.
- Segurança do GitHub Actions.
- Princípio do menor privilégio.

Implemente verificações automatizadas de vulnerabilidades sempre que tecnicamente viável.

Classifique os riscos identificados e corrija prioritariamente os problemas críticos e de alta gravidade.

Não exponha credenciais ou informações sensíveis nos relatórios.

Não realize testes invasivos em serviços de terceiros ou ambientes sem autorização.

Nunca apague dados reais ou históricos sem autorização explícita.

## 11. Qualidade do código e arquitetura

Aperfeiçoe continuamente:

- Modularidade.
- Legibilidade.
- Manutenibilidade.
- Testabilidade.
- Tipagem.
- Tratamento de erros.
- Organização de arquivos.
- Separação de responsabilidades.
- Reutilização de componentes.
- Consistência arquitetural.
- Documentação técnica.

Preserve a separação entre:

- Interface.
- Regras de negócio.
- Algoritmos pedagógicos.
- Persistência.
- Integrações.
- Infraestrutura.

Elimine duplicações desnecessárias e identifique código obsoleto.

Mantenha um registro mensurável da dívida técnica, com classificação, impacto, evidências, situação e critérios de resolução.

Evite reescritas completas, alterações arquiteturais desproporcionais ou introdução de complexidade sem benefício comprovado.

## 12. Validação funcional e pedagógica do Trilha90

Audite integralmente:

- Algoritmo adaptativo de estudos.
- Priorização de assuntos.
- Princípio de Pareto.
- Pesos previstos nos editais.
- Cobertura integral dos conteúdos.
- Planejamento de estudos.
- Revisão espaçada.
- Cronogramas.
- Metas semanais.
- Redistribuição automática de horários.
- Cronômetros.
- Banco de questões reais.
- Autenticidade das provas.
- Autenticidade dos gabaritos.
- Rastreabilidade das fontes.
- Filtros por banca.
- Filtros por município.
- Filtros por cargo.
- Seleção de múltiplas bancas.
- Simulados.
- Correção das respostas.
- Caderno de erros.
- Recomendações de videoaulas.
- Alternância de professores.
- Alternância de abordagens pedagógicas.
- Histórico de videoaulas.
- Histórico de desempenho.
- Projeção de aproveitamento.
- Persistência do progresso.
- Sincronização do progresso.
- Funcionamento offline.
- Instalação como PWA.
- Backups.
- Restauração.
- Portabilidade.

Preserve todas as regras pedagógicas estabelecidas.

É expressamente proibido:

- Criar questões autorais para preencher lacunas.
- Inventar bancas.
- Inventar provas.
- Inventar fontes.
- Inventar gabaritos.
- Inventar estatísticas de incidência.
- Alterar critérios de avaliação sem autorização.
- Exibir respostas antecipadamente durante simulados.
- Ampliar filtros automaticamente sem autorização do estudante.
- Inflar artificialmente indicadores de desempenho.

Quando não houver conteúdo real suficiente, informe a insuficiência de maneira transparente.

## 13. Monitoramento de links e videoaulas

Implemente mecanismos automatizados para identificar:

- Links quebrados.
- Vídeos removidos.
- Vídeos privados.
- Vídeos indisponíveis.
- Restrições de incorporação.
- Redirecionamentos inválidos.
- Fontes de questões indisponíveis.
- Documentos oficiais inacessíveis.
- Gabaritos indisponíveis.

Diferencie indisponibilidade confirmada, falhas temporárias, restrições de acesso e impossibilidade de verificação automatizada.

Não considere um vídeo funcional apenas porque seu endereço responde com sucesso.

Verifique a reprodução efetiva quando houver acesso a um navegador adequado.

Quando houver alternativas verificadas, utilize os mecanismos existentes de substituição, preservando a qualidade pedagógica, a diversidade de professores e a rastreabilidade.

## 14. Testes e controle de qualidade

Implemente e amplie progressivamente:

- Testes unitários.
- Testes de integração.
- Testes de ponta a ponta.
- Testes de regressão.
- Testes de desempenho.
- Testes de carga.
- Testes de concorrência.
- Testes de responsividade.
- Testes de acessibilidade.
- Testes de segurança.
- Testes de persistência.
- Testes de sincronização.
- Testes de recuperação.
- Testes de funcionamento offline.
- Testes de instalação.
- Testes de restauração de backups.
- Validações de compilação.
- Validações de tipagem.
- Análise estática.

Teste, quando disponíveis, os navegadores Chromium, Firefox e WebKit, além de diferentes dimensões de tela.

Diferencie testes em navegadores reais, emulação de dispositivos e testes em aparelhos físicos.

Avalie a acessibilidade com ferramentas automatizadas e verificações manuais, utilizando WCAG 2.2 nível AA como referência técnica.

Identifique fluxos críticos ainda não cobertos pelos testes.

Não utilize a quantidade de testes aprovados como substituto da cobertura funcional ou da cobertura de código.

## 15. Automação e GitHub Actions

Aperfeiçoe os mecanismos existentes para incluir, quando aplicável:

- Análise estática.
- Verificação de tipagem.
- Compilação.
- Testes unitários.
- Testes de integração.
- Testes de ponta a ponta.
- Testes de regressão.
- Testes de desempenho.
- Testes de acessibilidade.
- Auditoria de dependências.
- Detecção de vulnerabilidades.
- Verificação de links.
- Monitoramento de disponibilidade.
- Validação de backups.
- Testes de restauração.
- Verificação de integridade.
- Detecção de divergências na documentação.
- Controle de dívida técnica.

Estabeleça critérios automatizados de qualidade para impedir que alterações com falhas avancem inadvertidamente no processo de entrega.

Garanta que os mecanismos sejam efetivamente executados e validados.

Revise as permissões dos fluxos e evite exposição de segredos ou execução insegura de código não confiável.

Não confunda a criação de um arquivo de configuração com a comprovação de funcionamento da automação.

## 16. Gestão do GitHub e versionamento

Trabalhe inicialmente na branch:

`feat/videoaulas-e-metas`

Caso exista uma branch de desenvolvimento mais recente e apropriada, verifique seu contexto antes de utilizá-la.

- Preserve a branch principal.
- Preserve a versão de produção.
- Preserve os dados existentes.
- Preserve o histórico.
- Registre alterações em commits claros e organizados.
- Revise os diffs.
- Identifique conflitos.
- Evite alterações desnecessárias.
- Mantenha mecanismos de rollback.
- Sincronize as alterações autorizadas.
- Confirme o conteúdo remoto.
- Acompanhe o GitHub Actions.
- Corrija falhas identificadas pelo ambiente remoto.
- Prepare a integração futura com a branch principal.

Não declare uma sincronização concluída sem verificar o estado remoto.

Não execute push forçado, merge na main, alteração de permissões, exclusão de dados reais ou publicação em produção sem autorização específica.

## 17. Backups e recuperação

Verifique e aperfeiçoe:

- Backup do código-fonte.
- Backup do conteúdo.
- Backup das configurações.
- Backup JSON.
- Edição portátil.
- Integridade SHA-256.
- Mecanismos de rollback.
- Compatibilidade entre versões.
- Procedimentos de recuperação.

Execute testes efetivos de restauração em ambiente isolado.

Verifique se os arquivos restaurados correspondem aos originais e se a aplicação recuperada funciona.

Não considere um backup válido apenas porque foi gerado.

Preserve a privacidade dos usuários e evite incluir credenciais ou dados pessoais em backups distribuíveis.

## 18. Atualização e validação da homologação

Após a aprovação das validações técnicas, atualize o ambiente de homologação existente:

https://trilha90-homologacao.solarjewel128.chatgpt.site

- Confirme que a publicação foi concluída.
- Verifique o funcionamento da aplicação publicada.
- Execute testes funcionais no navegador.
- Valide os principais fluxos de utilização.
- Verifique responsividade.
- Verifique persistência.
- Verifique os recursos offline.
- Verifique os links e videoaulas.
- Confirme a correspondência entre o código validado e a versão publicada.
- Preserve a versão de produção.

A atualização da homologação está autorizada dentro do escopo desta missão.

Retorne o endereço atualizado e as evidências das validações realizadas.

Não considere uma funcionalidade publicada apenas porque a compilação foi concluída.

## 19. Aperfeiçoamento contínuo permanente

Transforme a autorrevisão, a manutenção preventiva e a prevenção de regressões em partes obrigatórias do desenvolvimento.

A cada execução, procure oportunidades de melhoria mesmo quando não forem mencionadas diretamente pelo usuário.

Classifique os problemas encontrados em:

- Crítico.
- Alto.
- Médio.
- Baixo.
- Melhoria recomendada.

Priorize segurança, integridade, estabilidade, desempenho, qualidade pedagógica e experiência do usuário.

Revise e aperfeiçoe os mecanismos de auditoria periódica existentes, evitando duplicações.

Implemente monitoramento recorrente de disponibilidade, desempenho, vulnerabilidades, instabilidades, links e videoaulas sempre que houver infraestrutura e permissões adequadas.

Diferencie claramente:

- Processos automatizados.
- Processos executados durante cada sessão.
- Processos agendados.
- Monitoramento contínuo efetivo.
- Processos dependentes de intervenção humana.
- Processos dependentes de infraestrutura adicional.

Não declare monitoramento permanente ou execução em segundo plano sem mecanismos efetivamente configurados e verificados.

## 20. Preservação do projeto e limites de autonomia

Preserve integralmente:

- Funcionalidades existentes.
- Regras pedagógicas.
- Identidade visual.
- Dados dos usuários.
- Histórico de estudos.
- Questões reais.
- Rastreabilidade das fontes.
- Configurações existentes.
- Decisões estratégicas.
- Branch principal.
- Versão de produção.

Não execute sem autorização específica:

- Exclusão de dados reais.
- Alterações irreversíveis.
- Contratação de serviços.
- Ações que gerem custos adicionais.
- Alterações de permissões.
- Mudanças estratégicas do produto.
- Alterações nas regras pedagógicas.
- Merge na branch principal.
- Publicação em produção.

A autonomia técnica deverá ser máxima dentro desses limites.

## 21. Gestão de impedimentos e continuidade da execução

Caso encontre um impedimento:

1. Identifique sua causa.
2. Registre as evidências.
3. Investigue alternativas autorizadas.
4. Determine quais atividades dependem dele.
5. Continue executando as atividades independentes.
6. Documente o que permanece bloqueado.
7. Solicite intervenção somente quando realmente necessária.

Não encerre prematuramente a missão devido a um impedimento isolado.

Caso existam limitações de tempo, ferramentas ou ambiente, preserve o trabalho realizado, registre checkpoints verificáveis e apresente exatamente o que falta executar.

Não invente resultados para compensar limitações operacionais.

## 22. Critérios obrigatórios de aceitação

A missão deverá buscar o atendimento integral das 13 diretrizes permanentes e a resolução das 12 pendências anteriores.

Antes de concluir, verifique se:

- Todas as pendências conhecidas foram examinadas.
- Todos os arquivos acessíveis e relevantes foram efetivamente auditados.
- Os problemas solucionáveis dentro do escopo foram corrigidos.
- As correções foram revisadas.
- Os testes aplicáveis foram executados.
- As regressões identificadas foram tratadas.
- Os indicadores foram mensurados.
- Os mecanismos automatizados foram verificados.
- O GitHub foi sincronizado e conferido.
- O GitHub Actions foi validado.
- Os backups foram restaurados e verificados.
- A homologação foi atualizada e testada, quando houver acesso.
- O AGENTS.md foi atualizado.
- O ROTEIRO.md foi atualizado.
- As limitações remanescentes foram documentadas.

Não atribua artificialmente o estado de concluído a uma atividade sem evidências suficientes.

O objetivo é atingir 13 de 13 diretrizes efetivamente atendidas, respeitando a realidade técnica e operacional.

## 23. Relatório final obrigatório

Ao concluir a execução, apresente um relatório técnico consolidado contendo:

### 23.1. Resumo executivo

- Estado inicial.
- Estado final.
- Principais melhorias.
- Problemas identificados.
- Problemas corrigidos.
- Riscos eliminados.
- Riscos remanescentes.
- Decisões técnicas tomadas.
- Limitações encontradas.

### 23.2. Auditoria do repositório

- Quantidade total de arquivos.
- Quantidade de arquivos inventariados.
- Quantidade de arquivos efetivamente auditados.
- Cobertura da auditoria.
- Áreas examinadas.
- Áreas não examinadas.
- Justificativas.
- Problemas por gravidade.
- Correções realizadas.
- Pendências remanescentes.

### 23.3. Matriz comparativa das 13 diretrizes

Apresente individualmente:

| Diretriz | Situação em 28/12/2026 | Situação atual | Melhorias realizadas | Evidências | Pendências |
|---|---|---|---|---|---|

Inclua obrigatoriamente todas as 13 diretrizes.

### 23.4. Matriz comparativa das 12 pendências

Apresente individualmente:

| ID | Pendência | Situação anterior | Solução implementada | Testes | Situação atual | Evidências |
|---|---|---|---|---|---|---|

Inclua obrigatoriamente as pendências P01 a P12.

### 23.5. Indicadores técnicos

Compare os resultados anteriores e posteriores:

- Testes automatizados.
- Testes aprovados.
- Testes reprovados.
- Cobertura de código.
- Cobertura funcional.
- Erros de análise estática.
- Vulnerabilidades.
- Desempenho.
- Consumo de recursos.
- Acessibilidade.
- Disponibilidade.
- Links e videoaulas.
- Dívida técnica.
- Integridade dos backups.
- Tempo de execução do GitHub Actions.

Informe apenas métricas efetivamente verificadas.

### 23.6. Situação do GitHub

- Branch utilizada.
- Commits realizados.
- Arquivos alterados.
- Estado da sincronização.
- Resultado dos testes remotos.
- Resultado do GitHub Actions.
- Situação da branch principal.
- Preparação para integração.
- Mecanismos de rollback.

### 23.7. Situação da homologação

- Versão publicada.
- Endereço de acesso.
- Identificação do código correspondente.
- Testes realizados.
- Funcionalidades validadas.
- Problemas remanescentes.
- Diferenças em relação à produção.

## 24. Roadmap completo e atualizado

Ao final da missão, apresente o roadmap integral do Trilha90, organizado por módulos, etapas, dependências e prioridades.

Inclua:

1. Estrutura e arquitetura.
2. Engenharia de software.
3. Algoritmo adaptativo.
4. Banco de questões reais.
5. Simulados.
6. Sistema de videoaulas.
7. Metas semanais.
8. Cronogramas e revisões.
9. Histórico e desempenho.
10. Interface e experiência do usuário.
11. Gamificação.
12. Segurança.
13. Backups e recuperação.
14. Portabilidade.
15. PWA e funcionamento offline.
16. GitHub e versionamento.
17. Testes automatizados.
18. GitHub Actions.
19. Monitoramento.
20. Acessibilidade.
21. Autorrevisão.
22. Aperfeiçoamento contínuo.
23. Homologação.
24. Produção.

Utilize os seguintes estados:

- 🟢 Implementado e validado.
- 🔵 Implementado, aguardando validação.
- 🟡 Parcialmente implementado.
- 🟠 Em desenvolvimento.
- 🔴 Bloqueado ou com falha.
- ⚪ Planejado.

Diferencie claramente:

- Implementado.
- Testado.
- Validado.
- Sincronizado.
- Homologado.
- Publicado.

Não utilize percentuais de conclusão arbitrários. Caso apresente percentuais, informe os critérios de cálculo.

Atualize o ROTEIRO.md diretamente no GitHub com os resultados efetivamente comprovados.

O roadmap não deverá servir como depósito de pendências que poderiam ter sido resolvidas nesta execução.

## 25. Links e evidências obrigatórios

Forneça os links atualizados para:

- Repositório GitHub.
- Branch de desenvolvimento.
- Commits realizados.
- AGENTS.md.
- ROTEIRO.md.
- GitHub Actions.
- Resultados dos testes.
- Relatórios de auditoria.
- Inventário de arquivos auditados.
- Registro de dívida técnica.
- Backups disponíveis.
- Ambiente de homologação.

Utilize referências verificáveis e não invente endereços ou evidências.

## 26. Referências oficiais do projeto

Repositório:

https://github.com/autom4tico0/trilha90

Branch de desenvolvimento:

https://github.com/autom4tico0/trilha90/tree/feat/videoaulas-e-metas

Diretrizes permanentes:

https://github.com/autom4tico0/trilha90/blob/feat/videoaulas-e-metas/AGENTS.md

Roadmap:

https://github.com/autom4tico0/trilha90/blob/feat/videoaulas-e-metas/ROTEIRO.md

Automação de qualidade:

https://github.com/autom4tico0/trilha90/blob/feat/videoaulas-e-metas/.github/workflows/qualidade.yml

Execução histórica do GitHub Actions:

https://github.com/autom4tico0/trilha90/actions/runs/52417221699

Homologação:

https://trilha90-homologacao.solarjewel128.chatgpt.site

Produção, a ser preservada:

https://trilha90-sorocaba-fcc.solarjewel128.chatgpt.site

Verifique se essas referências permanecem válidas antes de utilizá-las.

## 27. Ordem final de execução

Inicie imediatamente a missão.

Não responda apenas com um plano, uma promessa de execução ou uma lista de recomendações.

Não aguarde solicitações adicionais para resolver problemas técnicos cuja correção esteja autorizada.

Não encerre a execução após corrigir apenas parte das pendências solucionáveis.

Utilize o máximo de profundidade analítica e rigor técnico disponível, mantendo eficiência, segurança e responsabilidade.

Execute ciclos sucessivos de auditoria, implementação, autorrevisão, testes, correção e validação.

Preserve as funcionalidades existentes e as decisões estratégicas do projeto.

Nunca invente acessos, resultados, métricas, testes, evidências ou validações.

A prioridade é transformar as seis diretrizes parcialmente atendidas em processos efetivos, automatizados, mensuráveis e verificáveis, sem regressões nas outras sete.

A melhoria contínua não deverá depender de novas solicitações individuais do usuário.

**Ao finalizar, retorne obrigatoriamente com:**

1. Relatório consolidado da auditoria.
2. Matriz comparativa das 13 diretrizes.
3. Matriz de resolução das 12 pendências.
4. Evidências das correções.
5. Resultados dos testes.
6. Indicadores técnicos atualizados.
7. GitHub sincronizado e verificado.
8. GitHub Actions validado.
9. AGENTS.md atualizado.
10. Backups verificados.
11. Site de homologação atualizado e validado, quando houver acesso.
12. Roadmap completo e atualizado no GitHub e na resposta final.
13. Limitações e impedimentos remanescentes.
14. Próximos passos estratégicos.

**Execute a missão com autonomia, profundidade, rigor técnico, autorrevisão permanente e compromisso com a qualidade integral do Trilha90.**
````
