# Trilha90 — Roadmap oficial unificado

## ESTAMOS AQUI — painel de acompanhamento

| Campo | Registro |
|---|---|
| Missão ativa | OR01 · M01 M02 M16 M17 M18 M19 M21 M22 · orquestração e comprovação de execuções |
| Ponto preservado da missão original | **M06 · S04/S13 · P07 · P07.03 — reprodução efetiva do player** |
| Estado atual de P07 | 🟠 Em desenvolvimento, pausada durante OR01 |
| Última atividade técnica concluída | OR01 · implementação publicada e árvore idêntica à validação local. 61 testes aprovados, nove jornadas e cópias conferidas. Ver [auditoria](AUDITORIA.md) |
| Última atividade de gestão | OR01 integrada à rotina semanal. Agenda mantida e atualização relida em 30/12 |
| Próxima atividade | OR01 · verificar modelo e nível por execução em ambiente com metadados nativos, incluindo o retorno ao agente de origem. Preservar P07.03 e P07.04 |
| Bloqueios | OR01 sem telemetria vinculada ao modelo e nível de cada execução. Não recomendar redução do principal. Reprodução sem comprovação; erros de rede/certificado nos ensaios; HML exige login; nove tópicos de Auditor sem indicação; main/produção condicionadas à autorização específica |
| Último commit técnico validado | [7aa2924](https://github.com/autom4tico0/trilha90/commit/7aa29245cba4797fe637a29286879d561d38e9a0) · CI aprovado na branch de desenvolvimento |
| Estado do Actions | [OR01 técnica aprovada](https://github.com/autom4tico0/trilha90/actions/runs/52774672177). Links omitidos no push. Conferir o SHA da atualização documental nas [execuções da branch](https://github.com/autom4tico0/trilha90/actions/workflows/qualidade.yml?query=branch%3Afeat%2Fvideoaulas-e-metas) |
| Homologação | [v3 privada ativa](https://trilha90-homologacao.solarjewel128.chatgpt.site), revisão 9f0dc44, publicação confirmada anteriormente; pendente aceite após login |
| Produção e main | v4 preservada, revisão 93740df; main 7319e880fe23711dc26299f217f964e6b16cd341 |
| Última atualização | 2026-12-30 11:58 -0300 (São Paulo) |

Este é o único registro ativo de planejamento e estados. A Parte A contém o status por módulo; a Parte B contém o status por pendência e subatividade de execução. Módulos e diretrizes representam escopos abrangentes e podem permanecer parciais mesmo com uma pendência validada. As seções S e as listas C/E são índices de requisitos e condições, sem um segundo status independente. O histórico dos ciclos, o texto integral original e os resultados estão em [AUDITORIA.md](AUDITORIA.md); regras permanentes em [AGENTS.md](AGENTS.md).

**Estados** — 🟢 Implementado e validado · 🔵 Implementado, aguardando validação · 🟡 Parcialmente implementado · 🟠 Em desenvolvimento · 🔴 Bloqueado ou com falha · ⚪ Planejado.

Prioridade A: integridade/liberação; B: ampliação; C: decisão de produto. Para P01–P12, preservam-se as prioridades originais Crítica/Alta/Média. Data de revisão para todas as linhas deste checkpoint: 2026-12-29 15:20 -0300. Evidência comum: registro técnico de 29/12/2026 em AUDITORIA.md e CI do SHA b5d44d8; testes complementares locais têm escopo próprio. Atualizar cada linha afetada por revisão com evidência, dependência, próxima ação e data; manter histórico na auditoria. Os IDs nunca devem ser reutilizados.

## Parte A — Desenvolvimento e evolução

### Matriz dos 24 módulos

| ID | Módulo | Estado | Prioridade | Pendências relacionadas | Implementação/evidência | Aceite e próxima ação |
|---|---|---|---|---|---|---|
| M01 | 1 Estrutura e arquitetura | 🟢 | B | P01 P02 P06 | Worker, D1 temporário e edição portátil compilados | Manter contratos; revisar camadas e dependências |
| M02 | 2 Engenharia de software | 🟢 | A | P01 P02 P03 P10 | Lint, tipos, lockfile e build aprovados no CI | D15; resolver avisos sem quebrar cópias |
| M03 | 3 Algoritmo adaptativo | 🟡 | B | P03 P05 P06 | Pareto, pesos, recuperação e distribuição em ensaios sintéticos | Medir aprendizagem com amostra válida; sem incidências inventadas |
| M04 | 4 Banco de questões reais | 🟡 | A | P01 P06 P07 | 150 referências Vunesp; 300 itens antigos apenas no histórico | Validar procedência, gabarito definitivo, elegibilidade, uso e ampliar FCC |
| M05 | 5 Simulados | 🟡 | A | P03 P06 P07 | 153 cenários sintéticos dos três cadernos; proteção contra pistas | FCC 25 gerais peso 1 + 25 específicas peso 2 em 3h, sem ampliar filtros |
| M06 | 6 Sistema de videoaulas | 🟠 | A | P03 P06 P07 P08 P09 | 324 metadados; indicação, troca e tratamento de falha | P07.03 e P07.04; reprodução e navegação sem violar regra da prova; nove tópicos Auditor |
| M07 | 7 Metas semanais | 🟢 | B | P03 P05 P06 | 21.183 distribuições, 40h/20h e descanso | Conservar histórico e limites diários |
| M08 | 8 Cronogramas e revisões | 🟢 | B | P03 P05 P06 | 252 agendas e 6.258 dias; ensaio de 25 mil tentativas | Repetir medidas comparáveis; preservar prazo e saldo |
| M09 | 9 Histórico e desempenho | 🟡 | A | P02 P03 P06 | Arquivamento e reinclusão; D1 temporário com duas identidades | Validar contas e aparelhos reais autorizados; projeção como treino |
| M10 | 10 Interface e experiência | 🟢 | B | P06 P08 P09 | 12 jornadas HTTP local; teclado e tema | Repetir em dispositivo físico e sessão hospedada |
| M11 | 11 Gamificação | ⚪ | C | P06 | Proposta sem efeito na nota; IA fora do escopo | Decisão estratégica antes de implementação |
| M12 | 12 Segurança | 🟡 | A | P01 P02 P04 | Zero alertas npm na consulta; entradas e disputa em D1 | Auditoria de autenticação hospedada e revisão transitiva |
| M13 | 13 Backups e recuperação | 🟢 | A | P02 P03 P10 | 202 arquivos restaurados; 3 ZIPs verificados na entrega técnica | Restaurar pacote novo por revisão e testar build recuperado |
| M14 | 14 Portabilidade | 🟢 | B | P03 P06 P11 | 16 arquivos portáteis equivalentes ao pacote HML v3 | Manter isolamento de origens e privacidade |
| M15 | 15 PWA e funcionamento offline | 🟡 | A | P02 P03 P06 P08 | Service Worker ativo e duas recargas sem servidor; sincronização de teste | Instalação física e teste conectado autenticado |
| M16 | 16 GitHub e versionamento | 🟡 | A | P12 | Aplicação, scripts e testes em b5d44d8; CI verde; documentos em atualização | Conferir árvore/commit completo e CI; merge só com autorização |
| M17 | 17 Testes automatizados | 🟢 | A | P03 P05 P06 P08 P09 | 28 testes locais e CI da revisão técnica aprovado | Cobrir sessão hospedada e aparelhos sem dados reais |
| M18 | 18 GitHub Actions | 🟢 | A | P03 P04 P05 P07 P08 P09 P10 P12 | b5d44d8, execução 52457095254 aprovada; etapa links pulada em push | Conferir CI do commit da unificação; links agendados/manuais |
| M19 | 19 Monitoramento | 🟡 | A | P04 P05 P07 | Sondagem, limites de p95, RSS e gzip e revisão semanal | D08; sinal autenticado permitido e medição prolongada |
| M20 | 20 Acessibilidade | 🟡 | A | P06 P08 P09 | 24 análises padrão e 96 complementares sem violações reportadas | Leitor de tela, zoom e toque em aparelho físico |
| M21 | 21 Autorrevisão | 🟢 | A | P01 P03 P10 P12 | 6 falhas reproduzidas e foco corrigido; recuperação testada | Repetir a cada mudança e conferir diff remoto |
| M22 | 22 Aperfeiçoamento contínuo | 🟡 | B | P01 P04 P10 P12 | Tarefa semanal atualizada e ativa; próximo ciclo 04/01/2027 21h31 | Verificar execução e desvios; sem promessa de monitor contínuo |
| M23 | 23 Homologação | 🔵 | A | P06 P07 P09 P11 | v3 privada ativa, prévia/pacote conferidos | Login e jornadas no endereço publicado; retomar após P07 |
| M24 | 24 Produção | 🔴 | A | P11 P12 | v4 ativa e preservada; bloqueio de nova liberação | Homologação aprovada e autorização específica de deploy e merge |

## Parte B — Auditoria, correções e aperfeiçoamento contínuo

### OR01 — Orquestração e verificação de modelos · seção 21.1

| ID | Estado | Prioridade e relação | Evidência e condição de fechamento |
|---|---|---|---|
| OR01 | 🟡 | A · M01 M02 M16 M17 M18 M19 M21 M22 · P01 P03 P12 | Publicado em 7aa2924 e aprovado no CI. Seis delegações observadas, zero trocas comprovadas. Pendente ensaio com dados nativos de origem, destino e nível nas quatro direções. Manter o modelo principal até comprovar os oito passos da seção 21.1. |

### Matriz canônica das 12 pendências

A coluna de vínculos M em Parte A estabelece a relação inversa. As causas, testes, decisões, gravidades e evidências completas de D01–D15 estão em AUDITORIA.md. Todas as P pertencem à S04; as demais seções e diretrizes relacionadas constam na tabela.

| ID | Pendência | Estado | Prioridade | Base e causa | Evidência de implementação/validação | Aceite, dependência e próxima ação | Seções | Diretrizes |
|---|---|---|---|---|---|---|---|---|
| P01 | Auditoria aprofundada de todos os arquivos | 🟡 | Crítica | 178 caminhos; análise semântica desigual | 185 caminhos verificados no ciclo anterior; revisão dirigida; inventário | Aprofundar terceiros e base, registrar método, achados e limites; D01–D15 | S07 S10 S11 | G02 G05 G06 |
| P02 | Segurança e dependências | 🟡 | Alta | 37 alertas iniciais e formato de dados | Zero alertas npm na consulta; validação, D1 descartável e conflitos | Rever dependências transitivas, autenticação hospedada, APIs, segredos e menor privilégio; D01 D04 D09 | S07 S10 S14 S15 | G02 G05 G09 |
| P03 | Ampliação dos testes de regressão | 🟢 | Alta | 17 casos iniciais e 20 na retomada | 28/28 locais; b5d44d8 CI verde; casos de filtros, histórico, cópias e versões | Reexecutar por revisão e adicionar caso para toda nova falha; evidência tests/retomada.mjs | S08 S12 S14 S15 | G03 G07 G09 |
| P04 | Monitoramento de instabilidades | 🟡 | Alta | Sem sinal autenticado contínuo | Sondagem, erros classificados e tarefa semanal ativa | D08: obter sinal de disponibilidade/erros em sessão autorizada; medir sem dados reais | S09 S15 S19 | G04 G09 G10 |
| P05 | Desempenho e consumo de recursos | 🟡 | Alta | Sem série comparável de interface | Cinco séries p95/RSS/CPU/gzip; ensaio 25 mil tentativas | Repetir carga, estresse, latência e memória em ambiente isolado conectado; D03 D15 | S09 S14 S15 | G04 G06 G09 |
| P06 | Testes completos de ponta a ponta | 🟡 | Alta | Cobertura limitada | 9 jornadas padrão; 12 HTTP local; D1 temporário e duas contas fictícias | Testar fluxos críticos hospedados, offline, vídeo e aparelhos; P07 P11 | S12 S14 S18 | G07 G09 |
| P07 | Verificação automática de links e videoaulas | 🟠 | Alta | Player abre sem avanço comprovado; restrições de rede | 358 destinos; 324 metadados; 6 PDFs; 23 restrições; troca testada | P07.01–P07.08. D05 D07 D13; comprovar reprodução e continuidade, sem pistas na prova | S04 S12 S13 S14 S15 S18 S19 | G04 G07 G09 G10 |
| P08 | Testes em diferentes navegadores | 🟢 | Média | Resultados remotos desconhecidos | Três motores × três larguras CI; quatro larguras em ensaio local | Repetir por SHA; aparelhos físicos e sessão real continuam P06/P09 | S09 S14 S15 | G04 G07 G09 |
| P09 | Auditoria de acessibilidade | 🟡 | Média | Foco perdido ao fechar diálogo | Foco restituído; 24 verificações padrão e 96 locais axe | D06 D12; leitor de tela, zoom, toque e WCAG 2.2 AA; sem atestado integral | S11 S14 S18 | G06 G07 G09 |
| P10 | Controle mensurável da dívida técnica | 🟢 | Média | Oito registros anteriores | 15 itens D01–D15 com evidência, impacto, gravidade e aceite | Manter AUDITORIA.md e fechar dívida por impacto; D05–D08 D15 continuam abertos | S07 S11 S15 S19 | G02 G06 G10 G12 |
| P11 | Atualização da homologação | 🔵 | Alta | v2 | v3 publicada, 16 arquivos portáteis equivalentes e prévia testada | P07/P06/P09; validar após login e fluxos reais no endereço publicado | S18 S22 S23 | G07 G08 G11 G12 |
| P12 | Consolidação das diretrizes na branch principal | 🟡 | Alta | Diretrizes só no desenvolvimento | Simulação de integração sem conflitos anterior; main 7319e88 preservada | Reconfirmar ancestralidade, diff, CI e aceite; pedir autorização específica antes do merge | S16 S20 S22 S23 | G08 G11 G13 |

### Subatividades da P07 — ponto de retomada

A reprodução deve respeitar as regras de uso do YouTube e manter a aula oculta durante simulado ativo ou pausado. Não alterar estado de estudante real, não contar minutos em duplicidade, não transformar metadados em alegação de reprodução. Todos os testes de aceitação devem comprovar escopo e contexto. P07.03 é o próximo item da auditoria original. UN01 encerrada em 57f5505. OR01 preserva a retomada em P07.03 e a sequência P07.04–P07.08. Prioridade Alta para as subatividades P07.

| ID | Atividade | Estado | Dependências | Evidências e bloqueios | Critério e próxima ação |
|---|---|---|---|---|---|
| P07.01 | Verificar fontes/PDFs e links | 🟢 | P01 | 6 hashes e 358 destinos no último ensaio | Reexecutar por revisão; classificar HTTP 403 como restrição |
| P07.02 | Metadados e alternativas existentes | 🟢 | P07.01 | 324 metadados e troca de professor testada | Rever título, canal e pertinência quando houver mudança |
| P07.03 | Reprodução efetiva do player | 🟠 | P07.02 | Prévia 0:00, Chromium ERR_EMPTY_RESPONSE e ERR_CERT_AUTHORITY_INVALID; Firefox SEC_ERROR_UNKNOWN_ISSUER | Diagnosticar em navegador adequado; medir contador avançando; corrigir causa no app ou documentar restrição externa |
| P07.04 | Continuidade da aula durante navegação | ⚪ | P07.03 P06 | Player atual pertence ao componente da tela | Validar aula e navegação/cronômetro; fechar ou impedir reforços em prova ativa ou pausada, preservar registro sem dupla contagem |
| P07.05 | Alternativas realmente reproduzíveis | 🟡 | P07.03 | Troca funcional e link direto disponíveis; reprodução não confirmada | Testar abertura direta e outra aula pertinente sem marcar assistida automaticamente |
| P07.06 | Cobertura dos nove tópicos municipais do Auditor | 🟡 | P07.02 | 75 de 84 tópicos com indicação; z2–z5, z7–z11 pendentes | Encontrar e verificar pertinência, fonte, canal e reprodução; não inventar |
| P07.07 | Classificação e monitoramento recorrente | 🟡 | P07.01 P07.03 P04 | Script e tarefa semanal; metadados não comprovam reprodução | Distinguir quebrado, privado, removido, restrito, indisponível e falha transitória; sem remoção automática |
| P07.08 | Aceitação integrada e homologação do vídeo | ⚪ | P07.03 P07.04 P07.05 P07.06 P07.07 | PWA e testes locais anteriores aprovados; HML v3 privada | Rever diff, testar três motores e CI, publicar HML autorizada e validar após login |

### Matriz comparativa das 13 diretrizes

| ID | Diretriz | Estado | 28/12/2026 | Pendências | Seções | Evidência e próximo controle |
|---|---|---|---|---|---|---|
| G01 | Autonomia operacional | 🟢 | Ativa | P03 P10 | S06 S21 | Correções reversíveis e testes; preservar limites |
| G02 | Auditoria integral | 🟡 | Parcial | P01 P02 P10 | S07 S10 S11 | Revisão semântica aprofundada e inventário por método |
| G03 | Autorrevisão obrigatória | 🟢 | Implementada | P03 P06 P10 | S08 S22 | Reprodução de falhas e nova instalação; repetir por diff |
| G04 | Estabilidade e desempenho | 🟡 | Parcial | P04 P05 P08 | S09 S14 | Cinco séries e reconexão; medir uso prolongado |
| G05 | Segurança e integridade | 🟡 | Parcial | P01 P02 | S10 S17 | Auditoria npm, D1 temporário; revisar autenticação e terceiros |
| G06 | Qualidade do código | 🟡 | Em evolução | P01 P05 P09 P10 | S11 | Lint/tipos aprovados; dívida D15 e revisão de base |
| G07 | Validação funcional | 🟡 | Parcial | P03 P06 P07 P08 P09 P11 | S12 S13 S18 | Jornadas locais; reprodução, PWA físico e sessão hospedada |
| G08 | GitHub e versionamento | 🟡 | Implementada | P12 | S15 S16 | CI técnico verde; conferir sincronização da documentação |
| G09 | Testes e controle de qualidade | 🟡 | Parcial | P03 P04 P05 P06 P07 P08 P09 | S14 S15 | 28 casos, 9 jornadas padrão; ampliar rede e equipamentos |
| G10 | Aperfeiçoamento contínuo | 🟡 | Ativo | P04 P07 P10 | S19 | Tarefa semanal ativa e atualizada; verificar ciclo efetivo |
| G11 | Preservação do projeto | 🟢 | Atendida | P11 P12 | S17 S20 | main e produção preservadas; dados reais não usados |
| G12 | Relatório obrigatório | 🟡 | Aplicado | P01 P10 P11 | S23 S24 S25 | Evidências históricas preservadas; relatório final da auditoria permanece aberto |
| G13 | Prioridade permanente | 🟡 | Estabelecida | P10 P12 | S05 S19 S27 | Formalização na branch de desenvolvimento; main depende de autorização |

### Matriz de rastreabilidade das 27 seções da missão original

Todos os requisitos, listas, critérios e restrições específicos de cada seção estão preservados integralmente no registro histórico da missão original em AUDITORIA.md. S01–S27 apontam aos IDs ativos abaixo; o texto da seção constitui o critério normativo completo.

| ID | Seção | Módulos | Pendências | Diretrizes | Critério de verificação |
|---|---|---|---|---|---|
| S01 | Objetivo principal | M01 M12 M21 M22 | P01 P12 | G01 G02 G13 | Auditoria integral e correção efetiva dentro dos limites |
| S02 | Recuperação do contexto e estado real | M16 M18 M23 M24 | P01 P11 P12 | G02 G08 G11 | Branches, diffs, SHA, Actions, HML e produção conferidos por revisão |
| S03 | Linha de base de 28/12/2026 | M17 M18 M19 M21 | P01 P03 P05 P10 | G02 G03 G09 G12 | Comparar indicadores e automações à base registrada |
| S04 | Resolução das 12 pendências | M21 M22 | P01 P02 P03 P04 P05 P06 P07 P08 P09 P10 P11 P12 | G01 G02 G03 G04 G05 G06 G07 G08 G09 G10 G11 G12 G13 | Causa, impacto, solução, teste, evidência, aceite e impedimento por P |
| S05 | Cumprimento das 13 diretrizes | M21 M22 | P10 P12 | G01 G02 G03 G04 G05 G06 G07 G08 G09 G10 G11 G12 G13 | Aplicar e verificar as 13; priorizar as seis originalmente parciais |
| S06 | Autonomia operacional | M21 M22 | P03 P10 | G01 G13 | Corrigir rotineiramente e preservar limites; atividades independentes quando seguro |
| S07 | Auditoria integral do repositório | M01 M02 M04 M12 M16 | P01 P02 P10 | G02 G05 G06 | Inspeção recursiva por categoria e profundidade, inventário auditável |
| S08 | Ciclo obrigatório de autorrevisão | M17 M21 | P03 P06 P10 | G03 G09 | Reprodução, implementação, revisão, teste, comparação e prevenção integradas |
| S09 | Estabilidade, desempenho e escalabilidade | M03 M08 M15 M19 | P04 P05 P08 | G04 G09 | Limites, carga, estresse, concorrência, recuperação, memória e rede isoladas |
| S10 | Segurança e integridade | M09 M12 M13 M15 M18 | P02 P04 | G05 G11 | Auditoria defensiva, autorização, entradas, segredos, APIs, backups e menor privilégio |
| S11 | Qualidade do código e arquitetura | M01 M02 M10 M21 | P01 P09 P10 | G06 | Modularidade, tipagem, manutenção e dívida mensurável sem reescrita desnecessária |
| S12 | Validação funcional e pedagógica | M03 M04 M05 M06 M07 M08 M09 M14 M15 | P03 P06 P07 | G07 G09 | Todos os fluxos pedagógicos, histórico, filtros, fontes, pesos, PWA, etc. conforme texto integral |
| S13 | Monitoramento de links e videoaulas | M04 M06 M19 | P07 | G04 G07 G09 G10 | Classificar falhas; verificar reprodução; alternativas verificadas, diversidade e fontes |
| S14 | Testes e controle de qualidade | M02 M10 M12 M13 M15 M17 M20 | P02 P03 P05 P06 P08 P09 | G07 G09 | Tipos de teste do original, três motores e aparelhos distintos, WCAG 2.2 AA como referência |
| S15 | Automação e GitHub Actions | M17 M18 M19 M22 | P03 P04 P07 P08 P10 P12 | G08 G09 G10 | Qualidade automatizada executada, permissões seguras, integridade e divergências documentais |
| S16 | Gestão do GitHub e versionamento | M16 M18 M24 | P12 | G08 G11 | Branch de trabalho, commits, rollback, CI do SHA e integração preparada; main preservada |
| S17 | Backups e recuperação | M09 M12 M13 M14 | P02 P03 | G05 G11 | Hashes, JSON, ZIPs e restauração funcional em isolamento; privacidade |
| S18 | Atualização e validação da homologação | M06 M10 M15 M23 M24 | P06 P07 P09 P11 | G07 G11 | Deploy confirmado, código correspondente e fluxos hospedados autenticados; produção preservada |
| S19 | Aperfeiçoamento contínuo permanente | M19 M21 M22 | P01 P04 P07 P10 | G01 G10 G13 | Classificar gravidade, revisão recorrente, avaliar monitoramento sem duplicação ou promessas |
| S20 | Preservação e limites de autonomia | M04 M05 M09 M12 M16 M24 | P02 P11 P12 | G01 G11 G13 | Preservar regras, dados, fontes, identidade, histórico e ambientes; autorizações específicas |
| S21 | Gestão de impedimentos | M21 M22 | P04 P07 P11 P12 | G01 G03 G12 | Investigar, registrar bloqueio, seguir trabalhos independentes e comunicar |
| S22 | Critérios obrigatórios de aceitação | M17 M18 M21 M23 | P01 P02 P03 P04 P05 P06 P07 P08 P09 P10 P11 P12 | G01 G02 G03 G04 G05 G06 G07 G08 G09 G10 G11 G12 G13 | Conferir checklist de aceite C01–C15 e evidências, sem encerramento artificial |
| S23 | Relatório final obrigatório | M16 M18 M19 M21 M23 | P01 P10 P11 P12 | G12 | Entregáveis E01–E14 e comparação técnica com métricas efetivas |
| S24 | Roadmap completo e atualizado | M01 M02 M03 M04 M05 M06 M07 M08 M09 M10 M11 M12 M13 M14 M15 M16 M17 M18 M19 M20 M21 M22 M23 M24 | P01 P02 P03 P04 P05 P06 P07 P08 P09 P10 P11 P12 | G08 G10 G12 G13 | Catálogo M01–M24, estados e dependências, atualização GitHub |
| S25 | Links e evidências obrigatórios | M13 M16 M18 M21 M23 | P01 P07 P11 P12 | G08 G12 | Endereços reais, inventário, testes, dívida, backups e homologação |
| S26 | Referências oficiais do projeto | M16 M18 M23 M24 | P07 P11 P12 | G08 G11 G12 | Conferir endereços e SHAs; preservar produção |
| S27 | Ordem final de execução | M21 M22 M23 | P01 P02 P03 P04 P05 P06 P07 P08 P09 P10 P11 P12 | G01 G02 G03 G04 G05 G06 G07 G08 G09 G10 G11 G12 G13 | Executar ciclos sucessivos, preservar requisitos, entregar E01–E14 |

### Critérios de aceitação da missão original (S22)

Cada critério é conferido com o texto integral e o estado dos IDs vinculados no fechamento. Os IDs C não têm status independente. O critério 16 explicita o objetivo global das 13 diretrizes e 12 pendências.

| ID | Critério | Vínculo canônico |
|---|---|---|
| C01 | Todas as pendências conhecidas examinadas | P01 P10 |
| C02 | Todos os arquivos acessíveis e relevantes efetivamente auditados | P01 |
| C03 | Problemas solucionáveis corrigidos | P02 P03 P07 |
| C04 | Correções revisadas | G03 |
| C05 | Testes aplicáveis executados | P03 P06 P08 P09 |
| C06 | Regressões tratadas | P03 |
| C07 | Indicadores mensurados | P05 G12 |
| C08 | Mecanismos automatizados verificados | P04 G10 |
| C09 | GitHub sincronizado e conferido | G08 P12 |
| C10 | GitHub Actions validado | M18 |
| C11 | Backups restaurados e verificados | M13 |
| C12 | Homologação atualizada e testada quando houver acesso | P11 |
| C13 | AGENTS.md atualizado | G13 |
| C14 | ROTEIRO.md atualizado | UN01 G12 |
| C15 | Limitações remanescentes documentadas | G12 |
| C16 | Atendimento integral das 13 diretrizes e resolução das 12 pendências, sem conclusão artificial | S04 S05 |

### Entregáveis de fechamento da missão original (S23/S25/S27)

| ID | Entregável | Fonte canônica / condição |
|---|---|---|
| E01 | Relatório consolidado da auditoria | G12 / AUDITORIA.md |
| E02 | Matriz das 13 diretrizes | G01–G13 |
| E03 | Matriz das 12 pendências | P01–P12 |
| E04 | Evidências das correções | D01–D15 e CI |
| E05 | Resultados dos testes | M17 M18 P06 |
| E06 | Indicadores técnicos atualizados | P05 e indicadores na auditoria |
| E07 | GitHub sincronizado e verificado | M16 G08 P12 |
| E08 | GitHub Actions validado | M18 |
| E09 | AGENTS.md atualizado | G13 / AGENTS.md |
| E10 | Backups verificados | M13 |
| E11 | Homologação atualizada e validada quando houver acesso | P11 M23 |
| E12 | Roadmap completo atualizado no GitHub e na resposta final | UN01 M01–M24 |
| E13 | Limitações e impedimentos remanescentes | G12 e painel |
| E14 | Próximos passos estratégicos | Próxima ação dos IDs ativos |

### UN01 — Unificação documental e manutenção permanente

| ID | Estado | Objetivo, evidência e aceite |
|---|---|---|
| UN01 | 🟢 | Partes A/B integradas, IDs persistentes, ponto P07.03 preservado. Aceite pelo relatório de 29/12, árvore 108cdf29 e [CI 57f5505](https://github.com/autom4tico0/trilha90/actions/runs/52585316537) |
| UN01.01 | 🟢 | Recuperar prompt, documentos, logs anteriores, SHA e homologação; CI técnico b5d44d8 aprovado |
| UN01.02 | 🟢 | Consolidar os 24 módulos, 27 seções, 13 diretrizes, 12 pendências, C01–C16 e E01–E14; texto integral preservado na auditoria |
| UN01.03 | 🟢 | Formalizar procedimento no AGENTS.md e atualizar automação semanal existente. Próxima previsão 04/01/2027 às 21h31 de Brasília. A próxima execução ainda não ocorreu |
| UN01.04 | 🟢 | Autorrevisão local: 121 registros, 7 testes negativos, release aprovado (28/28 testes, 203 arquivos restaurados); CI remoto conferido em UN01.05 |
| UN01.05 | 🟢 | Sincronização confirmada em 542bc37 e 57f5505, árvore idêntica e execução 52585316537 aprovada |
| UN01.06 | 🟢 | Relatório, painel e matrizes entregues em 29/12/2026 às 15h28; autorizada a retomada em P07.03 |

### Fluxo permanente

1. Antes de trabalhar, conferir painel, branch, SHA, CI, dependências e estado atual dos IDs.
2. A cada início, conclusão, teste, correção, risco/bloqueio, mudança de repositório, auditoria programada, alteração de homologação e encerramento, atualizar a linha canônica e o painel com horário de São Paulo, evidência e próxima ação. Registrar evento e estado anterior na auditoria.
3. Validar consistência com `node scripts/check-roadmap.mjs` e `npm run inventory` (incluído na rotina `npm run release`). Controles locais verificam estrutura e vínculos, enquanto evidências e SHA exigem revisão real.
4. Conferir por leitura independente a árvore remota e a execução Actions do mesmo SHA; distinguir implementação, teste, validação, sincronização, homologação e publicação. Um commit não pode conter o resultado de seu próprio CI. Registre o SHA anterior validado, vincule o workflow do SHA enviado e confirme em relatório após ele terminar; atualizar o checkpoint no próximo ciclo sem produzir série infinita de commits apenas para carimbar o CI.
5. A auditoria semanal existente mantém o mesmo horário e verifica o roteiro antes e após suas intervenções. Sem autorização específica não mesclar a main, fazer deploy em produção, alterar dados reais, permissões, custos ou regras pedagógicas. Se houver bloqueio externo, preservar evidência e avançar nas partes independentes.

## Histórico preservado

### Entregas acumuladas até a retomada (registro histórico)

- [x] Incorporar os arquivos da publicação, incluindo instalação, sincronização e navegação offline.
- [x] Separar os 300 itens autorais do protótipo das novas atividades. Preservar IDs, histórico e rascunhos antigos para arquivamento.
- [x] Indexar os três cadernos da Vunesp de Sorocaba de 2022. Consultar o PDF original por número e página, preservar a ordem das alternativas e oferecer gabarito e recursos na correção.
- [x] Oferecer o player do YouTube sob demanda após um erro confirmado, no caderno de erros e depois da entrega ou do encerramento do simulado. Ocultar as recomendações durante a prova, mesmo em pausa.
- [x] Agrupar erros por tópico. Distinguir questões em branco. Variar as aulas disponíveis, registrar a avaliação do aluno e permitir a troca de um vídeo indisponível. Ver uma aula não resolve o erro nem altera a nota.
- [x] Incluir a barra semanal, a distribuição por dia, o descanso, o saldo semanal e a adaptação do cronograma. Contar sessões e simulados finalizados. Minutos avulsos de vídeo são informados pelo aluno. Dentro de uma atividade, registrar o tempo apenas ao concluir o bloco.
- [x] Gerar o ZIP do código, a edição portátil, o JSON com hashes e o arquivo de conteúdo. Validar a restauração isolada e o botão Copiar site. Ver [instruções de recuperação](RESTAURAR.md).
- [x] Testar os três cargos, a mudança de 40h para 20h, a rotação de aulas, correção, pausas, encerramento por tempo, persistência, sincronização, histórico e integridade das cópias em ambiente isolado.

### Cobertura do piloto (registro de 29/12/2026)

| Cargo | Tópicos com indicação de aula no edital-alvo | Sugestão opcional | Prova anterior Vunesp 2022 | Itens com indicação por tópico |
| --- | ---: | ---: | ---: | ---: |
| Analista de Sistemas I | 99 de 99 | 24h | 25 gerais e 25 específicas | 50 de 50 |
| Telefonista Atendente | 45 de 45 | 15h | 30 gerais e 20 específicas | 50 de 50 |
| Auditor Fiscal de Tributos Municipais | 75 de 84 | 24h | 25 gerais e 25 específicas | 50 de 50 |

O padrão herdado é de 90 minutos por dia nos sete dias da semana. Ajustes anteriores continuam valendo. A semana vai de segunda a domingo no horário de São Paulo. A barra distribui blocos de 15 minutos, até 12h em cada dia ativo. O cronograma respeita o prazo, os pesos do cargo e o desempenho. Erros em conteúdos fora do edital permanecem no histórico. A taxa de acertos é uma referência de treino.

Os três cadernos somam 150 referências e compartilham alguns enunciados. As fontes estão em [papers.ts](app/papers.ts). A questão 45 de Analista tem uma aula de FCP em inglês e introdução em português. A 43 de Auditor tem apoio conceitual sobre ISS, a complementar com a Lei 4.994/1995 de Sorocaba. O aplicativo oferece uma busca opcional quando não houver correspondência. A leitura dos PDFs e a reprodução dos vídeos dependem da internet.

O catálogo tem 324 vídeos em 167 tópicos, incluindo assuntos das provas anteriores. A data em cada entrada indica conferência de metadados via YouTube. A indicação é por assunto e há seleções específicas para algumas questões. O início por segundo é suportado e só deve ser preenchido depois da análise do trecho. O player carrega após o clique, com link direto e opção de troca. O site não hospeda vídeos ou PDFs.


### Condições de ampliação preservadas

- Fechar os tópicos z2 a z5 e z7 a z11 de Auditor com vídeos pertinentes e fontes verificáveis. Confirmar a troca de professor e a retomada após falha. A abertura em 0:00, sozinha, não comprova reprodução.
- Preservar Sorocaba e o filtro escolhido. Liberar o modelo-alvo FCC somente com 25 itens gerais de peso 1 e 25 específicos de peso 2, em 3h. O histórico Vunesp preserva a ordem original. Não ampliar a seleção sem consentimento.
- Medir o desempenho em outras questões do mesmo tópico quando houver amostra adequada. Manter projeções como referência de treino. Lojas de aplicativos são propostas. O agente de IA permanece fora do escopo.

### Referências e evidências

[Repositório](https://github.com/autom4tico0/trilha90) · [Branch](https://github.com/autom4tico0/trilha90/tree/feat/videoaulas-e-metas) · [Actions](https://github.com/autom4tico0/trilha90/actions) · [CI técnico](https://github.com/autom4tico0/trilha90/actions/runs/52457095254) · [CI anterior](https://github.com/autom4tico0/trilha90/actions/runs/52421416678) · [Auditoria](AUDITORIA.md) · [Diretrizes](AGENTS.md) · [Recuperação](RESTAURAR.md) · [Homologação privada](https://trilha90-homologacao.solarjewel128.chatgpt.site) · [Produção preservada](https://trilha90-sorocaba-fcc.solarjewel128.chatgpt.site).
