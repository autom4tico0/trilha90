# Recuperação do Trilha90

Use um diretório novo. Os pacotes não incluem respostas dos alunos, contas, tokens, bancos de progresso, arquivos de ambiente nem o identificador da hospedagem.

## Cópia portátil

Extraia Trilha90-Dist.zip em uma pasta vazia. Sirva essa pasta via HTTPS ou, para conferir localmente, execute `python -m http.server 8000 --bind 127.0.0.1` nessa pasta e abra http://127.0.0.1:8000/. Abrir com duplo clique não carrega corretamente os módulos. A edição portátil usa uma chave local separada por origem. Para uma sessão em branco use outra origem ou um perfil de navegador limpo. Vídeos e PDFs externos precisam de conexão. O botão **Copiar site** fica em Configurações e regenera o ZIP após validar os arquivos.

## Fonte e JSON

Trilha90-Fonte.zip traz o código e a rotina de restauração. Com Node 22.13 ou superior rode `node scripts/restore.mjs Trilha90-Backup.json recuperado` informando os caminhos corretos. Se tiver apenas o JSON, extraia primeiro o texto da entrada `scripts/restore.mjs` de `source` de uma cópia confiável. O script verifica os hashes SHA-256 antes de gravar, recusa caminhos inseguros e cria `recuperado/dist` e `recuperado/fonte`. Os hashes detectam danos. Confira também a procedência do pacote.

Na pasta de fontes, siga o README para instalar as dependências com lockfile e preparar o ambiente. Execute `npm run release` para compilar, testar e renovar os quatro pacotes em `outputs`. A versão com sincronização exige hospedagem com autenticação e um D1 próprio inicializado pelas migrações. A edição portátil funciona sem esses serviços. Nunca exponha a pasta outputs como parte do site.

## Acervo

Trilha90-Conteudo.zip separa os catálogos, o índice das provas, gabaritos, referências de vídeo e arquivo histórico. Os arquivos em app/questions preservam o protótipo autoral exclusivamente para o histórico. As provas de Sorocaba de 2022 são consultadas nos cadernos originais por links. Aulas do YouTube e PDFs não são redistribuídos. Revise a classificação pedagógica e os links periodicamente.
