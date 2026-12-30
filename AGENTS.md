# Trilha90 — Instruções permanentes para agentes

## Contexto
- Trilha90 é a aplicação de estudos do Projeto Analista de Sistemas, em português do Brasil.
- A importação inicial do GitHub partiu de `88decea`. A publicação `93740df` inclui a instalação e o modo offline. Confira a base de cada branch antes de integrar alterações.
- Site de referência: https://trilha90-sorocaba-fcc.solarjewel128.chatgpt.site
- A meta educacional é buscar 90% de acertos, adaptar o plano pelo desempenho e garantir cobertura e revisão do edital antes da prova.
- Consulte [ROTEIRO.md](ROTEIRO.md) para distinguir entregas, pendências e propostas. Não presuma acesso ao histórico do chat.

## Arquitetura e pontos de entrada
- React, TypeScript, Vinext/Next, Vite, Cloudflare Workers e D1, com Drizzle para o esquema. Confira `package.json` antes de alterar ferramentas.
- `app/page.tsx`, `app/views.tsx`, `app/theme.tsx`: interface, navegação e temas.
- `app/catalog.ts`, `app/engine.ts`, `app/bank.ts`, `app/questions/`, `app/simulations.ts`, `app/storage.ts`: conteúdo, algoritmo adaptativo, banco de questões, simulados e serialização.
- `app/api/progresso/route.ts`, `db/schema.ts`, `drizzle/`: persistência de progresso, autenticação contextual e migrações.
- `app/progress.ts`, `app/pwa.tsx`, `pwa/` e `scripts/build-offline.mjs` tratam da sincronização, instalação e operação offline na base publicada.
- `README.md` registra o fluxo técnico do starter e comandos locais; preservá-lo ou atualizar instruções sem perder requisitos úteis.
- `.openai/hosting.json` contém a configuração do Site existente. Não modificar sua identidade, bindings ou ambiente de produção sem autorização.

## Regras para a evolução do produto

- Manter Sorocaba como foco inicial dos cargos Analista de Sistemas I, Telefonista Atendente e Auditor Fiscal de Tributos Municipais. Preservar a inclusão de novos concursos, os temas claro, escuro e automático, o caderno de erros, o histórico, a cobertura do edital e as revisões.
- Preservar os IDs de tópicos, questões e tentativas. Uma mudança de layout ou carga horária não pode apagar o progresso. Recalcular o plano futuro segundo a disponibilidade, o prazo, os pesos por cargo e o desempenho do estudante. Manter a análise de Pareto dos erros. Só usar frequência histórica da banca com amostra verificável e identificada.
- Não introduzir um agente de IA no escopo atual. Manter gamificação como proposta. Preservar o reforço por vídeo sob demanda no treino e após a entrega do simulado. Durante a prova, inclusive em pausa, não mostrar o reforço. Conteúdo de apoio não é fonte de questões.

## Questões permitidas e migração

- Usar apenas questões efetivamente aplicadas em concursos públicos reais em treinos, revisões e simulados. Não criar, adaptar, parafrasear ou completar questões, alternativas, provas, bancas, fontes ou gabaritos. Preservar a ordem original das alternativas e a identificação do caderno.
- A publicação de referência ainda usa 300 itens autorais. Na migração, preservar esses itens, seus IDs e os registros anteriores para consulta histórica. Excluí-los da seleção de novas atividades, inclusive ao refazer erros. Preservar os rascunhos antigos sem reclassificá-los como oficiais.
- Validar antes de liberar cada questão. Conferir a banca, o órgão, a cidade, o cargo, a prova, o ano, o caderno, o número original, a disciplina, o tópico, as fontes da prova e do gabarito definitivo, a situação da questão e a permissão de uso. Manter pendentes ou anuladas fora das atividades pontuadas. Um link para um PDF por si só não valida os itens. PCI Concursos é um acervo. Registrar como banca a organizadora efetiva.
- Exibir discretamente banca, ano e prova sob a questão. Nos detalhes, identificar número, caderno e fonte verificável. Liberar a correção e o gabarito após a resposta no treino e após a entrega no simulado. Evitar pistas antes da entrega.

