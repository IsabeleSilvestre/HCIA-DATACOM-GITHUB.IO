CAPITULOS.push({
  id: "cap6", numero: 6, titulo: "A camada de transporte", paginas: "321–392",
  introducao: "A camada que oferece comunicação fim a fim entre processos: o serviço de transporte e os soquetes, estabelecimento e encerramento de conexões, controle de erros, de fluxo e de congestionamento (AIMD), o UDP, o RTP, o TCP em detalhe (cabeçalho, handshake, janela deslizante, timers, slow start, CUBIC), QUIC, BBR e questões de desempenho.",
  topicos: [
    { id: "servico", secao: "6.1", titulo: "O serviço de transporte", blocos: [
      { tipo: "texto", html: "A camada de transporte oferece um serviço de transferência de dados <strong>eficiente, confiável e econômico</strong> a <strong>processos</strong> (aplicações), independente da rede física. O hardware/software que faz isso é a <strong>entidade de transporte</strong> (normalmente no núcleo do sistema operacional). A unidade de dados trocada é o <strong>segmento</strong> (no OSI, TPDU)." },
      { tipo: "texto", html: "Por que ela existe se a camada de rede já entrega pacotes? O código de transporte roda <strong>nas máquinas dos usuários</strong>, enquanto a rede é dos operadores. Se a rede perde pacotes ou um roteador cai, o usuário não controla a rede, mas a camada de transporte pode detectar e corrigir isso. Ela torna o serviço <strong>mais confiável que a rede abaixo</strong> e dá às aplicações uma interface padronizada." },
      { tipo: "tabela", titulo: "Primitivas de um serviço de transporte simples", cabecalho: ["Primitiva", "Segmento enviado", "Significado"], linhas: [
        ["LISTEN", "(nenhum)", "Bloqueia até algum processo tentar se conectar"],
        ["CONNECT", "CONNECTION REQ.", "Tenta estabelecer uma conexão"],
        ["SEND", "DATA", "Envia informações"],
        ["RECEIVE", "(nenhum)", "Bloqueia até chegar um segmento de dados"],
        ["DISCONNECT", "DISCONNECTION REQ.", "Solicita o encerramento da conexão"]
      ]},
      { tipo: "tabela", titulo: "Soquetes de Berkeley (usados no TCP)", cabecalho: ["Primitiva", "Função"], linhas: [
        ["SOCKET", "Cria um ponto final de comunicação"],
        ["BIND", "Associa um endereço local (porta) ao soquete"],
        ["LISTEN", "Anuncia que aceita conexões e define o tamanho da fila"],
        ["ACCEPT", "Bloqueia até chegar uma tentativa de conexão (cria um novo soquete para ela)"],
        ["CONNECT", "Tenta estabelecer uma conexão (lado cliente)"],
        ["SEND / RECEIVE", "Envia / recebe dados pela conexão"],
        ["CLOSE", "Libera a conexão"]
      ]},
      { tipo: "texto", html: "O livro mostra um exemplo em C de um servidor de arquivos: o servidor faz <code>socket</code>, <code>bind</code>, <code>listen</code> e fica em loop de <code>accept</code>; o cliente faz <code>socket</code> e <code>connect</code>, envia o nome do arquivo e lê a resposta." }
    ]},
    { id: "elementos", secao: "6.2.1–6.2.3", titulo: "Endereçamento e gerenciamento de conexões", blocos: [
      { tipo: "texto", html: "Os protocolos de transporte parecem com os de enlace (controle de erros, sequência, fluxo), mas o ambiente é bem diferente: em vez de um fio, há uma <strong>rede inteira</strong>, que pode <strong>guardar e atrasar pacotes</strong>; é preciso endereçar o destino; o estabelecimento de conexão é complicado; e o número de conexões varia muito (buffers dinâmicos)." },
      { tipo: "definicoes", itens: [
        ["TSAP / porta", "Ponto de acesso ao serviço de transporte: na Internet, a <strong>porta</strong>. O endereço de rede (NSAP) é o IP. Um processo se liga a uma porta."],
        ["Portas conhecidas", "Serviços padrão ficam em portas fixas e conhecidas (ex.: 80 HTTP). Alternativas históricas: um <strong>servidor de processos</strong> (inetd) que escuta várias portas e cria o servidor certo, e um <strong>mapeador de portas</strong> (portmapper) que informa em qual porta está um serviço."],
        ["Duplicatas atrasadas", "Pacotes podem ficar presos na rede e reaparecer depois, inclusive pedidos de conexão antigos. Solução: limitar o <strong>tempo de vida dos pacotes</strong> (contador de saltos, T) e usar números de sequência que não se repitam dentro desse tempo."],
        ["Região proibida", "Os números de sequência iniciais vêm de um relógio. Um número só pode ser usado se não houver chance de existir um pacote antigo com o mesmo número ainda vivo; a faixa que não se pode usar é a região proibida."],
        ["Handshake de três vias", "Proposto por Tomlinson (1975). (1) host 1 envia CONNECTION REQUEST com seu número inicial x; (2) host 2 responde com ACK de x e seu próprio número y; (3) host 1 confirma y no primeiro segmento de dados. Uma duplicata atrasada de pedido de conexão é rejeitada, porque o host 1 não reconhece a resposta."]
      ]},
      { tipo: "texto", html: "<strong>Encerramento</strong>: o <strong>assimétrico</strong> (como desligar o telefone: um lado fecha tudo) pode perder dados. O <strong>simétrico</strong> trata cada sentido como uma conexão independente: cada lado encerra a sua parte." },
      { tipo: "alerta", html: "<strong>Problema dos dois exércitos</strong>: dois exércitos só vencem se atacarem juntos e só se comunicam por mensageiros que podem ser capturados. Nenhum protocolo garante acordo, porque a última mensagem sempre pode se perder. Consequência: não existe encerramento de conexão perfeito. Na prática usa-se handshake de três vias com timers: se não chegar resposta, a conexão é liberada mesmo assim." }
    ]},
    { id: "erros", secao: "6.2.4–6.2.6", titulo: "Controle de erros, fluxo, multiplexação e recuperação de falhas", blocos: [
      { tipo: "texto", html: "Usa os mesmos mecanismos da camada de enlace: checksum, números de sequência, retransmissão com timer e janela deslizante. Mas a camada de enlace só protege um enlace; a de transporte protege o caminho <strong>fim a fim</strong> (argumento fim a fim: a verificação final tem de ser feita nas pontas)." },
      { tipo: "lista", itens: [
        "Como o atraso de ida e volta varia muito, a janela precisa ser grande e dinâmica, e o receptor anuncia quanto buffer tem disponível. A capacidade do transmissor é limitada pela janela do receptor e pela da rede.",
        "Buffers podem ser alocados de forma flexível; o livro mostra o receptor informando o espaço disponível nas confirmações. Mensagens de controle perdidas podem causar <strong>impasse (deadlock)</strong>, por isso confirmações de controle são enviadas periodicamente.",
        "<strong>Multiplexação</strong>: várias conexões de transporte sobre um mesmo endereço de rede (portas). <strong>Multiplexação inversa</strong>: uma conexão usando vários caminhos ou enlaces ao mesmo tempo (ex.: SCTP).",
        "<strong>Recuperação de falhas</strong>: se um host cair, não dá para garantir que cada mensagem foi processada exatamente uma vez só com a camada de transporte; a recuperação exige ajuda das camadas de cima."
      ]}
    ]},
    { id: "congestionamento", secao: "6.3", titulo: "Controle de congestionamento", blocos: [
      { tipo: "texto", html: "A camada de transporte é quem de fato regula a carga: os transmissores diminuem a taxa. Objetivos de uma boa alocação de banda: <strong>eficiência</strong> (usar a capacidade disponível sem causar atraso excessivo), <strong>imparcialidade</strong> (<em>max-min fairness</em>: não dá para aumentar a banda de um fluxo sem reduzir a de outro que tem menos) e <strong>convergência</strong> rápida." },
      { tipo: "lista", titulo: "Sinais de congestionamento usados pelos protocolos", itens: [
        "<strong>Perda de pacotes</strong>: TCP clássico (Reno, CUBIC).",
        "<strong>Atraso</strong>: FAST TCP, BBR.",
        "<strong>Sinal explícito do roteador</strong>: ECN (marca no cabeçalho), XCP (taxa exata)."
      ]},
      { tipo: "formula", titulo: "Lei de controle AIMD", eq: "Aumento Aditivo, Diminuição Multiplicativa", html: "Chiu e Jain mostraram que, entre as combinações de aumento/diminuição aditivos ou multiplicativos, só o <strong>AIMD</strong> converge para um ponto <strong>eficiente e imparcial</strong>. É a lei usada pelo TCP: sobe a janela aos poucos (+1 segmento por RTT) e, ao detectar perda, corta pela metade." },
      { tipo: "alerta", html: "<strong>Redes sem fio</strong>: perdas por erro de transmissão são confundidas com congestionamento e fazem o TCP reduzir a taxa sem necessidade. A taxa de perda tolerável é muito baixa (o TCP precisa de bem menos de 1% para ir bem). Soluções: retransmissões e FEC na camada de enlace, mascarando as perdas do rádio." }
    ]},
    { id: "udp", secao: "6.4", titulo: "UDP, RPC e RTP", blocos: [
      { tipo: "texto", html: "O <strong>UDP</strong> (User Datagram Protocol, RFC 768) é sem conexão: basicamente IP com um pequeno cabeçalho que acrescenta <strong>portas</strong> (multiplexação e demultiplexação entre processos). Não faz controle de fluxo, de congestionamento nem retransmissão." },
      { tipo: "tabela", titulo: "Cabeçalho UDP (8 bytes)", cabecalho: ["Campo", "Bits", "Função"], linhas: [
        ["Porta de origem", "16", "Para onde a resposta deve ser enviada (opcional)"],
        ["Porta de destino", "16", "Processo de destino"],
        ["Tamanho do UDP", "16", "Cabeçalho + dados (mín. 8)"],
        ["Checksum do UDP", "16", "Cobre cabeçalho, dados e um <strong>pseudocabeçalho</strong> IP (endereços, protocolo 17, tamanho). Opcional no IPv4 (0 = não calculado)"]
      ]},
      { tipo: "definicoes", itens: [
        ["Quando usar UDP", "Aplicações cliente-servidor curtas (ex.: <strong>DNS</strong>: uma consulta, uma resposta), tempo real (voz e vídeo), onde atraso importa mais que perdas, e protocolos que fazem a própria confiabilidade (ex.: QUIC)."],
        ["RPC (chamada de procedimento remoto)", "Faz uma chamada de função em outra máquina parecer local. O cliente chama um <strong>stub</strong> que empacota os parâmetros (<strong>marshaling</strong>) e envia. Problemas: ponteiros, tipos fracamente definidos, variáveis globais. Operações devem ser <strong>idempotentes</strong> (repetir não faz mal) se retransmitidas."],
        ["RTP (Real-time Transport Protocol)", "Para multimídia em tempo real, roda em espaço do usuário sobre UDP. Cabeçalho com <strong>tipo de carga</strong> (codificação), <strong>número de sequência</strong> (detectar perdas; não retransmite) e <strong>timestamp</strong> (relativo ao início do fluxo, para tocar no momento certo e sincronizar áudio e vídeo)."],
        ["RTCP", "Protocolo de controle do RTP: feedback de atraso, jitter, perda e largura de banda para a origem ajustar a codificação; sincronização entre fluxos; nomes dos participantes. Não transporta mídia."],
        ["Buffer de reprodução", "O receptor guarda pacotes por um tempo antes de tocar, para absorver o <strong>jitter</strong>. Pacotes que chegam depois do momento de tocar são perdidos."]
      ]}
    ]},
    { id: "tcp", secao: "6.5.1–6.5.6", titulo: "TCP: modelo de serviço, cabeçalho e conexões", blocos: [
      { tipo: "texto", html: "O <strong>TCP</strong> (RFC 793 e muitas outras) fornece um <strong>fluxo de bytes confiável, fim a fim, full-duplex e ponto a ponto</strong> sobre uma rede não confiável. Não há multicast nem broadcast. É um <strong>fluxo de bytes</strong>, não de mensagens: os limites das escritas não são preservados (4 escritas de 512 bytes podem chegar como 2 de 1.024 ou 1 de 2.048). O flag <strong>PUSH</strong> pedia envio imediato. Cada byte tem seu próprio <strong>número de sequência</strong> de 32 bits." },
      { tipo: "lista", itens: [
        "Conexões identificadas pelos dois <strong>soquetes</strong> (IP + porta de cada lado). Portas abaixo de <strong>1.024</strong> são reservadas a serviços padrão (<strong>portas conhecidas</strong>). Ex.: 20/21 FTP, 22 SSH, 25 SMTP, 80 HTTP, 110 POP-3, 143 IMAP, 443 HTTPS, 543 RTSP, 631 IPP.",
        "Segmento = cabeçalho de 20 bytes + opções + dados. Limites: 65.515 bytes de dados (cabe num pacote IP) e a <strong>MTU</strong> do caminho. Cada lado anuncia seu <strong>MSS</strong> (tamanho máximo de segmento).",
        "Usa protocolo de <strong>janela deslizante com tamanho variável</strong>; confirma o próximo byte esperado (ACK acumulativo)."
      ]},
      { tipo: "tabela", titulo: "Cabeçalho TCP (20 bytes fixos)", cabecalho: ["Campo", "Bits", "Função"], linhas: [
        ["Porta de origem / destino", "16 + 16", "Identificam os processos"],
        ["Número de sequência", "32", "Posição do primeiro byte de dados do segmento"],
        ["Número de confirmação", "32", "Próximo byte esperado (vale só com ACK = 1)"],
        ["Tamanho do cabeçalho", "4", "Em palavras de 32 bits (por causa das opções)"],
        ["Flags", "1 cada", "<strong>CWR/ECE</strong> (ECN), <strong>URG</strong> (ponteiro urgente válido), <strong>ACK</strong>, <strong>PSH</strong> (entregar já), <strong>RST</strong> (reiniciar/rejeitar conexão), <strong>SYN</strong> (estabelecer), <strong>FIN</strong> (encerrar)"],
        ["Tamanho da janela", "16", "Quantos bytes o receptor aceita a partir do byte confirmado (0 = pare)"],
        ["Checksum", "16", "Cabeçalho, dados e pseudocabeçalho (como no UDP)"],
        ["Ponteiro urgente", "16", "Deslocamento até o fim dos dados urgentes"],
        ["Opções", "variável", "<strong>MSS</strong>; <strong>escala de janela</strong> (desloca a janela até 14 bits → 2<sup>30</sup> bytes); <strong>timestamp</strong> (medir RTT e <strong>PAWS</strong>, proteção contra números de sequência que dão a volta); <strong>SACK</strong> (confirmação seletiva de faixas recebidas)"]
      ]},
      { tipo: "lista", titulo: "Estabelecimento (handshake de três vias)", ordenada: true, itens: [
        "Cliente → servidor: <code>SYN</code>, seq = x.",
        "Servidor → cliente: <code>SYN + ACK</code>, seq = y, ack = x + 1.",
        "Cliente → servidor: <code>ACK</code>, seq = x + 1, ack = y + 1."
      ]},
      { tipo: "texto", html: "O SYN consome 1 número de sequência. Se dois hosts tentam conexão um com o outro ao mesmo tempo, o resultado é uma <strong>única</strong> conexão. O número inicial deve ser imprevisível: o ataque de <strong>SYN flood</strong> enche o servidor de conexões meio abertas; a defesa <strong>SYN cookies</strong> codifica o estado no número de sequência e não guarda nada até o ACK final." },
      { tipo: "texto", html: "<strong>Encerramento</strong>: cada sentido é fechado separadamente (simétrico) com <code>FIN</code> e o <code>ACK</code> correspondente: normalmente 4 segmentos (ou 3, se o FIN for junto com um ACK). Timers evitam o problema dos dois exércitos. Quem fecha ativamente passa pelo estado <strong>TIME WAIT</strong>, esperando 2 × o tempo máximo de vida do pacote." }
    ]},
    { id: "estados", secao: "6.5.7–6.5.9", titulo: "Estados, janela deslizante e timers do TCP", blocos: [
      { tipo: "tabela", titulo: "Estados da máquina de estados do TCP", cabecalho: ["Estado", "Significado"], linhas: [
        ["CLOSED", "Nenhuma conexão ativa ou pendente"],
        ["LISTEN", "Servidor esperando uma chamada"],
        ["SYN RCVD", "Pedido de conexão recebido; esperando ACK"],
        ["SYN SENT", "A aplicação começou a abrir uma conexão"],
        ["ESTABLISHED", "Estado normal de transferência de dados"],
        ["FIN WAIT 1 / FIN WAIT 2", "A aplicação disse que terminou / o outro lado concordou em liberar"],
        ["TIME WAIT", "Esperando os pacotes antigos sumirem da rede"],
        ["CLOSING", "Os dois lados tentaram fechar ao mesmo tempo"],
        ["CLOSE WAIT", "O outro lado iniciou o encerramento"],
        ["LAST ACK", "Esperando os pacotes antigos sumirem"]
      ]},
      { tipo: "definicoes", itens: [
        ["Janela 0", "O receptor anuncia janela 0 quando o buffer enche; o transmissor para, exceto dados urgentes e o <strong>probe de janela</strong> (1 byte para forçar o receptor a reanunciar a janela)."],
        ["ACKs atrasados", "Esperar até 500 ms para juntar a confirmação com dados de volta (ou com uma atualização de janela)."],
        ["Algoritmo de Nagle", "Quando os dados chegam byte a byte, envie o primeiro e guarde os outros até a confirmação chegar; aí envie tudo num segmento. Evita mandar segmentos de 41 bytes (1 de dados + 40 de cabeçalhos). Desativado em jogos e aplicações interativas (<code>TCP_NODELAY</code>)."],
        ["Síndrome da janela boba (silly window)", "A aplicação receptora lê 1 byte por vez e o receptor anuncia janelas de 1 byte. <strong>Solução de Clark</strong>: o receptor só anuncia janela nova quando puder aceitar o MSS ou metade do buffer."],
        ["Timer de retransmissão (RTO)", "O RTT varia muito na Internet, então o timer é dinâmico. <strong>Jacobson</strong>: SRTT = α·SRTT + (1 − α)·R, com α = 7/8; RTTVAR = β·RTTVAR + (1 − β)·|SRTT − R|, com β = 3/4; <strong>RTO = SRTT + 4 × RTTVAR</strong> (mínimo de 1 s)."],
        ["Algoritmo de Karn", "Não atualizar a estimativa de RTT com segmentos retransmitidos (não dá para saber a qual transmissão o ACK responde) e <strong>dobrar o timeout</strong> a cada retransmissão (recuo exponencial)."],
        ["Outros timers", "<strong>Persistência</strong> (evita impasse quando a atualização de janela se perde: envia probes), <strong>keepalive</strong> (verifica se o outro lado ainda existe) e o do <strong>TIME WAIT</strong>."]
      ]}
    ]},
    { id: "congtcp", secao: "6.5.10–6.5.11", titulo: "Controle de congestionamento do TCP e CUBIC", blocos: [
      { tipo: "texto", html: "O TCP mantém uma <strong>janela de congestionamento (cwnd)</strong> além da janela do receptor. Pode enviar o <strong>menor</strong> dos dois valores. A ideia de Van Jacobson (1988), depois do colapso de congestionamento de 1986: tratar <strong>perda como sinal de congestionamento</strong> e usar os ACKs como relógio (<strong>ACK clock</strong>): novos segmentos saem no ritmo em que os ACKs voltam." },
      { tipo: "definicoes", itens: [
        ["Partida lenta (slow start)", "Começa com uma janela pequena (no máximo 4 segmentos, RFC 3390) e soma 1 segmento a cada ACK: a janela <strong>dobra a cada RTT</strong> (crescimento exponencial, apesar do nome)."],
        ["Limiar (ssthresh)", "Quando a janela atinge o limiar, termina a partida lenta e começa o <strong>aumento aditivo</strong>: +1 segmento por RTT (crescimento linear)."],
        ["Timeout (TCP Tahoe)", "O limiar vira metade da janela atual e a janela volta a 1 segmento (partida lenta de novo)."],
        ["Retransmissão rápida", "<strong>Três ACKs duplicados</strong> indicam que um segmento se perdeu, mas os seguintes chegaram: retransmite sem esperar o timeout."],
        ["Recuperação rápida (TCP Reno)", "Após a retransmissão rápida, a janela cai para o novo limiar (metade) em vez de 1 e segue com aumento aditivo. Resultado: o padrão <strong>dente de serra</strong> do AIMD."],
        ["SACK e ECN", "SACK informa até 3 faixas de bytes recebidas, permitindo retransmitir só o que falta. Com ECN, o roteador marca o pacote em vez de descartar; o receptor ecoa com <strong>ECE</strong> e o transmissor responde com <strong>CWR</strong>."],
        ["CUBIC TCP", "Padrão no Linux. Em redes com produto largura de banda-atraso alto, o aumento linear é lento demais. A janela cresce segundo uma <strong>função cúbica do tempo desde a última perda</strong>: rápida longe do ponto de perda, lenta perto dele. Não depende do RTT, sendo mais justo entre fluxos com RTTs diferentes."]
      ]},
      { tipo: "prova", itens: [
        "Exemplo clássico: janela começa em 1 KB e dobra a cada RTT (1, 2, 4, 8...) até o limiar; depois cresce 1 por RTT; num timeout, limiar = metade e janela = 1.",
        "Janela efetiva de envio = min(cwnd, janela anunciada pelo receptor)."
      ]}
    ]},
    { id: "modernos", secao: "6.6", titulo: "QUIC, BBR e o futuro do TCP", blocos: [
      { tipo: "definicoes", itens: [
        ["QUIC", "Quick UDP Internet Connections: criado pelo Google, roda em <strong>espaço do usuário sobre UDP</strong>. Junta o estabelecimento da conexão com o da segurança (TLS 1.3), economizando RTTs (até 0-RTT ao reconectar); tem <strong>vários fluxos independentes</strong> numa conexão, evitando o <strong>bloqueio de cabeça de fila</strong> do TCP; números de pacote não reutilizados facilitam medir o RTT. É a base do <strong>HTTP/3</strong>. Por estar fora do núcleo, evolui mais rápido."],
        ["BBR", "Bottleneck Bandwidth and Round-trip propagation time (Google, 2016). Em vez de reagir a perdas, estima a <strong>banda do gargalo</strong> e o <strong>RTT mínimo</strong> e envia na taxa do gargalo, mantendo cerca de um produto largura de banda-atraso em trânsito. Evita encher os buffers (<strong>bufferbloat</strong>). Preocupação: pode não ser justo com fluxos CUBIC."],
        ["O futuro do TCP", "TCP e UDP continuam dominantes, mas a tendência é transporte em espaço do usuário (QUIC), controle baseado em atraso e uso de vários caminhos."]
      ]}
    ]},
    { id: "desempenho", secao: "6.7", titulo: "Questões de desempenho", blocos: [
      { tipo: "lista", titulo: "Problemas de desempenho", itens: [
        "Sobrecarga de recursos temporária (congestionamento) e desequilíbrio estrutural (ex.: um servidor rápido para um PC lento).",
        "<strong>Tempestades de broadcast</strong> e sobrecargas sincronizadas (ex.: todas as máquinas reiniciando após uma queda de energia).",
        "Ajuste errado do sistema: buffers ou timeouts mal dimensionados.",
        "<strong>Produto largura de banda-atraso</strong>: a janela do receptor precisa ser pelo menos esse produto para ocupar o canal. Ex.: 1 Gbps entre San Diego e Boston (RTT ≈ 40 ms) → 40 Mbits = 5 MB em trânsito, muito acima da janela de 64 KB sem escala.",
        "<strong>Jitter</strong>: para multimídia, a variação do atraso importa tanto quanto o atraso médio."
      ]},
      { tipo: "lista", titulo: "Medição", itens: [
        "Medir a <strong>vazão da rede de acesso</strong> (testes de velocidade) é difícil: o gargalo pode estar no WiFi de casa, no servidor de teste ou no próprio dispositivo; é preciso várias conexões em paralelo.",
        "<strong>Qualidade da experiência (QoE)</strong>: medir o que o usuário percebe (tempo de carregamento, travamentos de vídeo), não só métricas de rede (QoS).",
        "Cuidados: amostra grande e representativa, cuidado com cache, relógio com resolução adequada, saber o que realmente se está medindo."
      ]},
      { tipo: "lista", titulo: "Projeto de hosts e processamento rápido", itens: [
        "A velocidade do host importa mais que a da rede; reduza o número de pacotes (o overhead é por pacote, não por byte); minimize cópias de dados e trocas de contexto; evite congestionamento em vez de se recuperar dele; evite timeouts.",
        "<strong>Caminho rápido (fast path)</strong>: tratar primeiro o caso normal (segmento de dados esperado, na conexão em andamento) com cabeçalho de previsão; casos raros vão para o caminho lento.",
        "<strong>Compactação de cabeçalho</strong> (ex.: ROHC): em enlaces lentos ou sem fio, enviar só as diferenças entre cabeçalhos consecutivos, que mudam pouco.",
        "<strong>Redes longas de banda larga</strong> (\"long fat networks\"): números de sequência de 32 bits dão a volta rápido (resolvido por timestamps/PAWS), a janela de 16 bits é pequena (escala de janela), retransmissão go-back-n é cara (SACK) e a latência da luz passa a ser o limite principal."
      ]}
    ]}
  ],
  questoes: [
    { id: "c6q01", tipo: "unica", enunciado: "Por que existe a camada de transporte se a camada de rede já entrega pacotes de ponta a ponta?",
      opcoes: ["Porque a camada de rede não usa endereços.", "Porque o código de transporte roda nas máquinas dos usuários, que não controlam a rede; assim ela pode tornar o serviço mais confiável que a rede abaixo.", "Porque a camada de rede só funciona em LANs.", "Porque os roteadores não suportam datagramas."], correta: [1],
      explicacao: "Os usuários não têm controle sobre os roteadores. A camada de transporte compensa os defeitos da rede e dá às aplicações uma interface padrão.", ref: "§ 6.1.1" },
    { id: "c6q02", tipo: "unica", enunciado: "O handshake de três vias foi criado para resolver principalmente qual problema?",
      opcoes: ["Congestionamento.", "Duplicatas atrasadas de pedidos de conexão que reaparecem e poderiam abrir conexões falsas.", "Falta de portas disponíveis.", "Criptografia da conexão."], correta: [1],
      explicacao: "Cada lado escolhe e confirma o número inicial do outro; uma duplicata antiga gera uma resposta que o outro lado não reconhece e rejeita.", ref: "§ 6.2.2" },
    { id: "c6q03", tipo: "vf", enunciado: "O problema dos dois exércitos mostra que é impossível, com mensagens que podem se perder, ter certeza de que os dois lados concordaram em encerrar a conexão.",
      correta: true,
      explicacao: "A última confirmação sempre pode se perder. Na prática, usam-se timers para encerrar mesmo sem confirmação.", ref: "§ 6.2.3" },
    { id: "c6q04", tipo: "unica", enunciado: "Qual lei de controle converge para uma alocação de banda eficiente e imparcial, segundo Chiu e Jain?",
      opcoes: ["Aumento multiplicativo, diminuição aditiva", "Aumento aditivo, diminuição aditiva", "Aumento aditivo, diminuição multiplicativa (AIMD)", "Aumento multiplicativo, diminuição multiplicativa"], correta: [2],
      explicacao: "O AIMD leva os fluxos ao ponto de equilíbrio justo e eficiente. É o que o TCP usa.", ref: "§ 6.3.2" },
    { id: "c6q05", tipo: "unica", enunciado: "Qual é o tamanho do cabeçalho UDP?",
      opcoes: ["4 bytes", "8 bytes", "20 bytes", "40 bytes"], correta: [1],
      explicacao: "4 campos de 16 bits: porta de origem, porta de destino, tamanho e checksum. O cabeçalho fixo do TCP tem 20 bytes.", ref: "§ 6.4.1" },
    { id: "c6q06", tipo: "multipla", enunciado: "O que o cabeçalho RTP contém?",
      opcoes: ["Tipo de carga (codificação usada).", "Número de sequência, para detectar perdas.", "Timestamp, para reproduzir no tempo certo e sincronizar fluxos.", "Número de confirmação para retransmitir pacotes perdidos."], correta: [0, 1, 2],
      explicacao: "O RTP não retransmite: em tempo real, um pacote atrasado é inútil. O feedback de qualidade vai pelo RTCP.", ref: "§ 6.4.3" },
    { id: "c6q07", tipo: "vf", enunciado: "O TCP preserva os limites das mensagens: se a aplicação fizer quatro escritas de 512 bytes, o receptor sempre fará quatro leituras de 512 bytes.",
      correta: false,
      explicacao: "O TCP é um fluxo de bytes: os dados podem chegar agrupados de qualquer forma (2 × 1.024, 1 × 2.048...).", ref: "§ 6.5.2" },
    { id: "c6q08", tipo: "unica", enunciado: "No estabelecimento de conexão TCP, se o cliente envia SYN com seq = 100 e o servidor responde com SYN+ACK com seq = 300, qual é o número de confirmação na resposta do servidor?",
      opcoes: ["100", "101", "300", "301"], correta: [1],
      explicacao: "O SYN consome um número de sequência; o servidor confirma o próximo esperado: 101. O ACK final do cliente terá ack = 301.", ref: "§ 6.5.5" },
    { id: "c6q09", tipo: "unica", enunciado: "Qual flag do TCP é usado para reiniciar uma conexão confusa ou rejeitar um segmento inválido?",
      opcoes: ["FIN", "PSH", "RST", "URG"], correta: [2],
      explicacao: "RST reinicia/rejeita. FIN encerra normalmente um sentido; PSH pede entrega imediata; URG indica dados urgentes.", ref: "§ 6.5.4" },
    { id: "c6q10", tipo: "unica", enunciado: "Qual algoritmo evita que uma aplicação que gera 1 byte por vez faça o TCP enviar um segmento para cada byte?",
      opcoes: ["Algoritmo de Karn", "Algoritmo de Nagle", "Solução de Clark", "Slow start"], correta: [1],
      explicacao: "Nagle: envie o primeiro byte e acumule os seguintes até chegar a confirmação. A solução de Clark ataca o lado do receptor (síndrome da janela boba).", ref: "§ 6.5.8" },
    { id: "c6q11", tipo: "unica", enunciado: "Pelo algoritmo de Jacobson, como é calculado o timeout de retransmissão (RTO)?",
      opcoes: ["RTO = 2 × SRTT", "RTO = SRTT + 4 × RTTVAR", "RTO = RTT mínimo", "RTO fixo de 1 segundo"], correta: [1],
      explicacao: "Usa a média suavizada do RTT mais quatro vezes a variação, para se adaptar à variância do atraso.", ref: "§ 6.5.9" },
    { id: "c6q12", tipo: "unica", enunciado: "O que diz o algoritmo de Karn?",
      opcoes: ["Dobrar a janela de congestionamento a cada ACK.", "Não usar segmentos retransmitidos para estimar o RTT e dobrar o timeout a cada retransmissão.", "Retransmitir após três ACKs duplicados.", "Enviar só quando a janela do receptor for maior que o MSS."], correta: [1],
      explicacao: "Com retransmissão, não se sabe se o ACK é da primeira ou da segunda cópia, então a medida seria ambígua.", ref: "§ 6.5.9" },
    { id: "c6q13", tipo: "unica", enunciado: "Durante a partida lenta (slow start) do TCP, como cresce a janela de congestionamento?",
      opcoes: ["Linearmente: +1 segmento por RTT.", "Exponencialmente: dobra a cada RTT.", "Não cresce até o limiar.", "Cai pela metade a cada RTT."], correta: [1],
      explicacao: "Cada ACK soma 1 segmento, então a janela dobra a cada RTT, até atingir o limiar (ssthresh). Depois o aumento é linear.", ref: "§ 6.5.10" },
    { id: "c6q14", tipo: "unica", enunciado: "No TCP Reno, o que acontece ao receber três ACKs duplicados?",
      opcoes: ["A janela volta a 1 segmento e reinicia a partida lenta.", "Retransmite o segmento perdido e a janela cai para a metade (recuperação rápida), seguindo com aumento aditivo.", "A conexão é encerrada.", "Nada: espera o timeout."], correta: [1],
      explicacao: "Retransmissão rápida + recuperação rápida evitam voltar a 1 segmento. No timeout, a janela volta a 1.", ref: "§ 6.5.10" },
    { id: "c6q15", tipo: "unica", enunciado: "Qual é a principal característica do CUBIC TCP?",
      opcoes: ["Usa o atraso em vez da perda como sinal.", "A janela cresce como uma função cúbica do tempo desde a última perda, independente do RTT.", "Roda sobre UDP.", "Desliga o controle de congestionamento."], correta: [1],
      explicacao: "Cresce rápido longe do ponto da última perda e devagar perto dele; funciona melhor em caminhos com alto produto largura de banda-atraso.", ref: "§ 6.5.11" },
    { id: "c6q16", tipo: "multipla", enunciado: "Quais são características do QUIC?",
      opcoes: ["Roda em espaço do usuário, sobre UDP.", "Junta o estabelecimento da conexão com o da segurança, economizando RTTs.", "Tem vários fluxos independentes, evitando o bloqueio de cabeça de fila.", "Precisa de mudanças no núcleo de todos os sistemas operacionais."], correta: [0, 1, 2],
      explicacao: "Justamente por rodar em espaço do usuário sobre UDP, o QUIC evolui sem mudar o núcleo. É a base do HTTP/3.", ref: "§ 6.6.1" },
    { id: "c6q17", tipo: "unica", enunciado: "Em vez de reagir a perdas, o BBR controla a taxa com base em:",
      opcoes: ["Número de ACKs duplicados.", "Estimativas da banda do gargalo e do RTT mínimo de propagação.", "Tamanho da janela do receptor apenas.", "Marcações ECN apenas."], correta: [1],
      explicacao: "O BBR envia na taxa do gargalo mantendo cerca de um produto largura de banda-atraso em trânsito, evitando encher buffers (bufferbloat).", ref: "§ 6.6.2" },
    { id: "c6q18", tipo: "unica", enunciado: "Um enlace de 1 Gbps tem RTT de 40 ms. Quantos dados precisam estar em trânsito para ocupar o canal?",
      opcoes: ["40 kbits", "4 Mbits", "40 Mbits (5 MB)", "400 Mbits"], correta: [2],
      explicacao: "Produto largura de banda-atraso = 10⁹ × 0,04 = 4 × 10⁷ bits = 40 Mbits ≈ 5 MB. Uma janela de 64 KB usaria só ~1,3% do enlace.", ref: "§ 6.7.1" }
  ]
});
