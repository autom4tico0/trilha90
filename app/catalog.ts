export type Topic={id:string,area:string,title:string,guide:string,weight:number};
export const official="https://noticias.sorocaba.sp.gov.br/wp-content/uploads/2026/12/4101-18-DE-DEZEMBRO-DE-2026-Edital-no-02_2026-Abertura-de-Inscricoes.pdf";
export const PREF="Prefeitura de Sorocaba";
export const names:Record<string,string>={ti:"Analista de Sistemas I",tel:"Telefonista Atendente",aud:"Auditor Fiscal de Tributos Municipais"};
export const shifts:Record<string,string>={ti:'Tarde',tel:'Manhã',aud:'Tarde'};
export const codes:Record<string,string>={ti:'08',tel:'07',aud:'11'};
function section(key:string,area:string,lines:string,weight=2):Topic[]{
 return lines.trim().split('\n').map((s,i)=>{const [title,guide]=s.split('|');return {id:key+(i+1),area,title,guide,weight}})
}
export const general=[
...section("p","Língua Portuguesa",`
Interpretação de textos|Identifique tema, tese e argumentos em dois gêneros diferentes. Separe informações explícitas, inferências justificadas e extrapolações.
Tipos e gêneros textuais|Compare uma notícia, uma instrução e um artigo de opinião. Distinga finalidade do gênero e sequência textual predominante.
Sentido das palavras no contexto|Troque uma expressão por um sinônimo e verifique o efeito. Identifique duplo sentido, conotação e sentido literal.
Ortografia e acentuação|Monte pares de grafias que confundem. Classifique palavras por sílaba tônica e justifique cada acento segundo a norma oficial.
Pontuação|Marque sujeitos, verbos e complementos antes de inserir vírgulas. Compare orações restritivas e explicativas.
Uso da crase|Verifique a regência e a presença do artigo feminino. Faça o teste com um termo masculino e revise casos proibidos e facultativos.
Classes e flexões das palavras|Classifique palavras pela função que têm na frase. Revise flexões de nomes e verbos, inclusive formas irregulares.
Pronomes e formas de tratamento|Substitua nomes por pronomes. Treine tratamento, concordância, próclise, mesóclise e ênclise.
Coesão e coerência|Localize referentes e conectores. Reescreva um parágrafo sem repetições e preserve as relações de causa, condição e contraste.
Tempos, modos e vozes verbais|Compare indicativo, subjuntivo e imperativo. Transforme a voz ativa em passiva e identifique agente, paciente e voz reflexiva.
Concordância nominal e verbal|Localize o núcleo de cada termo. Teste sujeito posposto, verbos impessoais, expressões partitivas e adjetivos.
Regência nominal e verbal|Liste nomes e verbos que pedem preposição. Compare usos de assistir, visar e preferir em frases completas.
Morfossintaxe da oração e do período|Separe oração e período. Localize termos essenciais, integrantes e acessórios e classifique os respectivos núcleos.
Coordenação e subordinação|Classifique as orações de um período composto e troque as conjunções mantendo a relação de sentido.
Reescrita de frases e parágrafos|Teste substituições e mudanças de ordem. Confira gramática, referentes, tempo verbal e sentido original.
Discurso direto, indireto e indireto livre|Converta um trecho de diálogo em relato. Observe as mudanças de pessoa, tempo e espaço e reconheça a voz do narrador.
Redação oficial e adequação da linguagem|Compare uma mensagem informal e um ofício. Ajuste vocabulário, impessoalidade, clareza e formalidade ao documento.`,1),
...section("m","Raciocínio Lógico-Matemático",`
Proposições e conectivos|Represente frases com proposições simples. Monte tabelas-verdade para conjunção, disjunção, condicional e bicondicional.
Negações e equivalências|Negue frases compostas com as leis de De Morgan. Compare uma condicional com sua contrapositiva e teste equivalências.
Relações e dedução lógica|Organize pessoas, locais, objetos e eventos em uma grade. Aplique as restrições e teste se as conclusões são necessárias.
Argumentos e hipóteses|Passe da linguagem verbal à matemática. Construa exemplos que satisfaçam as premissas e teste a validade das conclusões.
Sequências, tempo e espaço|Procure padrões numéricos e verbais. Resolva ordenação, orientação espacial, calendários, formação de conceitos e classificação de elementos.
Teoria dos conjuntos|Desenhe interseção, união, diferença e complemento. Resolva uma contagem com grupos sobrepostos.
Operações com inteiros e racionais|Calcule expressões com sinais, parênteses, as quatro operações e potências. Estime o resultado antes da conta.
Múltiplos e divisores|Fatore naturais e resolva problemas de repetição e agrupamento com MMC e MDC.
Frações|Simplifique, compare e opere com frações. Converta entre forma fracionária, decimal e percentual.
Razões, proporções e divisão proporcional|Monte razões com unidades compatíveis. Distribua um total em partes direta e inversamente proporcionais.
Regra de três simples|Identifique as grandezas, verifique se são diretas ou inversas e resolva problemas em dois passos.
Porcentagens, acréscimos e descontos|Use fatores multiplicativos em variações sucessivas. Reconstrua o valor inicial após um desconto.
Média, mediana, moda e amplitude|Ordene um conjunto de dados. Calcule média simples e ponderada, mediana, moda e amplitude e observe o efeito de um valor extremo.
Gráficos, infográficos e tabelas|Confira eixos, unidades, período e base de comparação. Extraia dados e diferencie variação percentual de pontos percentuais.`,1)
];
const ti=[
...section('a','Engenharia de software',`
Arquitetura de sistemas|Desenhe uma aplicação cliente-servidor em camadas. Compare monólito e microsserviços quanto a implantação, falhas e comunicação.
APIs REST e SOAP|Compare recursos, métodos HTTP, envelopes e contratos. Represente os mesmos dados em JSON e XML.
Engenharia de requisitos|Separe requisitos funcionais de restrições de qualidade. Pratique levantamento, validação, rastreabilidade e critérios de aceitação.
Qualidade e maturidade de software|Compare CMMI e MPS.BR. Relacione maturidade de processos, capacidade e melhoria contínua a exemplos concretos.
Metodologias de desenvolvimento|Contraste desenvolvimento sequencial, iterativo e incremental. Escolha um ciclo para requisitos incertos e justifique.
Prototipação, UX, UI e eMAG|Esboce uma tela. Verifique rótulos, contraste, navegação pelo teclado e mensagens de erro com o modelo brasileiro de acessibilidade.
Orientação a objetos e UML|Modele classes, objetos, herança, encapsulamento e polimorfismo. Compare diagramas de casos de uso, classes, sequência e atividade.
Testes e validação de sistemas|Escreva cenários de teste unitário, integração e aceitação. Explique como automatizar uma regressão.
Scrum, Kanban e XP|Compare responsabilidades, eventos, artefatos, limites de trabalho em andamento e práticas de programação.
DevOps e CI/CD|Descreva um fluxo de integração, testes, entrega e implantação contínua. Identifique onde aprovar e reverter uma versão.`),
...section('g','Projetos e processos',`
Fases e ciclos de um projeto|Ordene iniciação, planejamento, execução, monitoramento e controle e encerramento. Compare ciclos preditivo, ágil e híbrido.
Escopo, prazo, custo e qualidade|Construa uma EAP simples e identifique dependências, caminho crítico, orçamento e critérios de qualidade.
Riscos, aquisições e mudanças|Monte um registro com probabilidade, impacto e resposta. Descreva uma aquisição e o controle formal de uma mudança.
Pontos de função e métricas ágeis|Distinga arquivos lógicos, interfaces, entradas, consultas e saídas. Compare velocidade, tempo de ciclo e vazão.
Modelagem com BPMN 2.0|Desenhe um processo com eventos, atividades, piscinas, raias, decisões, mensagens e caminhos paralelos.
Análise e melhoria de processos|Identifique entrada, saída, responsável e cliente. Mapeie o estado atual e o desejado, defina KPIs e proponha uma melhoria mensurável.`),
...section('b','Banco de dados',`
Modelo entidade-relacionamento|Modele entidades, atributos, chaves, relacionamentos e cardinalidades. Passe do modelo conceitual para tabelas relacionais.
Projeto e normalização|Encontre dependências funcionais e anomalias. Decomponha uma tabela até a terceira forma normal e verifique as chaves.
SGBDs relacionais e NoSQL|Desenhe os componentes de um SGBD. Compare o modelo relacional aos modelos documento, chave-valor, colunar e grafo.
Consultas SQL|Treine SELECT, junções, subconsultas, filtros, agregações e ordenação. Compare WHERE e HAVING e revise DDL e DML.
PL/SQL|Estruture um bloco com declaração, execução e tratamento de exceções. Compare cursor, procedimento, função e gatilho.
Oracle, SQL Server e PostgreSQL|Compare administração, tipos e funções do Oracle 19c+, SQL Server 2019+ e PostgreSQL 15+. Revise mecanismos de acesso e integridade.
MySQL e MariaDB|Revise recursos, administração, restrições e segurança do MySQL 8+ e do MariaDB 10.11+. Compare índices e motores de armazenamento.
Transações, concorrência e recuperação|Aplique ACID e compare níveis de isolamento. Explique bloqueios, impasses, falhas, logs e recuperação.
Data warehouse, data lake e ETL|Compare armazenamento analítico e dados brutos. Desenhe um fluxo de extração e diferencie ETL e ELT.
Modelagem dimensional e BI|Modele fatos, dimensões, granularidade e medidas. Compare esquemas estrela e floco de neve em um projeto de BI.`),
...section('v','Governança de TI',`
ITIL 4|Represente o sistema de valor de serviço, a cadeia de valor e suas atividades. Diferencie incidente, problema, requisição e mudança.
Contratos públicos de TI|Examine na Lei 14.133/2021 os papéis de gestão e fiscalização. Relacione entregas, medição de serviço e aceite.
Inteligência artificial e IA generativa|Diferencie classificação, previsão e geração. Explique treinamento, inferência, vieses, alucinações e validação humana.`),
...section('l','Programação e ferramentas',`
Java e C#|Compare tipos, classes, interfaces, coleções, exceções e ambientes de execução. Leia dois pequenos trechos e antecipe a saída.
HTML5 e CSS3|Esboce um formulário com marcação semântica. Resolva exemplos de cascata, especificidade, box model e layout responsivo.
JavaScript e TypeScript|Compare escopo, closures, promessas e async/await. Tipifique objetos, parâmetros e funções com TypeScript.
Python 3 ou superior|Resolva problemas com listas, dicionários, conjuntos, compreensão, funções, classes e exceções.
Docker e Kubernetes|Diferencie imagem e contêiner. Relacione volumes e redes a pods, serviços e deployments.
React, React Native e Flutter|Compare componentes e widgets, estado, propriedades, renderização e plataformas de destino.
Git e controle de versão|Desenhe um histórico com ramificações. Distinga commit, merge, rebase, fetch, pull e reversão de mudanças.`),
...section('s','Servidores e desempenho',`
Servidores web e de aplicação|Diferencie IIS no Windows Server 2019+, Tomcat 9+, Apache HTTP Server 2.4+ e Nginx 1.24+. Associe funções a cada camada.
Alta disponibilidade e balanceamento|Desenhe uma arquitetura redundante. Explique verificações de saúde, failover, distribuição de carga e supervisão em produção.
Capacidade e escalabilidade|Analise CPU, memória, armazenamento e rede. Identifique gargalos e dimensione recursos usando expansão vertical e horizontal.
Monitoramento e testes de carga|Compare Zabbix, Prometheus e Grafana. Defina um cenário de carga no Apache JMeter e interprete latência, vazão e erros.`),
...section('o','Sistemas operacionais e nuvem',`
Processos e threads|Revise objetivos do sistema operacional, escalonamento, estados, sincronização, concorrência e troca de contexto.
Memória e entrada e saída|Relacione paginação, memória virtual, processos, dispositivos, buffers e interrupções.
Virtualização de servidores|Compare hipervisores e contêineres. Modele criação, configuração, alocação de recursos e ciclo de vida de uma máquina virtual.
Linux e Windows|Compare sistemas de arquivos, grupos, usuários e permissões em Debian, Ubuntu, Windows 11 e Windows Server 2019 e 2022.
LDAP e Active Directory|Relacione diretórios, domínios, unidades organizacionais, grupos e políticas. Estude implantação, administração e controle de acesso.
Computação em nuvem|Distribua responsabilidades entre cliente e provedor nos modelos IaaS, PaaS e SaaS.
VMware vSphere 8 ou superior|Relacione ESXi, vCenter, clusters, redes e datastores. Revise fundamentos, configuração e administração.`),
...section('d','Armazenamento e backup',`
CIFS, SMB e NFS|Compare compartilhamento de arquivos, permissões e uso em clientes Windows e Unix.
Níveis de RAID|Calcule capacidade útil e tolerância a falhas nos níveis 0, 1, 5, 6 e 10. Explique espelhamento, distribuição e paridade.
Políticas e arquiteturas de backup|Compare cópia completa, incremental, diferencial e snapshots. Planeje retenção e ensaio de restauração.
SAN, NAS, DAS e SDS|Compare acesso por bloco ou arquivo, conexão direta, rede dedicada e armazenamento definido por software.
Fibre Channel e FCP|Esquematize as camadas, as topologias usuais e o papel do FCP no transporte de comandos de armazenamento.`),
...section('r','Redes de computadores',`
TCP/IP, IPv4 e IPv6|Associe protocolos a camadas, compare endereçamento e exercite sub-redes. Revise funções de rede do Windows Server 2019+.
Meios de transmissão e Wi-Fi 6|Compare cabeamento, fibra óptica e transmissão sem fio. Revise alcance, interferência, capacidade e eficiência.
LAN, MAN, WAN e VLAN|Compare alcance físico e segmentação lógica em redes de dados e voz. Desenhe uma rede com segmentos separados.
Proxy, firewall e DMZ|Identifique o papel de cada componente em uma arquitetura de proteção de serviços públicos e internos.
Acesso remoto e VPN|Diferencie RDS, Terminal Server e redes privadas virtuais. Compare as aplicações de IPsec e SSL.
Gestão de redes, SLA e QoS|Associe servidores, aplicações e tipos de serviço. Planeje monitoramento de dispositivos e serviços com latência, jitter, vazão e perdas. Compare métodos de avaliação.`),
...section('i','Segurança da informação',`
Princípios, política e continuidade|Relacione sigilo, integridade, disponibilidade, autenticidade e não repúdio a controles. Estruture uma política e um plano de continuidade de negócios.
Riscos e proteção de rede|Classifique por finalidade firewall, DMZ, proxy, NAC, VPN, VLAN, antivírus, EDR e antispam. Diferencie prevenção, detecção e resposta.
Monitoramento de tráfego|Interprete indicadores de tráfego de serviços de internet. Identifique a finalidade de um analisador de protocolos em redes administradas.
Criptografia e identidade digital|Diferencie cifração simétrica e assimétrica. Associe certificados, assinaturas e funções hash a integridade, sigilo e autoria.
Controle de acesso, AAA e MFA|Separe autenticação, autorização e auditoria. Classifique fatores de autenticação forte e multifator.
LGPD, LAI e Governo Digital|Compare finalidades e aplicação das Leis 13.709/2018, 12.527/2011 e 14.129/2021, com as alterações pertinentes. Estude privacidade em serviços digitais.`),
...section('u','Suporte e produtividade',`
Suporte técnico e documentação|Monte um roteiro para diagnosticar e resolver falhas de hardware e software. Planeje manual, procedimento operacional e treinamento de usuários.
Office 2024 e LibreOffice 26.8|Exercite estilos, revisão e mala direta no Word e Writer. Compare referências, funções e filtros no Excel e Calc. Inclua Office LTSC 2024 e versões superiores.
Microsoft 365 e Google Workspace|Treine colaboração, edição e fórmulas no Word e Excel para a Web e no Documentos e Planilhas Google.
Inglês técnico|Leia um trecho de documentação de TI. Identifique instruções, condições, mensagens de erro, falsos cognatos e siglas.`)];

