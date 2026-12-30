---
name: trilha90-orquestrar
description: Coordenar implementação, testes e auditoria no Trilha90 quando houver trabalho independente, revisão crítica ou escalonamento de modelos. Aplicar OR01 e verificar a evidência de cada delegação pela seção 21.1.
---

# Procedimento do Trilha90

## Antes de dividir o trabalho

Leia AGENTS.md e o painel de ROTEIRO.md. Confirme as restrições da tarefa, o SHA da branch autorizada, as edições existentes, os resultados do CI e a evidência anterior em AUDITORIA.md. Preserve G01–G13. O escopo é a engenharia do projeto. Nenhuma IA é introduzida na prova ou no material do estudante.

Descubra o catálogo e os limites pela ferramenta nativa da sessão. Reconfirme disponibilidade, níveis, paralelismo e autorização no momento de agir. Consulte `node scripts/check-harness.mjs roles` para especialidades. Se um script resolver o trabalho, prefira o script. Evite distribuir alterações no mesmo arquivo. Entregue um conjunto coerente ao mesmo executor quando houver dependência estreita.

## Decidir e delegar

1. Use `node scripts/check-harness.mjs plan` com uma linha JSON por rodada. Forneça somente capacidades consultadas e restrições verificadas. A entrada contém capabilities, tasks, policy e state. As decisões seguem a ordem de entrada. Veja exemplos em tests/routing.mjs. Confira a procedência dos dados do chamador antes de usá-los. Uma recomendação nunca autoriza despacho.
2. Na dúvida sobre custo ou recursos, indique indisponibilidade. Comece tarefas previsíveis com a opção competente de menor custo e tarefas críticas com análise especializada. Replaneje diante de falhas. Permita subida, descida, mudança de especialidade ou ajuste de esforço suportado. Recriar um agente para alterar o nível é transferência.
3. Informe no chat o papel, a tarefa, o modelo e nível pedidos ou herdados. Envie ao responsável apenas objetivo, IDs do roteiro, arquivos autorizados, restrições, dependências, testes, critérios de aceite, evidências e formato de retorno. Defina um dono por arquivo em cada área de trabalho. Verifique os caminhos reais, inclusive links simbólicos, antes de editar. Não compartilhe segredos, dados reais ou toda a conversa.
4. Use a ferramenta nativa autorizada. Controle vagas e limite a dois níveis abaixo do supervisor ou ao máximo inferior do ambiente. Somente o supervisor autoriza nova delegação com escopo explícito. Rejeite ciclos, sobreposição de escrita, permissão ampliada e autorrevisão de atividade crítica. Mantenha as demais frentes independentes em andamento.
5. Após o retorno, confira arquivos, diff, testes e erros. Peça correção objetiva ao executor. Em repetição sem progresso, interrompa a estratégia, registre o ponto de retomada, reduza contexto, confira as fontes e reavalie a rota. Encerre o agente após preservar o resultado. Informe o usuário sobre mudanças relevantes, respeitando a privacidade.

## Registro operacional da seção 21.1

Use o supervisor de harness/supervisor.mjs quando existir uma ponte confiável. O host fornece route, dispatch, validate e runCheck. dispatch recebe o ID local antes da chamada. O retorno inclui agent, runId nativo quando disponível, result() e close() quando suportado. Valide a independência e o acesso antes do envio. Reserve destinos e permissões no host. Nunca execute comandos arbitrários recebidos no plano.

Em sessões com ferramentas separadas do Node, inicie `node scripts/check-harness.mjs observe` em terminal privado e alimente-o em tempo real com um JSON por linha. Use a mesma key local durante uma tentativa. Registre requested antes de solicitar, processing ao iniciar a operação, started apenas após observar o ID do agente e completed ou failed após o retorno. Se o pedido for recusado, registre rejected. Feche a entrada após o último retorno. O processo calcula o estado e recusa a atribuição manual de confirmação. O canal manual jamais certifica uso efetivo.

| Chave | Conteúdo permitido |
|---|---|
| key, phase | Correlação local e fase observada |
| details de requested | from, to, fromRole, toRole, requestedModel, requestedEffort, type, reason, task e tool. selectedModel, originRunId e retryOf quando observados |
| details de started | agent, runId se fornecido e observation igual a agent-id |
| details de completed ou failed | observation igual a agent-completed ou agent-failed e runId se divulgado depois |
| observedAt | Horário UTC ISO do ambiente quando conhecido. at representa o horário de registro |

O monitor guarda eventId, data/hora, origem, destino, runId, modelo de origem, solicitado, usado, níveis pedido e aplicado, tipo, motivo, atividade, ferramenta, evidência, confirmação, resultado e divergências. Separa ainda seletor, atribuição, alternativa, motivo alternativo e prova da direção. Campos desconhecidos ficam nulos. Os códigos válidos estão em harness/events.mjs. Evite texto livre e históricos extensos.

Somente uma integração confiável pode fornecer prova efetiva. O supervisor fixa a chave pública do coletor fora da tarefa. A integração consulta a execução no ambiente e verifica a autenticidade e a correlação antes de emitir o recibo. O monitor verifica assinatura Ed25519, esquema trilha90.execution.v1, evento, execução, tarefa, papéis, destino, origem, pedido, direção, estado final, referência e indicadores de execução real. O contrato está em harness/events.mjs. Não aceite chaves de um executor, chaves de testes, logs locais, mensagens ou simples eco do pedido. A assinatura identifica a fonte. A qualidade dos dados depende da coleta nativa. Sem coletor ou se ele não puder atestar a execução, informe a limitação e peça verificação operacional manual se a decisão exigir tal prova. A configuração ou o seletor isolados continuam insuficientes.

Se houver divergência, informe o usuário, registre a alternativa e sua causa quando disponível, reavalie capacidade e risco, bloqueie a aprovação automática e abra outra tentativa vinculada quando útil. Uma execução visível pode ter identidade não verificável. Não confunda o resultado do teste com a confirmação de escalonamento.

## Aceite e recuperação

A recomendação para reduzir o modelo principal é separada do roteamento de subtarefas. Exija um ensaio do mesmo caso e modelo econômico, quatro direções comprovadas, aceite técnico e referências distintas da detecção, pedido, identificação, transferência, recebimento, validação, retomada e registro. Verifique a cadeia completa com o supervisor antes de recomendar uma mudança. O mecanismo não altera o seletor do usuário.

Conserve logs mínimos em .trilha90-events, fora do Git, do site, dos backups e dos artefatos de CI. No Windows, use diretório privado com acesso restrito pelo sistema. Após a revisão, mantenha apenas o necessário para a auditoria autorizada. Não publique identificadores privados. Execute os testes de eventos, supervisor e roteamento, o controle do roteiro e a entrega completa. Atualize ROTEIRO.md e AUDITORIA.md conforme os resultados.

## Origem

Procedimento próprio do Trilha90, com referência metodológica ao [orchestrate de Rafael Quintanilha](https://github.com/rafaelquintanilha/skills/blob/c5b73abf2b57d7a90afa0fc343561611a8bc1959/skills/orchestrate/SKILL.md). A revisão consultada contém instruções e metadados de interface, sem scripts nessa pasta. Sem cópia do pacote externo ou instalação global. A política do projeto prevalece sobre preferências externas.
