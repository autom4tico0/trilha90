# Trilha90

Esta evolução parte da versão 3 do próprio site, commit `88deceaa7a067ae6085ee4a405d33c9bb5797ca8`. O aplicativo instalado e o navegador usam a mesma API de progresso. O vínculo com o site original é importante porque a identificação da conta depende dele.

## Instalação e uso

1. Abra o [Trilha90](https://trilha90-sorocaba-fcc.solarjewel128.chatgpt.site) no navegador e entre na sua conta.
2. No menu lateral, escolha **Instalar Trilha90**. No Android, use o botão de instalação quando disponível ou o menu do Chrome. No iPhone ou iPad, abra o Safari e use **Compartilhar → Adicionar à Tela de Início**.
3. Abra o aplicativo instalado com acesso à internet. Confira se o seu histórico aparece. Se o sistema pedir autenticação novamente, entre na mesma conta.
4. Em um aparelho pessoal, abra **Estudo offline** e ative **Estudar sem internet**. Se usar também o navegador, confira a opção em cada um. Alguns sistemas separam o armazenamento do navegador e do aplicativo.
5. Para enviar alterações pendentes, abra o Trilha90 com conexão e aguarde **Sincronizado** no rodapé. Se houver conflito, exporte a cópia do aparelho em **Configurações → Exportar meus dados** antes de escolher qual manter.

Quem usa o mesmo perfil do navegador tem acesso à cópia offline quando a opção está ativa. Evite ativá-la em aparelhos compartilhados. O sistema pode apagar dados locais se faltar espaço. Antes de desinstalar ou limpar os dados do navegador, sincronize os registros e exporte o histórico.

O painel, o plano, os tópicos, as questões, os simulados e o caderno de erros usam os componentes originais. Para abrir links externos, importar PDFs e usar serviços on-line de voz, mantenha uma conexão. O cronômetro do simulado continua correndo sem internet até você pausar ou entregar a prova.

## Código e dados

- `app/page.tsx`, `app/views.tsx` e `app/simulated.tsx` concentram os fluxos de estudo. `app/engine.ts` calcula o cronograma e o Pareto.
- Os 300 itens autorais de `app/questions/` ficam no histórico. Novas atividades consultam as provas originais de Sorocaba em `app/papers.ts`. A prova anterior da Vunesp e o modelo-alvo FCC são modalidades distintas. A meta pessoal continua em 45 acertos de 50.
- O Worker mantém a tabela D1 `progress` e a associação `DB`. A API usa a versão do registro para detectar conflitos. O campo adicional de conta protege o reenvio de edições offline após troca de usuário. A API continua aceitando clientes anteriores.
- O formato de `app/storage.ts` e as chaves `trilha90.v1` e `trilha90.theme` foram mantidos. A preferência de abertura offline fica em `trilha90.offline`.
- `npm run build` também executa `scripts/build-offline.mjs`. Esse passo gera a entrada React estática e o service worker em `dist/client`. O cache contém apenas arquivos estáticos. O navegador consulta a rede primeiro ao abrir o painel. A tela offline entra em cena se a rede falhar. A API e as páginas de autenticação ficam fora do cache.
- Veja [RESTAURAR.md](RESTAURAR.md) para gerar, conferir e restaurar o aplicativo. A opção **Copiar site** fica em Configurações. A exportação individual de dados do estudante é separada e deve ser mantida privada.

## Verificação local

Use Node.js 22.13 ou superior. Na raiz do repositório, execute os comandos na ordem indicada.

```sh
npm run install:ci
node_modules/.bin/tsc --noEmit
npm run build
node --import tsx --test tests/*.mjs
```

Os testes de integração usam um D1 temporário no Miniflare. A instalação e o acesso offline devem ser conferidos em um endereço HTTPS com a versão de produção. Para verificar uma atualização, feche as janelas do aplicativo e abra novamente com internet.

## Próxima etapa para Android e iOS

Antes de distribuir pelas lojas, valide a instalação e a retomada de uma sessão em aparelhos reais. Verifique a autenticação, o histórico após troca de dispositivo, o retorno de uma prova pausada e o conflito entre duas sessões. A prioridade é manter a identidade da conta e a API de progresso. Se um aplicativo nativo usar outra origem, defina e teste o vínculo da conta antes de habilitar gravações no D1.

Para evoluir a interface, use o Duolingo como referência para a próxima atividade do dia, o Notion para a organização de anotações por tópico e o Qconcursos para filtros e revisão dos erros. Preserve as métricas de cada cargo e a meta de 90%.
