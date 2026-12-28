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
