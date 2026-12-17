CAPITULOS.push({
  id: "cap1", numero: 1, titulo: "Introdução", paginas: "1–56",
  introducao: "Para que servem as redes, como elas são classificadas (PAN, LAN, MAN, WAN, internets), exemplos reais (Internet, telefonia móvel, WiFi), como o software de rede é organizado em camadas e protocolos, os modelos OSI e TCP/IP, quem faz os padrões e as questões sociais envolvidas.",
  topicos: [
    { id: "usos", secao: "1.1", titulo: "Usos de redes de computadores", blocos: [
      { tipo: "texto", html: "O livro abre mostrando por que as redes importam: <strong>acesso à informação</strong>, <strong>comunicação entre pessoas</strong>, <strong>comércio eletrônico</strong>, <strong>entretenimento</strong> e a <strong>Internet das Coisas (IoT)</strong>." },
      { tipo: "definicoes", itens: [
        ["Modelo cliente-servidor", "Os dados ficam em computadores potentes (servidores) e os usuários os acessam a partir de máquinas mais simples (clientes). O cliente envia uma solicitação pela rede e o servidor devolve uma resposta. É o modelo da Web."],
        ["Peer-to-peer (P2P)", "Não há separação fixa entre clientes e servidores: cada participante pode se comunicar com os outros e compartilhar conteúdo. Ex.: BitTorrent."],
        ["Comércio eletrônico", "Compras on-line em catálogos de milhares de empresas, suporte técnico on-line, acesso a bancos e aplicações financeiras (\"fintech\") para pagar contas e fazer transferências."],
        ["IoT", "Computação embutida em objetos do dia a dia (medidores, termostatos, câmeras, eletrodomésticos) conectados à rede."]
      ]},
      { tipo: "texto", html: "Com a comunicação vieram também <strong>preocupações com privacidade</strong>: o mesmo avanço que permite novas aplicações permite coletar dados das pessoas." }
    ]},
    { id: "tipos", secao: "1.2", titulo: "Tipos de redes de computadores", blocos: [
      { tipo: "texto", html: "O livro descreve as redes pelo <strong>papel que cumprem</strong> na Internet:" },
      { tipo: "definicoes", itens: [
        ["Redes de banda larga (acesso)", "Levam a Internet até a casa do usuário: DSL pela linha telefônica, cabo (HFC) e fibra até a casa."],
        ["Redes móveis e sem fio", "Telefonia celular e WiFi. Permitem acesso em movimento; serviços ligados à localização (GPS)."],
        ["Redes de provedor de conteúdo", "Data centers e CDNs de empresas como Google, Netflix e Akamai, que hospedam e distribuem conteúdo perto dos usuários."],
        ["Redes de trânsito", "Backbones de ISPs que transportam tráfego entre redes que não estão ligadas diretamente."],
        ["Redes corporativas (comerciais)", "Redes internas de empresas, muitas vezes interligadas por VPN (rede privada virtual) entre filiais."]
      ]}
    ]},
    { id: "escalas", secao: "1.3", titulo: "Tecnologia de redes: das locais às globais", blocos: [
      { tipo: "texto", html: "Dois critérios classificam as redes: a <strong>tecnologia de transmissão</strong> (enlaces <strong>ponto a ponto</strong> ou <strong>broadcast</strong>) e a <strong>escala</strong> (distância)." },
      { tipo: "tabela", titulo: "Classificação por escala", cabecalho: ["Distância entre processadores", "Exemplo de localização", "Tipo"], linhas: [
        ["1 m", "Mesa de trabalho", "PAN (rede pessoal)"],
        ["10 m a 1 km", "Sala, prédio, campus", "LAN (rede local)"],
        ["10 km", "Cidade", "MAN (rede metropolitana)"],
        ["100 a 1.000 km", "País, continente", "WAN (rede a longa distância)"],
        ["10.000 km", "Planeta", "A Internet"]
      ]},
      { tipo: "definicoes", itens: [
        ["Ponto a ponto", "Liga um par de máquinas. Um pacote pode passar por várias máquinas intermediárias. Com um só transmissor e um só receptor é chamado <em>unicasting</em>."],
        ["Broadcast", "Um canal compartilhado por todas as máquinas: um pacote enviado por uma é recebido por todas. Também existe <em>multicasting</em> (para um grupo)."],
        ["PAN", "Ex.: Bluetooth ligando teclado, fone e mouse ao computador; RFID."],
        ["LAN", "Em um prédio ou campus. Sem fio: IEEE 802.11 (WiFi), com pontos de acesso (AP). Com fio: Ethernet (IEEE 802.3) com switches. Uma LAN física pode ser dividida em LANs lógicas: <strong>VLANs</strong>."],
        ["MAN", "Cobre uma cidade. Ex.: redes de TV a cabo usadas para Internet."],
        ["WAN", "Cobre um país ou continente. Os <em>hosts</em> se ligam a uma <strong>sub-rede</strong> formada por <strong>linhas de transmissão</strong> e <strong>elementos de comutação (roteadores)</strong>. Variantes: VPN sobre a Internet e SD-WAN."],
        ["Internet (rede interligada)", "Conjunto de redes diferentes interconectadas. A máquina que liga redes diferentes e converte entre elas é um <strong>gateway</strong>; no nível de rede, o <strong>roteador</strong>."]
      ]},
      { tipo: "texto", html: "Em LANs com broadcast é preciso decidir quem usa o canal: a <strong>alocação estática</strong> divide o tempo em fatias fixas; a <strong>alocação dinâmica</strong> pode ser centralizada ou descentralizada. A Ethernet clássica era um cabo compartilhado; a comutada usa switches." }
    ]},
    { id: "exemplos", secao: "1.4", titulo: "Exemplos de redes", blocos: [
      { tipo: "lista", titulo: "A Internet", itens: [
        "Nasceu da <strong>ARPANET</strong> (Departamento de Defesa dos EUA, final dos anos 1960), uma rede de comutação de pacotes pensada para sobreviver a falhas. Depois vieram a NSFNET e a abertura comercial.",
        "Arquitetura: o usuário se liga a um <strong>ISP</strong> pela <strong>rede de acesso</strong> (DSL, cabo, fibra/FTTH, celular). O ISP tem <strong>POPs</strong> (pontos de presença) e se liga a outros ISPs em <strong>IXPs</strong> (pontos de troca de tráfego).",
        "<strong>Peering</strong>: dois ISPs trocam tráfego entre si sem cobrar. <strong>Trânsito</strong>: um ISP paga a outro para alcançar o resto da Internet. No topo ficam os ISPs de nível 1 (tier 1).",
        "Data centers e <strong>CDNs</strong> trazem o conteúdo para perto do usuário; a <strong>computação em nuvem</strong> roda serviços nesses data centers.",
        "A Internet atual é, na prática, milhares de redes usando a pilha TCP/IP."
      ]},
      { tipo: "lista", titulo: "Redes de telefonia móvel", itens: [
        "Gerações: 1G analógica, 2G digital (GSM), 3G (UMTS, voz e dados), 4G (LTE, núcleo todo em comutação de pacotes), 5G.",
        "Arquitetura: <strong>RAN</strong> (rede de acesso por rádio: antenas e estações-base, eNodeB no 4G) e <strong>núcleo</strong> (EPC no 4G).",
        "A área é dividida em <strong>células</strong>; ao mudar de célula ocorre o <strong>handover</strong> (handoff). O espectro é reutilizado em células não vizinhas.",
        "Identificação pelo <strong>SIM</strong>; o 5G usa células menores, MIMO maciço e muito mais espectro."
      ]},
      { tipo: "lista", titulo: "Redes sem fio (WiFi, IEEE 802.11)", itens: [
        "Funciona com <strong>ponto de acesso (AP)</strong> ou em modo <em>ad hoc</em> entre computadores.",
        "Problemas típicos do rádio: <strong>desvanecimento por múltiplos caminhos</strong>, alcance desigual, e o transmissor não consegue ouvir uma colisão enquanto transmite. Por isso usa <strong>CSMA/CA</strong> (evitar colisões) em vez de detectá-las.",
        "Versões: 802.11b, a, g, n (MIMO), ac, ax (WiFi 6). Segurança: WEP (quebrado) → WPA2 (802.11i)."
      ]}
    ]},
    { id: "protocolos", secao: "1.5", titulo: "Protocolos de rede", blocos: [
      { tipo: "lista", titulo: "Objetivos de projeto", itens: [
        "<strong>Confiabilidade</strong>: detectar e corrigir erros, encontrar caminhos que funcionem (roteamento).",
        "<strong>Alocação de recursos</strong>: multiplexação estatística, controle de fluxo (receptor lento) e de congestionamento (rede sobrecarregada).",
        "<strong>Evolução</strong>: camadas, endereçamento/nomes, crescimento (escalabilidade).",
        "<strong>Segurança</strong>: confidencialidade, autenticação, integridade."
      ]},
      { tipo: "definicoes", itens: [
        ["Camada", "Cada camada oferece serviços à camada de cima e esconde dela os detalhes de como isso é feito."],
        ["Protocolo", "Acordo entre as partes (camada n de uma máquina com a camada n da outra) sobre como a comunicação acontece. As entidades que conversam na mesma camada são <strong>pares (peers)</strong>."],
        ["Interface", "Define as operações e serviços que a camada de baixo oferece à de cima."],
        ["Arquitetura de rede", "Conjunto de camadas e protocolos. A lista de protocolos usados por um sistema, um por camada, é a <strong>pilha de protocolos</strong>."],
        ["Encapsulamento", "Cada camada acrescenta seu <strong>cabeçalho</strong> (e às vezes um final, <em>trailer</em>) à mensagem que recebe de cima."]
      ]},
      { tipo: "texto", html: "<strong>Orientado a conexões</strong> funciona como o sistema telefônico: estabelece, usa e libera a conexão; os dados chegam em ordem. <strong>Não orientado a conexões</strong> funciona como o correio: cada mensagem (<strong>datagrama</strong>) leva o endereço completo e é roteada sozinha. Serviços podem ser <strong>confiáveis</strong> (com confirmação) ou não; um serviço não confiável e sem conexão é chamado de <strong>datagrama</strong>, e há também o <strong>datagrama com confirmação</strong> e a <strong>solicitação-resposta</strong>." },
      { tipo: "lista", titulo: "Primitivas de serviço (Figura 1.29)", itens: [
        "<code>LISTEN</code>: servidor fica bloqueado esperando uma conexão.",
        "<code>CONNECT</code>: cliente pede para estabelecer conexão.",
        "<code>ACCEPT</code>: servidor aceita a conexão.",
        "<code>RECEIVE</code>: bloqueia esperando uma mensagem.",
        "<code>SEND</code>: envia uma mensagem.",
        "<code>DISCONNECT</code>: encerra a conexão."
      ]},
      { tipo: "prova", itens: [
        "<strong>Serviço</strong> = o que a camada oferece para cima (as operações). <strong>Protocolo</strong> = as regras de formato e significado das mensagens trocadas entre pares. Pode-se trocar o protocolo sem mudar o serviço.",
        "Exemplo de serviço com fluxo de bytes vs. sequência de mensagens: num fluxo de bytes os limites das mensagens não são preservados."
      ]}
    ]},
    { id: "modelos", secao: "1.6", titulo: "Modelos de referência: OSI e TCP/IP", blocos: [
      { tipo: "tabela", titulo: "Modelo OSI (7 camadas)", cabecalho: ["Nº", "Camada", "Função"], linhas: [
        ["7", "Aplicação", "Protocolos usados pelas aplicações (ex.: HTTP)."],
        ["6", "Apresentação", "Sintaxe e semântica dos dados (codificação comum)."],
        ["5", "Sessão", "Controle de diálogo, sincronização (pontos de verificação)."],
        ["4", "Transporte", "Fim a fim: divide os dados em unidades, entrega ao processo certo, pode garantir ordem e ausência de erros."],
        ["3", "Rede", "Rotear pacotes da origem ao destino; congestionamento; interligar redes diferentes."],
        ["2", "Enlace de dados", "Transformar a linha física em linha sem erros não detectados; quadros; controle de acesso ao meio (subcamada MAC)."],
        ["1", "Física", "Transmitir bits brutos pelo canal."]
      ]},
      { tipo: "texto", html: "Os três conceitos centrais do OSI são <strong>serviços, interfaces e protocolos</strong>; sua maior contribuição foi deixar clara a diferença entre eles." },
      { tipo: "tabela", titulo: "Modelo TCP/IP", cabecalho: ["Camada", "O que faz", "Protocolos"], linhas: [
        ["Aplicação", "Protocolos de alto nível (não há sessão nem apresentação).", "HTTP, SMTP, DNS, RTP"],
        ["Transporte", "Comunicação fim a fim.", "TCP (confiável, com conexão), UDP (sem conexão, sem confiabilidade)"],
        ["Internet (inter-redes)", "Pacotes independentes, entregues possivelmente fora de ordem.", "IP, ICMP"],
        ["Enlace", "Interface com o enlace físico; mais uma interface do que uma camada.", "Ethernet, 802.11, DSL, SONET"]
      ]},
      { tipo: "lista", titulo: "Críticas", itens: [
        "<strong>OSI</strong>: momento ruim (chegou depois do TCP/IP), tecnologia ruim (sessão e apresentação quase vazias; enlace e rede sobrecarregadas), implementações ruins, política ruim (visto como imposição de governos).",
        "<strong>TCP/IP</strong>: não separa bem serviço, interface e protocolo; não é um modelo genérico; a camada de enlace não é uma camada de verdade; não separa físico e enlace; alguns protocolos são remendos (ex.: TELNET, feito para um teletipo de 10 caracteres/s, ainda é usado)."
      ]},
      { tipo: "texto", html: "<strong>O modelo usado no livro</strong> é híbrido, com <strong>5 camadas</strong>: física, enlace, rede, transporte e aplicação. O forte do OSI é o modelo; o forte do TCP/IP são os protocolos." }
    ]},
    { id: "padroes", secao: "1.7", titulo: "Padronização de redes", blocos: [
      { tipo: "texto", html: "Padrões podem ser <strong>de facto</strong> (surgem do uso, ex.: HTTP no início) ou <strong>de jure</strong> (aprovados por um órgão formal). Muitas implementações de referência hoje são de código aberto." },
      { tipo: "definicoes", itens: [
        ["ITU (ITU-T)", "União Internacional de Telecomunicações, agência da ONU. O setor ITU-T padroniza telefonia e comunicação de dados; o ITU-R cuida de rádio."],
        ["ISO", "Organização Internacional de Padronização. Os EUA são representados pelo ANSI. Fez o modelo OSI."],
        ["IEEE", "Maior organização profissional do mundo. Comitê <strong>802</strong> padroniza LANs: 802.3 Ethernet, 802.11 WiFi, 802.15 (Bluetooth), 802.1Q VLANs."],
        ["IAB / IETF / IRTF", "Padrões da Internet. A IETF trabalha em engenharia de curto prazo (grupos de trabalho); a IRTF em pesquisa de longo prazo. Os documentos são <strong>RFCs</strong>."],
        ["Caminho de um padrão na IETF", "Proposta → <strong>Proposed Standard</strong> (precisa de uma ideia bem explicada e interesse) → <strong>Internet Standard</strong> (após implementações testadas e uso)."],
        ["W3C", "Padrões da Web (HTML, CSS etc.)."]
      ]}
    ]},
    { id: "sociais", secao: "1.8–1.9", titulo: "Questões sociais e unidades de medida", blocos: [
      { tipo: "lista", itens: [
        "<strong>Discurso on-line</strong>: moderação de conteúdo nas plataformas.",
        "<strong>Neutralidade da rede</strong>: os ISPs devem dar a mesma qualidade a um tipo de tráfego, não importa quem fornece o conteúdo. Quatro regras: (1) sem bloqueio; (2) sem repressão (reduzir a velocidade de propósito); (3) sem priorização paga; (4) transparência sobre práticas razoáveis de gerenciamento. Ela não proíbe toda priorização: priorizar tráfego em tempo real, por exemplo, pode fazer sentido.",
        "<strong>Segurança</strong>: ataques DDoS com botnets, phishing.",
        "<strong>Privacidade</strong>: cookies, rastreamento, identificação do usuário.",
        "<strong>Desinformação e fake news</strong>."
      ]},
      { tipo: "tabela", titulo: "Unidades usadas no livro", cabecalho: ["Grandeza", "Convenção"], linhas: [
        ["Taxas de dados (bits/s)", "Potências de 10: 1 kbps = 10<sup>3</sup>, 1 Mbps = 10<sup>6</sup>, 1 Gbps = 10<sup>9</sup>, 1 Tbps = 10<sup>12</sup> bits/s"],
        ["Tamanhos de memória/disco (bytes)", "Potências de 2: 1 KB = 2<sup>10</sup>, 1 MB = 2<sup>20</sup>, 1 GB = 2<sup>30</sup>, 1 TB = 2<sup>40</sup> bytes"],
        ["Tempo", "ms = 10<sup>−3</sup> s, μs = 10<sup>−6</sup> s, ns = 10<sup>−9</sup> s"]
      ]},
      { tipo: "alerta", html: "Uma linha de 1 Mbps transmite 10<sup>6</sup> bits por segundo, não 2<sup>20</sup>. Já 1 KB de memória são 1.024 bytes. Não misture os dois sistemas nas contas." }
    ]}
  ],
  questoes: [
    { id: "c1q01", tipo: "unica", enunciado: "Pela classificação por escala do livro, uma rede que cobre uma cidade, como a rede de TV a cabo usada para acesso à Internet, é uma:",
      opcoes: ["PAN", "LAN", "MAN", "WAN"], correta: [2],
      explicacao: "MAN (rede metropolitana) cobre uma cidade, por volta de 10 km. A TV a cabo é o exemplo clássico do livro.", ref: "§ 1.3.4" },
    { id: "c1q02", tipo: "unica", enunciado: "Qual alternativa descreve corretamente a diferença entre serviço e protocolo?",
      opcoes: ["Serviço é o formato dos pacotes; protocolo é a interface entre camadas.", "Serviço é o conjunto de operações que uma camada oferece à camada de cima; protocolo são as regras que os pares da mesma camada usam para trocar mensagens.", "Os dois termos são sinônimos no modelo OSI.", "Protocolo é o que a camada oferece para cima; serviço é implementado só no hardware."], correta: [1],
      explicacao: "O serviço diz o que a camada faz para quem está acima; o protocolo diz como os pares implementam isso. É possível trocar o protocolo sem alterar o serviço.", ref: "§ 1.5.5" },
    { id: "c1q03", tipo: "unica", enunciado: "Quantas camadas tem o modelo que o livro usa como base para organizar os capítulos?",
      opcoes: ["4", "5", "7", "8"], correta: [1],
      explicacao: "É um modelo híbrido de 5 camadas: física, enlace, rede, transporte e aplicação (o OSI sem sessão e apresentação, com os protocolos do TCP/IP).", ref: "§ 1.6.5" },
    { id: "c1q04", tipo: "multipla", enunciado: "Quais camadas existem no modelo OSI, mas não aparecem como camadas próprias no modelo TCP/IP?",
      opcoes: ["Sessão", "Transporte", "Apresentação", "Rede"], correta: [0, 2],
      explicacao: "O TCP/IP não tem camadas de sessão e apresentação: o que for necessário delas fica a cargo da aplicação.", ref: "§ 1.6.1–1.6.2" },
    { id: "c1q05", tipo: "vf", enunciado: "Em um serviço não orientado a conexões, cada mensagem carrega o endereço de destino completo e é roteada de forma independente das demais.",
      correta: true,
      explicacao: "É o modelo do correio: cada datagrama é independente. Por isso eles podem chegar fora de ordem.", ref: "§ 1.5.3" },
    { id: "c1q06", tipo: "unica", enunciado: "Uma linha de comunicação de 10 Mbps transmite quantos bits por segundo, segundo as convenções do livro?",
      opcoes: ["10.485.760", "10.000.000", "1.048.576", "10.240.000"], correta: [1],
      explicacao: "Taxas de dados usam potências de 10: 10 Mbps = 10 × 10⁶ = 10.000.000 bits/s. Potências de 2 são só para tamanhos de memória (KB, MB...).", ref: "§ 1.9" },
    { id: "c1q07", tipo: "unica", enunciado: "Qual organização padroniza as LANs Ethernet (802.3) e WiFi (802.11)?",
      opcoes: ["ITU-T", "IETF", "IEEE", "W3C"], correta: [2],
      explicacao: "O comitê 802 do IEEE padroniza as LANs e MANs. A IETF faz os padrões da Internet (RFCs) e o ITU-T os de telecomunicações.", ref: "§ 1.7.3" },
    { id: "c1q08", tipo: "unica", enunciado: "Quando dois ISPs trocam tráfego entre si diretamente, sem um pagar ao outro, o acordo é chamado de:",
      opcoes: ["Trânsito", "Peering", "Multihoming", "Backhaul"], correta: [1],
      explicacao: "Peering é a troca de tráfego sem cobrança, normalmente em um IXP. Em trânsito, um ISP paga a outro para alcançar o resto da Internet.", ref: "§ 1.4.1" },
    { id: "c1q09", tipo: "unica", enunciado: "Qual primitiva de serviço o servidor executa para indicar que está pronto para aceitar conexões de entrada, ficando bloqueado até chegar um pedido?",
      opcoes: ["CONNECT", "ACCEPT", "LISTEN", "RECEIVE"], correta: [2],
      explicacao: "LISTEN bloqueia o servidor até surgir um pedido de conexão. O cliente usa CONNECT; o servidor então usa ACCEPT.", ref: "§ 1.5.4" },
    { id: "c1q10", tipo: "multipla", enunciado: "Quais destas são críticas que o livro faz ao modelo e aos protocolos TCP/IP?",
      opcoes: ["Não diferencia com clareza serviço, interface e protocolo.", "A camada de enlace (host-rede) é mais uma interface do que uma camada de verdade.", "Tem camadas demais, como sessão e apresentação quase vazias.", "Não separa a camada física da camada de enlace."], correta: [0, 1, 3],
      explicacao: "Camadas quase vazias (sessão e apresentação) são uma crítica ao OSI, não ao TCP/IP.", ref: "§ 1.6.3–1.6.4" },
    { id: "c1q11", tipo: "vf", enunciado: "Um enlace de broadcast é aquele em que um pacote enviado por uma máquina é recebido por todas as outras ligadas ao mesmo canal.",
      correta: true,
      explicacao: "Em redes de broadcast o canal é compartilhado; cada máquina verifica o endereço para saber se o pacote é para ela.", ref: "§ 1.3" },
    { id: "c1q12", tipo: "unica", enunciado: "No 4G (LTE), qual foi a principal mudança em relação às gerações anteriores?",
      opcoes: ["A voz passou a ser analógica de novo.", "O núcleo da rede passou a ser inteiramente de comutação de pacotes.", "O fim do uso de células e de handover.", "A troca do rádio por fibra até o celular."], correta: [1],
      explicacao: "A grande inovação do 4G foi o núcleo comutado por pacotes; até a voz passa a ir sobre a rede de pacotes.", ref: "§ 1.4.2" },
    { id: "c1q13", tipo: "unica", enunciado: "Por que o WiFi (802.11) usa CSMA/CA em vez de detectar colisões como a Ethernet clássica?",
      opcoes: ["Porque o rádio é sempre full-duplex.", "Porque um transmissor de rádio normalmente não consegue ouvir uma colisão enquanto transmite, e o alcance das estações é desigual.", "Porque o 802.11 só tem duas estações por rede.", "Porque o AP decide sozinho quem transmite em cada slot."], correta: [1],
      explicacao: "O sinal próprio abafa os outros e nem todas as estações se ouvem; por isso o 802.11 tenta evitar as colisões em vez de detectá-las.", ref: "§ 1.4.3" },
    { id: "c1q14", tipo: "unica", enunciado: "Qual destes é um motivo citado para o modelo OSI não ter vingado?",
      opcoes: ["Chegou depois que os protocolos TCP/IP já estavam muito difundidos (momento ruim).", "Tinha apenas 4 camadas.", "Não definia uma camada de transporte.", "Era propriedade de um único fabricante."], correta: [0],
      explicacao: "O livro cita momento ruim, tecnologia ruim, implementações ruins e política ruim.", ref: "§ 1.6.3" },
    { id: "c1q15", tipo: "vf", enunciado: "Neutralidade da rede significa que os ISPs podem cobrar dos provedores de conteúdo para dar prioridade ao tráfego deles.",
      correta: false,
      explicacao: "É o contrário: uma das quatro regras da neutralidade é justamente \"sem priorização paga\" (as outras: sem bloqueio, sem repressão e transparência).", ref: "§ 1.8.2" }
  ]
});
