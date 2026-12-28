# Trilha90 | Roteiro de desenvolvimento

Referência de 28/12/2026. A publicação do [Trilha90](https://trilha90-sorocaba-fcc.solarjewel128.chatgpt.site) corresponde ao código `93740df`. As [regras do projeto](AGENTS.md) orientam as próximas alterações. Este roteiro não modifica o aplicativo.

## O que o aluno encontra hoje

- Planejamento por cargo, ajuste de dias e tempo disponível, prioridades por desempenho e pesos, revisões, análise dos erros, simulados e histórico.
- Instalação pelo navegador, modo offline opcional e sincronização de progresso com tratamento de conflitos.
- Explicações em texto na correção. A opção de buscar material por tópico abre o Google. Ainda não há recomendação integrada de videoaulas.

| Cargo em Sorocaba | Tópicos | Gerais compartilhadas | Específicas | Questões por simulado |
| --- | ---: | ---: | ---: | ---: |
| Analista de Sistemas I | 99 | 75 | 75 | 50 |
| Telefonista Atendente | 45 | 75 | 75 | 50 |
| Auditor Fiscal de Tributos Municipais | 84 | 75 | 75 | 50 |

Os três cargos compartilham as mesmas 75 questões gerais. A publicação usa 300 questões autorais distintas. Nenhuma delas tem no banco a comprovação necessária para ser oferecida como questão oficial. A migração ainda precisa ser feita.

## Ordem de trabalho

1. **Regras e base de código.** A documentação foi consolidada em uma branch local. Antes de integrar, comparar a branch principal do [GitHub](https://github.com/autom4tico0/trilha90) com a publicação para preservar o modo offline, a sincronização e alterações mais recentes.
2. **Banco oficial.** Separar o arquivo histórico da seleção para novos estudos. Cadastrar prova, caderno, questão, gabarito, situação, fonte e classificação por tópico e subassunto. Conferir o primeiro lote com as fontes. Validar a leitura do histórico e os rascunhos antes da transição.
3. **Filtros e simulados.** Aplicar os mesmos critérios de elegibilidade no treino, na revisão e no simulado. Mostrar a cobertura com os filtros ativos. Testar combinações de cidade e bancas com estoque completo, parcial e vazio. Manter os pesos do cargo-alvo.
4. **Revisão orientada por erro.** Proposta de piloto de videoaulas descrita abaixo, aproveitando a classificação das questões reais.
5. **Planejamento e interface.** Medir a incidência por banca com provas verificadas e dados suficientes. Validar a mudança de carga horária sem perda de progresso. Avaliar a gamificação, incluindo missões e níveis, aos poucos. Manter uma identidade visual própria.
6. **Validação antes de publicar cada mudança.** Conferir histórico, correção, filtros, acessibilidade e funcionamento no celular, com e sem conexão. Testar a sincronização e obter autorização para publicar. A distribuição em lojas continua como possibilidade futura. Um agente de IA está fora do escopo atual.

## Proposta de videoaula na correção

**Objetivo.** Ajudar o aluno a rever o conceito cobrado e voltar à mesma questão. O vídeo é material de apoio. A fonte da questão e do gabarito continua sendo a prova verificada.

### Como o aluno usaria

- **Treino avulso.** Ao confirmar uma resposta errada, ver a correção em texto e um botão como “Ver aula sobre crase”. Mostrar o canal e, quando conferido, o ponto de início. Abrir o vídeo no próprio cartão somente por escolha do aluno. Manter visível a opção de avançar.
- **Simulado.** Oferecer a aula no gabarito comentado de cada erro depois da entrega ou do encerramento por tempo. Durante a prova, inclusive em pausa, não mostrar pistas. Distinguir respostas em branco de erros.
- **Caderno de erros.** Permitir rever a aula e praticar outra questão oficial do mesmo subassunto, se houver uma compatível com os filtros. Abrir ou assistir a uma aula não altera a nota, nem resolve o erro automaticamente.
- **Sem internet.** Preservar a correção em texto e a referência no caderno de erros para acesso posterior. Não armazenar o vídeo no dispositivo.

### Como selecionar as aulas

Começar com um piloto em **uso da crase**, tópico comum aos três cargos. Para uma questão sobre crase antes de verbo, selecionar o trecho que explica esse caso. Uma aula genérica de português é ampla demais. O erro indica o que foi cobrado, mas por si só não revela por que o aluno errou.

1. Associar cada questão a um tópico e, quando identificado, a um subassunto. Permitir uma indicação específica por questão quando uma aula abordar exatamente aquele caso.
2. Manter uma lista revisada de aulas em português com identificador do vídeo, título, canal, ponto de início em segundos, tópicos atendidos, situação e data de conferência. Revisar o trecho, a qualidade da explicação, a atualidade e a permissão de incorporação. Reavaliar materiais sujeitos a mudanças, como legislação.
3. Escolher primeiro a aula específica da questão, depois uma que cubra o mesmo subassunto. Se nenhuma atender, manter o texto e oferecer uma busca opcional, identificada como busca. Evitar escolher automaticamente o primeiro resultado do YouTube.
4. Carregar o player oficial do YouTube sob demanda. Não enviar o enunciado, a alternativa marcada, dados pessoais ou o histórico na busca. Se a incorporação falhar e a aula continuar pública, oferecer o link direto. Se tiver sido removida, suspender a indicação até nova conferência.

### Quando considerar o piloto pronto

- Testar um erro, um acerto e uma resposta em branco. A sugestão de reforço deve aparecer apenas no erro confirmado e no momento adequado.
- Conferir que o trecho indicado corresponde ao conceito da questão. Validar o retorno à mesma posição, sem contabilizar uma nova tentativa ou alterar o cronômetro.
- Testar vídeo indisponível, ausência de aula, acesso offline, teclado e tela pequena. Em todos os casos deve ser possível ler a correção e seguir estudando.
- Medir a cobertura de aulas por subassunto e observar acertos posteriores em questões diferentes daquele subassunto. Não atribuir ganho de aprendizagem à reprodução do vídeo por si só.

Referência técnica do YouTube para [incorporação e início em um trecho específico](https://developers.google.com/youtube/player_parameters?hl=pt-br#start).
