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

## Revisão contínua e dívida técnica

- Rotina local de entrega em `npm run release`. O inventário automático confere os arquivos rastreados, os três ZIPs e a restauração isolada do JSON. A conferência compara os arquivos com a origem e considera a remoção deliberada do identificador de hospedagem.
- O fluxo de qualidade em `.github/workflows/qualidade.yml` verifica alterações e não publica o site. Conferir cada execução no GitHub. O agendamento do GitHub só funciona quando o fluxo está na branch padrão.
- Revisão de código deste ciclo em filtros, agenda, temporizadores, seleção de plano, instalação, importação por voz, testes, documentação e entrega. A conferência automática dos demais arquivos não substitui revisão manual de cada componente.
- **Alta • Disponibilidade de aulas.** O carregamento em 0:00 ainda exige teste de reprodução real. Validar em celular e computador, incluindo troca de vídeo e retorno ao estudo.
- **Média • Validação de interface.** Conferir o primeiro quadro do filtro FCC ao reabrir Questões e Simulados, alternar cargo, pausar e retomar o cronômetro e testar o aviso de instalação em aparelho real.
- **Média • Cobertura.** Conferir autenticação, persistência, isolamento de contas e desempenho sob rede instável em ambiente isolado. Os testes locais usam dados temporários. Validar as migrações em cópia descartável antes de qualquer mudança de banco.

## Próximos passos

1. [ ] Homologar a reprodução em celular e computador, revisar a correspondência pedagógica e a atualidade dos vídeos, registrar trechos precisos e completar as 9 lacunas de Auditor (z2 a z5 e z7 a z11). No teste em nuvem, duas aulas abriram no player mas ficaram carregando em 0:00.
2. [ ] Validar acessibilidade, experiência sem conexão em aparelho físico, cópia portátil em HTTPS e fluxos de contas no ambiente de homologação.
3. [ ] Ampliar as provas validadas. Registrar a procedência, a situação definitiva e as permissões antes de incorporar textos. Preservar Sorocaba como foco. A seleção inicial por banca e município já existe. Ampliar as cidades e permitir múltiplas bancas e filtro por ano sem alterar a seleção automaticamente.
4. [ ] Liberar o modelo-alvo FCC só com 25 gerais de peso 1 e 25 específicas de peso 2 elegíveis, em 3h. Quando faltarem itens, mostrar o saldo por bloco e oferecer treino menor separado com confirmação. O treino histórico já disponível repete a prova original a cada tentativa.
5. [ ] Medir a frequência histórica por banca somente com amostra identificada. Avaliar o desempenho após o reforço em outras questões do mesmo assunto.
6. [ ] Revisar a branch e obter autorização para integrar e publicar. Renovar os backups com `npm run release` a cada entrega estável. Gamificação e lojas de aplicativos permanecem como propostas. O agente de IA segue fora do escopo.