## Simulados e filtros

- Separar o cargo-alvo e seu edital da origem das questões. Em questões e simulados, permitir escolher a cidade de origem (Sorocaba por padrão, outra cidade ou todas), uma, várias ou todas as bancas e o ano. Respeitar os filtros e a compatibilidade com o conteúdo do cargo.
- Nos três modelos atuais, preservar 50 questões distintas em 3 horas, com 25 gerais de peso 1 e 25 específicas de peso 2. A meta de treino é 45 acertos em 50. Distinguir a taxa de acerto simples da nota oficial da banca.
- Antes de começar, calcular a disponibilidade verificada por bloco. Se faltar conteúdo, indicar o que falta e manter os filtros. Permitir ajuste manual ou treino menor com confirmação, registrado em separado. Com zero itens, explicar a indisponibilidade. Nunca preencher com repetições, conteúdo autoral ou ampliação automática de filtros.
- Testar também o acesso offline, as revisões, o caderno de erros e a retomada de sessões antigas para que nenhum desses fluxos reative o banco autoral na migração.

## Qualidade, dados e segurança
- Inspecionar o código e testes antes de modificar. Fazer alterações incrementais e justificadas; não reconstruir sem autorização.
- Usar Node conforme `package.json`, preferir o lockfile e seguir os comandos documentados no README. Testar a lógica em `tests/plan.mjs`, `tests/rolling.mjs`, `tests/simulations.mjs` com o executor de TS/JSON adequado e validar o build.
- Verificar cronograma, questões e simulados, persistência e regressões relevantes, responsividade, acessibilidade e temas.
- Preservar autenticação e isolamento por usuário, a versão dos registros e migrações seguras. Não inserir credenciais, tokens, dados pessoais, estado local, exportações de banco ou arquivos de ambiente em commits.
- Nunca implantar em produção, apagar informações ou executar migrações destrutivas sem autorização explícita. Código no GitHub não implica deploy nem migração dos dados D1.

- Comandos de entrega e recuperação em [RESTAURAR.md](RESTAURAR.md). Execute `npm run release` após alterações estáveis. Distribua somente os pacotes verificados e sem dados de alunos.
- O modo de prova anterior da Vunesp conserva a divisão original do caderno. Não confundir com o simulado-alvo da FCC. Só liberar o modelo FCC quando houver itens suficientes e elegíveis.

## Evolução e comunicação
- Preservar o PWA instalável, o estudo offline opcional e a sincronização com detecção de conflitos. Quando esses arquivos existirem na base, executar também `tests/pwa.mjs` após o build em mudanças de aplicação. Distribuição nativa pelas lojas permanece futura.
- Trabalhar em branches/PRs quando possível, com mudanças pequenas, commits claros e revisão antes de integrar.
- Responder em português do Brasil, explicar escolhas técnicas, registrar limitações, testes realizados e pendências.

## Rotina permanente de revisão e melhoria

Aplicar em toda tarefa do Trilha90, sem aguardar novo pedido. A autonomia vale para inspeções, testes e correções técnicas seguras, reversíveis e compatíveis com a tarefa. Antes de mudanças que impliquem custo adicional, alteração pedagógica, perda de dados, integração na main, publicação em produção ou redefinição da identidade visual, obter autorização explícita. Preservar o trabalho ainda não integrado de outras pessoas.

### Antes de alterar

1. Conferir o estado local, a branch, o histórico e a referência remota. Ler o roteiro e as instruções aplicáveis. Mapear o fluxo de dados e as dependências afetadas.
2. Inventariar o repositório com `git ls-files`, inclusive arquivos ocultos, aplicação, APIs, banco, configurações, dependências, scripts, testes, documentação e automações. Verificar também o estado dos arquivos novos. Não expor segredos ou dados de estudantes. Diferenciar inventário automático, revisão de código e validação funcional.
3. Reproduzir o problema e registrar uma medida ou teste antes de corrigi-lo quando possível. Priorizar preservação de dados, segurança, funcionamento e acessibilidade. Classificar achados como críticos, altos, médios, baixos ou melhorias. Fazer a revisão completa por áreas, registrando cobertura e lacunas no roteiro. Não confundir arquivos acessíveis com arquivos revisados.

