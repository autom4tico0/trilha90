# Trilha90 | Roteiro de desenvolvimento

Revisão de 28/12/2026. Trabalho na branch [feat/videoaulas-e-metas](https://github.com/autom4tico0/trilha90/tree/feat/videoaulas-e-metas). A [publicação de referência](https://trilha90-sorocaba-fcc.solarjewel128.chatgpt.site) continua em 93740df. A implementação desta branch requer revisão antes da publicação.

## Checklist da entrega

- [x] Incorporar os arquivos da publicação, incluindo instalação, sincronização e navegação offline.
- [x] Separar os 300 itens autorais do protótipo das novas atividades. Preservar IDs, histórico e rascunhos antigos para arquivamento.
- [x] Indexar os três cadernos da Vunesp de Sorocaba de 2022. Consultar o PDF original por número e página, preservar a ordem das alternativas e oferecer gabarito e recursos na correção.
- [x] Oferecer o player do YouTube sob demanda após um erro confirmado, no caderno de erros e depois da entrega ou do encerramento do simulado. Ocultar as recomendações durante a prova, mesmo em pausa.
- [x] Agrupar erros por tópico. Distinguir questões em branco. Variar as aulas disponíveis, registrar a avaliação do aluno e permitir a troca de um vídeo indisponível. Ver uma aula não resolve o erro nem altera a nota.
- [x] Incluir a barra semanal, a distribuição por dia, o descanso, o saldo semanal e a adaptação do cronograma. Contar sessões e simulados finalizados. Minutos avulsos de vídeo são informados pelo aluno. Dentro de uma atividade, registrar o tempo apenas ao concluir o bloco.
- [x] Gerar o ZIP do código, a edição portátil, o JSON com hashes e o arquivo de conteúdo. Validar a restauração isolada e o botão Copiar site. Ver [instruções de recuperação](RESTAURAR.md).
- [x] Testar os três cargos, a mudança de 40h para 20h, a rotação de aulas, correção, pausas, encerramento por tempo, persistência, sincronização, histórico e integridade das cópias em ambiente isolado.

## Cobertura do piloto

| Cargo | Tópicos com indicação de aula no edital-alvo | Sugestão opcional | Prova anterior Vunesp 2022 | Itens com indicação por tópico |
| --- | ---: | ---: | ---: | ---: |
| Analista de Sistemas I | 99 de 99 | 24h | 25 gerais e 25 específicas | 50 de 50 |
| Telefonista Atendente | 45 de 45 | 15h | 30 gerais e 20 específicas | 50 de 50 |
| Auditor Fiscal de Tributos Municipais | 75 de 84 | 24h | 25 gerais e 25 específicas | 50 de 50 |

O padrão herdado é de 90 minutos por dia nos sete dias da semana. Ajustes anteriores continuam valendo. A semana vai de segunda a domingo no horário de São Paulo. A barra distribui blocos de 15 minutos, até 12h em cada dia ativo. O cronograma respeita o prazo, os pesos do cargo e o desempenho. Erros em conteúdos fora do edital permanecem no histórico. A taxa de acertos é uma referência de treino.

Os três cadernos somam 150 referências e compartilham alguns enunciados. As fontes estão em [papers.ts](app/papers.ts). A questão 45 de Analista tem uma aula de FCP em inglês e introdução em português. A 43 de Auditor tem apoio conceitual sobre ISS, a complementar com a Lei 4.994/1995 de Sorocaba. O aplicativo oferece uma busca opcional quando não houver correspondência. A leitura dos PDFs e a reprodução dos vídeos dependem da internet.

O catálogo tem 324 vídeos em 167 tópicos, incluindo assuntos das provas anteriores. A data em cada entrada indica conferência de metadados via YouTube. A indicação é por assunto e há seleções específicas para algumas questões. O início por segundo é suportado e só deve ser preenchido depois da análise do trecho. O player carrega após o clique, com link direto e opção de troca. O site não hospeda vídeos ou PDFs.

## Roadmap de 28/12/2026

[Auditoria, indicadores e registro de dívida](AUDITORIA.md) · [Resultados remotos](https://github.com/autom4tico0/trilha90/actions/workflows/qualidade.yml)

🟢 Implementado e validado no escopo descrito. 🔵 Implementado, em validação. 🟡 Parcial. 🟠 Em desenvolvimento. 🔴 Bloqueado. ⚪ Planejado. A prioridade indica a ordem de tratamento, começando por A. Cada linha explicita a dependência da etapa seguinte. O estado técnico local não comprova envio nem publicação.

| Módulo | Estado | Prioridade | Evidência e próxima condição |
|---|---|---|---|
| 01 Estrutura e arquitetura | 🟢 | B | Compilação das edições conectada e portátil. Preservar a separação |
| 02 Engenharia | 🟢 | A | Lint, tipos e testes na rotina de entrega. Revisar cada diff |
| 03 Algoritmo adaptativo | 🟡 | B | Pesos, erros, revisões e tempo testados. Frequência histórica exige amostra identificada |
| 04 Banco de questões | 🟡 | A | 150 referências conferidas. Ampliar apenas com prova e gabarito rastreáveis |
| 05 Simulados | 🟡 | A | Prova Vunesp completa de 50 por cargo. Aguardar acervo FCC compatível |
| 06 Videoaulas | 🟡 | A | Indicação nos três cargos. D05 requer reprodução real e nove tópicos do Auditor |
| 07 Metas semanais | 🟢 | B | Redução de 40h para 20h e limites testados. Manter histórico |
| 08 Cronogramas e revisões | 🟢 | B | Distribuição, prazo e saldo testados. Monitorar D03 |
| 09 Histórico e desempenho | 🟡 | A | Retomada e concorrência locais verificadas. Confirmar contas em ambiente conectado |
| 10 Interface e experiência | 🟡 | A | Seleção combinada e ano. Conferir matriz e navegação assistiva |
| 11 Gamificação | ⚪ | C | Aguardar decisão de produto. Sem efeito na nota |
| 12 Segurança | 🟡 | A | D01 e D04. Manter auditoria de dependências e revisar ambiente real |
| 13 Backups e recuperação | 🟢 | A | Restauração isolada com hashes e três ZIPs. Repetir em cada revisão |
| 14 Portabilidade | 🟢 | B | Pacote e manifesto conferidos. Sem dados pessoais |
| 15 PWA e offline | 🟡 | A | Testes isolados de rede e sincronização. Instalação em dispositivo ainda necessária |
| 16 GitHub e versionamento | 🟡 | A | Principal ancestral da branch na base. Reconfirmar SHA e aguardar autorização de merge |
| 17 Testes automatizados | 🟡 | A | 20 testes locais. Ampliar cobertura de fluxos conectados |
| 18 GitHub Actions | 🔵 | A | Conferir a nova matriz no SHA remoto. Agendamento depende da branch padrão |
| 19 Monitoramento | 🟡 | A | Revisão semanal, links e medição por entrega. Sem monitor autenticado contínuo |
| 20 Acessibilidade | 🟡 | A | Contraste, redução de movimento e axe. Conferir leitor de tela |
| 21 Autorrevisão | 🟢 | A | Reprodução da falha, regressão e revisão integrada |
| 22 Aperfeiçoamento contínuo | 🟡 | B | Revisão semanal ampliada. Confirmar o próximo ciclo e fechar D05 a D08 |
| 23 Homologação | 🔵 | A | Conferir publicação privada após aprovação técnica e comparar com o pacote |
| 24 Produção | 🔴 | A | Versão 4 preservada. Nova publicação depende de homologação e autorização específica |

## Resolução das pendências da auditoria

| ID | Situação anterior | Solução e evidência | Aceite e situação |
|---|---|---|---|
| P01 | Inventário simples | Análise por categoria, inventário e revisão direcionada | Parcial. Cobertura manual de terceiros limitada |
| P02 | Dependências sem controle | D01 e D04, entradas inválidas e npm audit | Árvore sem alertas na consulta. Segurança operacional parcial |
| P03 | 17 testes | 20 testes, incluindo combinação de bancas, rotação e cópia danificada | Aprovado localmente |
| P04 | Sem sondagem | Semanal, disponibilidade, p95 e regressões no CI | Parcial. D08 e acesso autenticado |
| P05 | Sem referência | Ensaio de 25 mil tentativas, RSS e gzip | Aprovado para o processo local. Sem extrapolar para carga real |
| P06 | Sem jornada automatizada | Meta, filtro, erro, pausa, retomada e entrega | Parcial. Exige conferir CI e fluxos conectados |
| P07 | Conferência pontual | 355 destinos verificados quanto à resposta | Automação implementada. D05 e D07 abertos |
| P08 | Sem matriz | Chromium, Firefox e WebKit em 390, 820 e 1366 px | Confirmar resultados por revisão |
| P09 | Sem análise automatizada | axe em quatro telas e ajustes visuais | Parcial. D06 |
| P10 | Dívida sem indicador | Oito registros com impacto, estado e critérios em AUDITORIA.md | Implementado. Atualizar a cada ciclo |
| P11 | Homologação v2 | Pacote portátil conferido | Verificar versão publicada e fluxos privados |
| P12 | Instruções fora da principal | Verificar ancestralidade, diff e CI da branch | Integração depende de autorização |

## Condições de ampliação

- Fechar os tópicos z2 a z5 e z7 a z11 de Auditor com vídeos pertinentes e fontes verificáveis. Confirmar a troca de professor e a retomada após falha. A abertura em 0:00, sozinha, não comprova reprodução.
- Preservar Sorocaba e o filtro escolhido. Liberar o modelo-alvo FCC somente com 25 itens gerais de peso 1 e 25 específicos de peso 2, em 3h. O histórico Vunesp preserva a ordem original. Não ampliar a seleção sem consentimento.
- Medir o desempenho em outras questões do mesmo tópico quando houver amostra adequada. Manter projeções como referência de treino. Lojas de aplicativos são propostas. O agente de IA permanece fora do escopo.
