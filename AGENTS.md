# Trilha90 — Instruções permanentes para agentes

## Contexto
- Trilha90 é a aplicação de estudos do Projeto Analista de Sistemas, em português do Brasil.
- O ponto de partida deste repositório é o código-fonte da versão 3 publicada (commit de origem: `88deceaa7a067ae6085ee4a405d33c9bb5797ca8`).
- Site de referência: https://trilha90-sorocaba-fcc.solarjewel128.chatgpt.site
- A meta educacional é buscar 90% de acertos, adaptar o plano pelo desempenho e garantir cobertura e revisão do edital antes da prova.
- Não trate o histórico do ChatGPT como acessível por padrão: confirme decisões ausentes com a responsável pelo projeto.

## Arquitetura e pontos de entrada
- React, TypeScript, Vinext/Next, Vite, Cloudflare Workers e D1, com Drizzle para o esquema. Confira `package.json` antes de alterar ferramentas.
- `app/page.tsx`, `app/views.tsx`, `app/theme.tsx`: interface, navegação e temas.
- `app/catalog.ts`, `app/engine.ts`, `app/bank.ts`, `app/questions/`, `app/simulations.ts`, `app/storage.ts`: conteúdo, algoritmo adaptativo, banco de questões, simulados e serialização.
- `app/api/progresso/route.ts`, `db/schema.ts`, `drizzle/`: persistência de progresso, autenticação contextual e migrações.
- `README.md` registra o fluxo técnico do starter e comandos locais; preservá-lo ou atualizar instruções sem perder requisitos úteis.
- `.openai/hosting.json` contém a configuração do Site existente. Não modificar sua identidade, bindings ou ambiente de produção sem autorização.

## Requisitos do produto
- Preservar os concursos de Analista de Sistemas, Telefonista e Auditor Fiscal e a inclusão de novos concursos.
- Preservar o banco inicial de 300 questões, simulados de 50 questões, caderno de erros, histórico, cronograma adaptativo, Pareto 80/20, cobertura do conteúdo, revisão e temas claro, escuro e automático.
- Manter os IDs das questões, tópicos e registros existentes; garantir compatibilidade retroativa com os dados dos estudantes.
- Distinguir questões autorais de oficiais; não inventar fontes, dados de incidência da banca ou estatísticas. Identificar explicitamente estimativas.

## Qualidade, dados e segurança
- Inspecionar o código e testes antes de modificar. Fazer alterações incrementais e justificadas; não reconstruir sem autorização.
- Usar Node conforme `package.json`, preferir o lockfile e seguir os comandos documentados no README. Testar a lógica em `tests/plan.mjs`, `tests/rolling.mjs`, `tests/simulations.mjs` com o executor de TS/JSON adequado e validar o build.
- Verificar cronograma, questões e simulados, persistência e regressões relevantes, responsividade, acessibilidade e temas.
- Preservar autenticação e isolamento por usuário, a versão dos registros e migrações seguras. Não inserir credenciais, tokens, dados pessoais, estado local, exportações de banco ou arquivos de ambiente em commits.
- Nunca implantar em produção, apagar informações ou executar migrações destrutivas sem autorização explícita. Código no GitHub não implica deploy nem migração dos dados D1.

## Evolução e comunicação
- PWA instalável, estudos offline e versões Android/iOS são direções futuras: planejar compatibilidade e segurança sem alegar que já existem.
- Trabalhar em branches/PRs quando possível, com mudanças pequenas, commits claros e revisão antes de integrar.
- Responder em português do Brasil, explicar escolhas técnicas, registrar limitações, testes realizados e pendências.