### Durante a implementação

- Resolver falhas encontradas dentro do escopo sem pedir confirmação para cada ajuste rotineiro. Trabalhar em pequenas alterações rastreáveis na branch de desenvolvimento. Evitar alterações cosméticas sem relação com o problema ou reescritas amplas. Registrar pendências maiores com gravidade, evidência, impacto, ação recomendada e critério de fechamento.
- Revisar cada etapa e seus efeitos indiretos. Considerar acessibilidade, celular e computador, memória, renderizações, carga de rede, lentidão, interrupções, compatibilidade, dependências, credenciais, isolamento por conta, migrações, dados antigos e recuperação. Medir antes e depois ao alegar um ganho de desempenho.
- Verificar regras do produto, fontes, origem e elegibilidade das questões, filtros, provas, correção, cronômetro, metas, agenda, revisões, histórico, links, vídeos, PWA e sincronização conforme os módulos afetados. Testar limites, pausas, erros, retomadas, ausência de rede e regressões. Confirmar no navegador os fluxos de interface quando disponível. Catálogo e metadados não comprovam reprodução ou adequação pedagógica.

### Antes de concluir

1. Revisar o diff, inclusive arquivos adicionados, e executar `git diff --check`. Acrescentar testes de regressão e corrigir a causa dos erros. Repetir as verificações após cada correção. Não enfraquecer um teste ou omitir uma falha para aprovar a entrega.
2. Em checkout limpo, instalar pelo lockfile com `npm run install:ci`. Incluir no índice apenas arquivos intencionais antes de gerar os pacotes. Executar `npm run release` para análise estática, tipos, compilação, testes, backup e restauração temporária verificada. Os dois bundles externos minificados do leitor PDF ficam fora da análise de estilo e dentro da verificação de integridade.
3. Atualizar o roteiro, a dívida técnica e as orientações afetadas. Em mudanças autorizadas no repositório, sincronizar na branch de trabalho, confirmar a árvore do GitHub com nova leitura e conferir o resultado das verificações remotas. Não forçar push, alterar permissões nem substituir a main. Se um serviço falhar, tentar a alternativa permitida e registrar o bloqueio com precisão.
4. Informar o que mudou, problemas encontrados e corrigidos, testes e resultados, abrangência da revisão, limitações, situação de GitHub, cópias, homologação e produção, próximos passos e link quando aplicável. Distinguir claramente execução local, envio, validação remota e publicação. Nunca inventar êxito, acesso ou cobertura.

## Controles obrigatórios por ciclo

Aplicar as 13 diretrizes e os critérios P01 a P12 do [ROTEIRO.md](ROTEIRO.md) mesmo sem novo pedido; consultar o texto original e as evidências em [AUDITORIA.md](AUDITORIA.md). Atualizar o [roteiro](ROTEIRO.md) com evidência, lacunas, gravidade, responsável técnico e condição de fechamento. Preservar o histórico de achados. Não confundir a ausência de alerta com prova de segurança.

1. Registrar base, diferenças, branches, status de produção e homologação, regras e arquivos alterados. Isolar dados e proteger edições existentes. Conferir a profundidade da revisão por arquivo em `outputs/inventory.audit.json`.
2. Reproduzir a falha e fazer correção reversível com teste. Em ambiente limpo usar Node 24 e `npm run install:ci`. Rodar `npm run release`, `npm run check:dependencies` e revisar o diff. Controlar cobertura do código carregado, p95, memória e tamanho compactado. Verificar a restauração do JSON e dos ZIPs e a execução da aplicação recuperada.
3. Conferir `npm run check:ui` nos três motores instalados, com teclado, telas estreitas e axe. Verificar a execução do Actions para o mesmo commit. Informar escopo, erros, alertas e verificações manuais pendentes. Rodar `npm run check:links` periodicamente ou ao mudar o catálogo, mantendo as restrições de consulta separadas de remoções confirmadas.
4. Preservar Sorocaba, os três cargos e as questões existentes. Não criar questões, gabaritos, fontes, bancas, pesos ou frequências. Filtro insuficiente exige aviso. Manter vídeo sob demanda, oculto no simulado em curso ou pausado. Revalidar a oferta real de aulas por cargo e não contar oEmbed como reprodução.
5. Registrar evidência local, SHA remoto, aprovação do CI, versão de homologação e limitações separadamente. Sem autorização específica, preservar main, produção, permissões, dados e custos. Autorizações de publicação de um ciclo não se estendem aos próximos.