const tel=[
...section('t','Atendimento telefônico',`
Recepção e encaminhamento de chamadas|Simule a abertura de uma ligação. Identifique o setor, acolha o pedido, confirme o destino e explique a transferência.
Vocabulário telefônico|Monte um glossário com linha, tronco, ramal, espera, transferência, retorno, conferência e chamada externa.
Registro de chamadas|Preencha um recado com nome, contato, horário, solicitação e encaminhamento. Releia os dados essenciais para confirmar.
Equipamentos, siglas e operações|Descreva o uso de uma central PABX. Compare ligações internas e externas e simule consulta, retenção, transferência e conferência.
Técnicas de conversação e fraseologia|Pratique escuta ativa, perguntas claras, pedidos de espera e encerramento. Reformule respostas bruscas com cortesia.
Voz, postura e sigilo|Grave um atendimento de teste. Avalie intensidade, ritmo, dicção, entonação e pausas. Demonstre interesse, calma e discrição.
Intercomunicadores e rádios|Compare os meios de comunicação. Treine identificação, concisão, confirmação e alternância de fala.`),
...section('c','Comunicação e serviço público',`
Comunicação administrativa|Identifique emissor, receptor, mensagem, código, canal, contexto e retorno em um atendimento. Avalie se o objetivo foi atingido.
Barreiras, bloqueios e distorções|Simule falha de áudio, uso de jargão e informação incompleta. Pratique a reformulação e a checagem de entendimento.
Ética e consulta profissional|Resolva um pedido fora da sua competência. Identifique a fonte institucional adequada e quando consultar a chefia.
Responsabilidade com dados pessoais|Distinga informação pública e dado pessoal. Treine como confirmar autorização, coletar o mínimo necessário e preservar registros.
Atendimento ao público|Treine acolhimento, respeito, acessibilidade, imparcialidade e encaminhamento de reclamações. Evite prometer prazos desconhecidos.`),
...section('f','Noções de informática',`
Informática básica|Diferencie hardware, sistema operacional e aplicativos. Simule organização de pastas, navegação, e-mail e cuidados com arquivos e senhas.
Textos e planilhas|Registre contatos em tabela, use filtro e soma e prepare um comunicado com formatação e revisão de texto.`)];
const aud=[
...section('x','Direito Constitucional',`
Normas constitucionais e sua aplicação|Classifique exemplos de eficácia plena, contida e limitada na Constituição de 1988. Relacione eficácia e aplicabilidade.
Direitos e garantias fundamentais|Sistematize direitos individuais, coletivos, sociais e políticos. Associe cada garantia ao instrumento constitucional pertinente.
Organização federativa|Compare União, estados, Distrito Federal e municípios quanto a autonomia e competências.
Administração Pública na Constituição|Leia os dispositivos sobre princípios, ingresso, acumulação, remuneração e servidores. Faça um quadro de regras e exceções.
Fiscalização contábil, financeira e orçamentária|Compare controle interno e externo. Relacione fiscalização, prestação de contas e tribunais de contas.
Controle de constitucionalidade|Diferencie controle difuso e concentrado. Compare legitimados, objeto e efeitos dos instrumentos de controle.
Ordem econômica e financeira|Localize os princípios constitucionais e as formas de atuação do poder público. Examine a EC 132/2023 em contexto.`),
...section('y','Direito Administrativo',`
Poderes e deveres do administrador|Compare uso regular do poder, excesso de poder e desvio de finalidade. Associe deveres de atuação a casos concretos.
Administração direta e indireta|Distinga órgãos e entidades. Compare autarquias, fundações, empresas públicas e sociedades de economia mista.
Agentes e servidores públicos|Classifique agentes e respectivos vínculos. Revise ingresso, atribuições, deveres e responsabilidades.
Atos administrativos|Identifique elementos e atributos. Compare atos nulos, anuláveis, revogáveis e convalidáveis e os efeitos de cada decisão.
Poderes administrativos|Crie um caso de poder vinculado, discricionário, hierárquico, disciplinar, regulamentar e de polícia.
Responsabilidade civil do município|Estude conduta, dano, nexo causal, excludentes e ação regressiva com base em exemplos.
Improbidade administrativa|Organize sujeitos, condutas, elemento subjetivo e sanções. Consulte as alterações e os julgados pertinentes.`),
...section('j','Direito Tributário',`
Sistema tributário e princípios gerais|Leia as normas constitucionais tributárias. Diferencie competência, capacidade ativa e espécies de tributo.
Limitações ao poder de tributar|Resuma legalidade, anterioridade, isonomia e imunidades. Monte uma tabela com exceções.
Impostos federais, estaduais e distritais|Associe os impostos da União, dos estados e do Distrito Federal ao ente e à materialidade de cada um.
Impostos municipais|Compare IPTU, ITBI e ISS quanto a fato gerador, competência, contribuinte e base de cálculo.
Competência compartilhada e EC 132/2023|Mapeie as mudanças constitucionais da reforma, o IBS e a transição. Relacione estados, Distrito Federal e municípios.
Repartição das receitas tributárias|Desenhe os fluxos de distribuição entre entes. Separe competência para instituir e direito à receita.
CTN e obrigação tributária|Na Lei 5.172/1966 atualizada, estude o sistema, a legislação, a interpretação, as obrigações principal e acessória, os sujeitos e a responsabilidade.
CTN, crédito e administração tributária|Complete a leitura do Código. Compare lançamento, suspensão, extinção, exclusão, garantias, fiscalização, dívida ativa e certidões.
LC 87/1996|Revise o ICMS na Lei Kandir. Compare hipóteses de incidência, local da operação, sujeitos, créditos e alterações.
LC 101/2000|Estude planejamento, renúncia de receita, despesas, limites, transparência e controle na Lei de Responsabilidade Fiscal.
LC 105/2001|Organize regras de sigilo das operações financeiras, deveres e hipóteses de acesso a informações pela autoridade fiscal.
LC 116/2003|Examine o ISS, a lista de serviços e as alterações. Faça quadros de local de incidência, responsabilidade e base de cálculo.
LC 123/2006 e Resolução CGSN 140/2018|Relacione lei e regulamentação do Simples Nacional. Revise opção, exclusão, recolhimento, fiscalização e obrigações.
LC 214/2025|Mapeie a estrutura da lei e as regras de IBS, CBS e Imposto Seletivo. Identifique regimes diferenciados, específicos e transição.
LC 227/2026|Estude a estrutura do Comitê Gestor do IBS e as disposições sobre gestão, processo, distribuição e alterações legais.
LC 236/2026|Identifique as mudanças no CTN. Revise solução de controvérsias, consensualidade e processo administrativo tributário e aduaneiro.
Execução fiscal|Organize a Lei 6.830/1980 em um fluxo. Localize requisitos da certidão, citação, garantia, defesa e encerramento.`),
...section('z','Legislação de Sorocaba',`
Lei Orgânica de Sorocaba|Estude o texto municipal de 05/04/1990 atualizado. Marque competências, administração, tributação, orçamento e controle.
Lei 1.444/1966|Mapeie o sistema tributário municipal e suas atualizações. Relacione as normas gerais às leis específicas de cada tributo.
ITBI e Lei 3.185/1989|Examine a instituição do ITBI e o Decreto 19.175/2011. Destaque o art. 3º, VI, alínea a, com redação da Lei 9.430/2010.
IPTU e Lei 3.436/1990|Sistematize hipóteses de isenção e remissão, documentos e requisitos municipais.
Taxa de fiscalização e Lei 3.444/1990|Identifique fato gerador, responsáveis, cálculo e cobrança da taxa de fiscalização de instalação e funcionamento.
ISSQN e Lei 4.994/1995|Organize os serviços e as regras do imposto municipal. Compare o texto local atualizado com a lei complementar nacional.
Decretos 14.121/2004 e 27.034/2022|Estude o recolhimento do ISSQN no art. 23, § 2º, com a alteração da Lei 6.954/2003, e a regulamentação do art. 24-A, § 1º, da Lei 4.994/1995.
Processo tributário e Lei 11.482/2016|Esquematize o procedimento decorrente do lançamento de ofício e as competências do Conselho Municipal de Tributos.
Concilia Sorocaba e Lei 12.400/2021|Organize diretrizes tributárias, medidas de reparação e ressarcimento e procedimentos administrativos de conciliação.
Incentivos econômicos municipais|Relacione a Lei 12.099/2019 ao Decreto 25.826/2020. Compare beneficiários, requisitos e incentivos ao desenvolvimento econômico.
Parque Tecnológico de Sorocaba|Relacione a Lei 11.771/2018 e o Decreto 24.924/2019. Identifique instituições, empresas e condições para os incentivos.`),
...section('k','Contabilidade Geral',`
Objetivos e normas contábeis|Descreva conceito, usuários e campos de atuação. Relacione as Normas Brasileiras de Contabilidade aos pronunciamentos do CPC.
Ativo, passivo e patrimônio líquido|Classifique contas e justifique critérios de reconhecimento, mensuração e apresentação. Aplique a equação patrimonial.
Receitas e despesas|Identifique o período de competência. Registre fatos contábeis e mensure seus efeitos sobre o resultado.
Balanço patrimonial|Elabore um balanço simples com os grupos e classificações pertinentes. Confira a igualdade entre os totais.
DRE e mutações do patrimônio líquido|Monte a estrutura e a classificação das contas na DRE. Reconcilie o saldo inicial e o final na DMPL.`),
...section('h','Auditoria',`
Auditoria interna, independente e perícia|Compare objetivo, profissional responsável, campo de aplicação, destinatário e produto de cada trabalho.
Papéis de trabalho e evidências|Documente objetivo, procedimento, evidência e conclusão. Compare suficiência e adequação da evidência.
Fraude, erro e riscos|Diferencie distorção intencional e não intencional. Relacione riscos inerente, de controle e de detecção.
Amostragem em auditoria|Defina população, unidade, tipos de seleção, fatores de tamanho e critérios para avaliar e projetar resultados.
Procedimentos e testes de observância|Associe inspeção, confirmação, observação, recálculo e indagação aos objetivos. Diferencie testes de controles e procedimentos substantivos.
Estimativas e pareceres|Avalie premissas das estimativas contábeis. Compare cenários de opinião sem ressalva, com ressalva, adversa e abstenção.`)];
export const catalogs:Record<string,Topic[]>={ti:[...ti,...general],tel:[...tel,...general],aud:[...aud,...general]};
export const simplified=(s:string)=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
export function subjects(items:Topic[]){return [...new Set(items.map(t=>t.area))]}
export function role(text:string){
 const s=simplified(text);return /telefonista/.test(s)?'tel':/auditor/.test(s)?'aud':/analist.*sistema|analise de sistema/.test(s)?'ti':''
}