## Critérios da retomada de 29/12/2026

- Salve o SHA de partida e a árvore local testada. Se houver envios em etapas, confira cada diretório e o diff completo ao fim. Comprove a execução de qualidade para o último SHA, inclusive após alterações de documentação. Guarde uma correção e os testes que mudam sua expectativa no mesmo commit quando o meio de envio permitir.
- Mantenha uma única seleção de origem por cargo nos atalhos, no caderno, nas atividades e nas provas. Ao ler uma preferência inválida, aguarde nova seleção explícita. Uma prova pausada não libera gabarito, novas questões nem reforços.
- Em toda mudança de persistência, teste versões regressivas, rascunhos legados, colisões, resposta perdida, edição de edital e troca de conta. Preserve IDs, tempos, notas, sessões e tentativas. Não resolva conflitos escolhendo automaticamente a versão mais antiga.
- Execute a matriz de 390, 820 e 1366 px. Confira o foco após Escape, o tema noturno, a desconexão, a pausa e a recuperação do histórico. A análise automática de oito estados em Chromium não substitui leitor de tela e aparelho físico. Para a aceitação, complemente a matriz a 320 px e teste a recarga sem servidor com o Service Worker ativo e dados sintéticos.
- Execute a verificação externa com divulgação mínima. Compare os seis PDFs com os hashes conferidos, investigue trocas de título ou canal e preserve as referências em caso de restrição. Registre tempo de reprodução efetivo somente quando o contador avançar.
- Verifique a lista de arquivos, a restauração real do JSON e os três ZIPs. Recompile a cópia isolada. Antes de distribuir, confirme a remoção da identidade do Site e de dados de estudo. Não publique pacotes de backup na pasta do site.
- Ao comparar medições, declare o conjunto de módulos e o número de amostras. Documente alertas de compilação, resultados pulados e diferença entre homologação estática e versão com D1. Atualize [auditoria](AUDITORIA.md) e [roteiro](ROTEIRO.md) mantendo os registros históricos.


## Roadmap oficial e manutenção obrigatória

- ROTEIRO.md é a fonte oficial única de planejamento e estados. Parte A contém M01–M24; Parte B contém G01–G13, P01–P12, subatividades e o índice S01–S27, além dos critérios C e entregáveis E. Use os mesmos IDs nas duas partes; não mantenha uma segunda lista de estados atuais. AUDITORIA.md registra evidências, métricas, requisitos originais e mudanças de estado históricas. AGENTS.md define regras permanentes.
- Antes de qualquer atividade, leia o painel ESTAMOS AQUI e confira SHA remoto, estado do CI, ambiente e dependências. Atualize painel e registro canônico automaticamente ao iniciar ou concluir cada atividade/subatividade, corrigir, testar, encontrar bloqueio, mudar o repositório, realizar auditoria programada, atualizar homologação e encerrar intervenção. Informe data/hora de Brasília, condição de aceite, prioridade, dependências, resultado, evidência por SHA ou ambiente, bloqueio e próxima ação. Preserve a história na auditoria. Estados compostos refletem o próprio escopo, não percentuais arbitrários.
- Execute `node scripts/check-roadmap.mjs`, `npm run inventory` e as validações pertinentes. A rotina de release inclui o controle de consistência. Antes de sincronizar, conferir diff e referências entre os três documentos. Depois, confirmar a árvore remota e o Actions do SHA enviado. Registre a última revisão efetivamente validada e link para o workflow atual; confirme o próprio CI do commit em relatório posterior ao término e atualize no próximo ciclo. Nunca declare verde uma execução pendente. Validador estrutural não comprova veracidade de evidências.
- A revisão semanal existente deve conferir consistência do roteiro, atualizar IDs afetados e evitar tarefas duplicadas. Se não houver acesso autenticado, registrar impedimento com evidência; não declarar monitoramento contínuo. Não reabrir atividade validada sem achado ou mudança de escopo.
- Na transição UN01, preservar P07.03 como retomada; só retomar a implementação de vídeo após confirmação da unificação, sincronização e validação pertinentes. Respeitar as decisões sobre prova ativa ou pausada, dados e produção.

## OR01 — orquestração permanente de engenharia

Aplicar a todo o projeto, nos 24 módulos, em sessões manuais e automatizadas. Manter as 13 diretrizes G01–G13 e os limites de cada ambiente. A orquestração coordena o desenvolvimento e a revisão, sem incluir agentes de IA no produto. Seguir o [procedimento local](.agents/skills/trilha90-orquestrar/SKILL.md), inclusive por leitura direta quando o host não carregar skills. Fontes externas têm função complementar.

- O supervisor central integra resultados e responde ao usuário. Priorizar scripts e a alternativa comprovadamente competente de menor custo total. Dividir trabalho complexo em tarefas independentes quando houver autorização, benefício e suporte nativo. Para alto risco, começar com análise especializada e exigir revisão por identidade distinta. Uma delegação não amplia permissões.
- Consultar o catálogo e as vagas reais. Os 14 papéis de `node scripts/check-harness.mjs roles` são preferências. Controlar simultaneidade, dependências, proprietário de arquivos e profundidade máxima inicial de dois níveis abaixo do supervisor. Cada subdelegação exige escopo e autorização do supervisor. Limitar tentativas, evitar ciclos, registrar checkpoints, renovar contexto pelas fontes e preservar o histórico relevante. Usar métricas medidas ou sinalizar estimativas. Nunca impor janela ou economia fictícia.
- Manter a tarefa em ⚪ aguardando, 🟠 executando, 🔵 aguardando validação, 🟡 parcial, 🟢 validada ou 🔴 bloqueada. Separar a legenda do roteiro. Comunicar apenas tarefas reais, responsáveis, dependências, decisões, testes, resultados e bloqueios. Guardar o estado dinâmico fora deste documento.
- **Seção 21.1.** Identificar cada escalonamento com 🟣. Usar ⚪ solicitado, 🟠 processando, 🔵 aguardando comprovação, 🟢 confirmado, 🟡 não verificável ou 🔴 rejeitado/malsucedido. Registrar no momento do pedido o ID e horário, origem e destino, atividade, tipo, motivo, ferramenta, modelo principal e de origem, pedido e esforço. Após o retorno, acrescentar ID real da execução, atribuição, modelo e nível efetivos, alternativa, evidência, estado, resultado e divergências. Separar solicitação de uso comprovado. Sem evidência do ambiente vinculada àquela execução, nunca declarar a troca confirmada. Registrar campos desconhecidos como indisponíveis. Não publicar dados privados.
- Explicar divergências e reavaliar riscos antes de aceitar alternativa. Não confundir mudança interna com novo agente. Subir, descer e transferir especialidade dentro da tarefa é distinto de recomendar a troca do modelo principal. Esta recomendação depende do ciclo de oito etapas validado e das quatro direções comprovadas. Se faltar evidência, manter a decisão em aberto.
- Executar `node scripts/check-harness.mjs`, `node --test tests/events.mjs tests/routing.mjs tests/supervisor.mjs`, checagem do roteiro e release. Na revisão semanal, conferir controles, limites, falhas recorrentes, métricas disponíveis e procedência. Só consolidar progresso em ROTEIRO.md e evidências em AUDITORIA.md. Preservar os critérios independentes de P07.03 e P07.04.
