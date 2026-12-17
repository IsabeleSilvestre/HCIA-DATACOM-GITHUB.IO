CAPITULOS.push({
  id: "cap3", numero: 3, titulo: "A camada de enlace de dados", paginas: "129–172",
  introducao: "Como transformar o fluxo bruto de bits da camada física em quadros confiáveis entre duas máquinas vizinhas: serviços, enquadramento, códigos de correção e detecção de erros (Hamming, CRC), protocolos stop-and-wait e de janela deslizante (go-back-n e repetição seletiva) e exemplos reais: PPP sobre SONET, ADSL e DOCSIS.",
  topicos: [
    { id: "servicos", secao: "3.1.1", titulo: "Funções e serviços da camada de enlace", blocos: [
      { tipo: "texto", html: "A camada de enlace usa o serviço da camada física para enviar e receber bits por um canal entre <strong>máquinas adjacentes</strong>. Suas funções: oferecer uma interface bem definida à camada de rede, <strong>enquadrar</strong> os bits, tratar <strong>erros</strong> de transmissão e fazer <strong>controle de fluxo</strong>. A unidade da camada é o <strong>quadro</strong> (frame), que leva o pacote da camada de rede na carga útil, com cabeçalho e final (trailer)." },
      { tipo: "tabela", titulo: "Serviços oferecidos à camada de rede", cabecalho: ["Serviço", "Quando usar"], linhas: [
        ["Sem conexão e sem confirmação", "Canais com taxa de erros muito baixa (ex.: Ethernet). A recuperação fica para as camadas de cima; também serve para tráfego de tempo real."],
        ["Sem conexão e com confirmação", "Canais não confiáveis, como o sem fio (802.11): cada quadro é confirmado e retransmitido se o tempo esgotar."],
        ["Orientado a conexão e com confirmação", "Garante que cada quadro chega uma vez e em ordem. Três fases: estabelecer, transferir, liberar. Útil em enlaces longos e não confiáveis (satélite)."]
      ]},
      { tipo: "alerta", html: "Confirmar na camada de enlace é uma <strong>otimização</strong>, não uma necessidade: a camada de transporte também pode confirmar. Mas em canais ruins, retransmitir um quadro é muito mais barato do que retransmitir um pacote inteiro fim a fim." }
    ]},
    { id: "enquadramento", secao: "3.1.2", titulo: "Enquadramento", blocos: [
      { tipo: "definicoes", itens: [
        ["Contagem de bytes", "Um campo no cabeçalho diz quantos bytes tem o quadro. Problema: se a contagem for corrompida, o receptor perde o sincronismo e não sabe onde começa o próximo quadro. Raramente usado sozinho."],
        ["Bytes de flag com inserção de bytes (byte stuffing)", "Cada quadro começa e termina com um byte especial de <strong>flag</strong>. Se o flag aparecer nos dados, o transmissor insere antes um byte de <strong>escape (ESC)</strong>; um ESC nos dados também ganha um ESC. O receptor remove os escapes. Usado no PPP."],
        ["Flags com inserção de bits (bit stuffing)", "O flag é <code>01111110</code> (0x7E). Sempre que aparecem <strong>cinco 1s seguidos</strong> nos dados, o transmissor insere um 0. O receptor, ao ver cinco 1s seguidos de 0, remove o 0. Usado no HDLC; também garante transições para o clock (como no USB)."],
        ["Violações de codificação da camada física", "Usa símbolos reservados da codificação física (ex.: 4B/5B tem códigos que não representam dados) para marcar início e fim."]
      ]},
      { tipo: "prova", itens: [
        "Bit stuffing: <code>011011111111111111110010</code> vira <code>011011111<strong>0</strong>11111<strong>0</strong>11111<strong>0</strong>10010</code> (um 0 após cada grupo de cinco 1s).",
        "Muitos protocolos combinam métodos: a Ethernet e o 802.11 usam um <strong>preâmbulo</strong> e um campo de tamanho."
      ]}
    ]},
    { id: "controles", secao: "3.1.3–3.1.4", titulo: "Controle de erros e controle de fluxo", blocos: [
      { tipo: "texto", html: "<strong>Controle de erros</strong>: o receptor devolve quadros de controle com <strong>confirmação positiva (ACK)</strong> ou <strong>negativa (NAK)</strong>. Se um quadro some por completo, o receptor não responde nada; por isso o transmissor usa um <strong>timer</strong> e retransmite quando ele expira. Para que o receptor não aceite um quadro duas vezes, os quadros levam <strong>números de sequência</strong>." },
      { tipo: "texto", html: "<strong>Controle de fluxo</strong>: impedir que um transmissor rápido afogue um receptor lento. Duas abordagens: <strong>baseado em feedback</strong> (o receptor autoriza o envio) e <strong>baseado na taxa</strong> (limite de velocidade embutido no protocolo, sem retorno do receptor). Na camada de enlace usa-se feedback." }
    ]},
    { id: "erros", secao: "3.2", titulo: "Detecção e correção de erros", blocos: [
      { tipo: "texto", html: "Duas estratégias: <strong>códigos de correção de erros (FEC)</strong>, que mandam redundância suficiente para o receptor deduzir os dados corretos (bons para canais ruidosos como o sem fio), e <strong>códigos de detecção de erros</strong>, que só permitem perceber o erro e pedir retransmissão (bons para canais confiáveis como a fibra)." },
      { tipo: "definicoes", itens: [
        ["Palavra de código", "n = m + r bits: m de dados e r de verificação (redundância). Taxa do código = m/n."],
        ["Distância de Hamming", "Número de posições de bit em que duas palavras de código diferem (XOR e contar os 1s). A distância de Hamming do <strong>código</strong> é a menor distância entre quaisquer duas palavras válidas."],
        ["Código de Hamming", "Os bits nas posições que são potências de 2 (1, 2, 4, 8...) são de paridade; cada um verifica um conjunto de posições. A <strong>síndrome</strong> calculada pelo receptor dá diretamente a posição do bit errado."],
        ["Códigos convolucionais", "A saída depende dos bits de entrada atuais e anteriores. Decodificados pelo <strong>algoritmo de Viterbi</strong>. Usados em celulares, satélite e 802.11."],
        ["Reed-Solomon", "Trabalha com símbolos de m bits; ótimo contra <strong>erros em rajada</strong>. Usado em DSL, cabo, satélite, CDs, DVDs e Blu-ray."],
        ["LDPC", "Códigos de verificação de paridade de baixa densidade: excelente desempenho, ganhando popularidade (802.11 moderno, DOCSIS 3.1, 10 Gbps Ethernet)."]
      ]},
      { tipo: "formula", titulo: "Capacidade de um código pela distância d", eq: "detectar d erros → distância d + 1   ·   corrigir d erros → distância 2d + 1", html: "Ex.: um código com distância 5 corrige até 2 erros ou detecta até 4." },
      { tipo: "formula", titulo: "Limite para corrigir 1 erro", eq: "(m + r + 1) ≤ 2<sup>r</sup>", html: "Número mínimo de bits de verificação r para m bits de dados. Ex.: m = 7 → r = 4 (código de Hamming (11,7))." },
      { tipo: "lista", titulo: "Códigos de detecção", itens: [
        "<strong>Paridade</strong>: 1 bit que torna o número de 1s par (ou ímpar). Detecta qualquer quantidade <em>ímpar</em> de erros. Enviando o bloco como uma <strong>matriz</strong> de k linhas e calculando a paridade em outra direção, detecta-se uma rajada de até k bits.",
        "<strong>Checksum</strong>: soma das palavras de dados. O checksum da Internet usa soma de 16 bits em <strong>complemento de 1</strong>. Fraco: não detecta troca de ordem de palavras nem inserção de zeros. O checksum de <strong>Fletcher</strong> inclui um componente posicional.",
        "<strong>CRC</strong> (código de redundância cíclica / código polinomial): os bits são coeficientes de um polinômio. Transmissor e receptor combinam um <strong>polinômio gerador G(x)</strong> de grau r. O transmissor acrescenta r zeros, divide (em módulo 2, com XOR) por G(x) e anexa o <strong>resto</strong>. O receptor divide o quadro recebido por G(x): resto diferente de zero = erro."
      ]},
      { tipo: "prova", itens: [
        "Um CRC com r bits de verificação detecta <strong>todas as rajadas de comprimento ≤ r</strong>. Com o fator (x + 1) em G(x), detecta qualquer número ímpar de erros.",
        "O <strong>CRC-32</strong> do IEEE 802 (Ethernet) é o exemplo do livro.",
        "Erros em rajada são mais comuns do que erros isolados; um bloco com rajada estraga menos blocos do que erros espalhados."
      ]}
    ]},
    { id: "basicos", secao: "3.3", titulo: "Protocolos básicos de enlace", blocos: [
      { tipo: "texto", html: "Os protocolos do livro são escritos em C (arquivo <code>protocol.h</code>), com procedimentos como <code>wait_for_event</code>, <code>to_physical_layer</code>, <code>from_network_layer</code>, <code>start_timer</code>. A camada de rede nunca vê cabeçalho do quadro: só recebe pacotes. Os números de sequência vão de 0 a <code>MAX_SEQ</code>." },
      { tipo: "definicoes", itens: [
        ["Protocolo simplex sem restrições (utopia)", "Canal sem erros, receptor infinitamente rápido, dados em um só sentido. Sem controle de fluxo nem de erros."],
        ["Stop-and-wait sem erros", "O receptor pode ser lento: o transmissor envia um quadro e <strong>espera uma confirmação (quadro fictício)</strong> antes do próximo. Resolve o controle de fluxo."],
        ["Stop-and-wait com canal ruidoso (PAR / ARQ)", "Quadros podem se perder ou chegar danificados. O transmissor usa timer e retransmite. Um número de sequência de <strong>1 bit</strong> (0/1) basta para o receptor saber se um quadro é novo ou duplicado. Chamado de <strong>ARQ</strong> (solicitação automática de repetição) ou PAR (confirmação positiva com retransmissão)."]
      ]},
      { tipo: "alerta", html: "O intervalo do timer precisa ser longo o bastante para o quadro chegar, ser processado e a confirmação voltar. Curto demais gera retransmissões desnecessárias; o número de sequência evita que elas virem duplicatas para a camada de rede." }
    ]},
    { id: "janela", secao: "3.4", titulo: "Janela deslizante: mais eficiência", blocos: [
      { tipo: "texto", html: "Para tráfego nos dois sentidos, usa-se o mesmo enlace para dados e confirmações: o <strong>piggybacking</strong> anexa a confirmação ao próximo quadro de dados que vai no sentido contrário (campo <code>ack</code> no cabeçalho), economizando quadros." },
      { tipo: "texto", html: "Na <strong>janela deslizante</strong>, o transmissor mantém uma <strong>janela de envio</strong> com os números de sequência que pode enviar sem confirmação, e o receptor mantém uma <strong>janela de recepção</strong> com os que pode aceitar. Quadros enviados e não confirmados ficam no buffer para eventual retransmissão." },
      { tipo: "formula", titulo: "Utilização do enlace e tamanho da janela", eq: "w = 2·BD + 1", html: "BD = <strong>produto largura de banda-atraso</strong> dividido pelo tamanho do quadro (quantos quadros cabem no enlace em um sentido). A utilização é ≤ w / (1 + 2·BD). Ex.: satélite de 50 kbps com 500 ms de ida e volta e quadros de 1.000 bits: stop-and-wait usa só 1.000/26.000 ≈ 4% do enlace." },
      { tipo: "tabela", titulo: "Os três protocolos de janela deslizante", cabecalho: ["Protocolo", "Janela de envio", "Janela de recepção", "Erro em um quadro"], linhas: [
        ["Janela de 1 bit", "1", "1", "É stop-and-wait bidirecional."],
        ["Go-back-n", "Até <code>MAX_SEQ</code>", "1", "O receptor descarta todos os quadros seguintes ao errado; o transmissor volta e reenvia a partir dele. Simples, mas desperdiça banda se a taxa de erros for alta."],
        ["Repetição seletiva", "Até (MAX_SEQ+1)/2", "Até (MAX_SEQ+1)/2", "O receptor guarda em buffer os quadros bons fora de ordem e pode mandar um <strong>NAK</strong>; só o quadro perdido é reenviado."]
      ]},
      { tipo: "prova", itens: [
        "Pipelining: enviar vários quadros antes de receber confirmação, para encher enlaces com grande atraso de propagação.",
        "No go-back-n, com números de 0 a MAX_SEQ, podem ficar até MAX_SEQ quadros pendentes (não MAX_SEQ + 1), senão uma confirmação fica ambígua.",
        "Na repetição seletiva, a janela de recepção não pode passar da <strong>metade</strong> do espaço de números de sequência, para que a janela nova não se sobreponha à antiga.",
        "Confirmação acumulativa: confirmar o quadro n confirma também todos os anteriores."
      ]}
    ]},
    { id: "exemplos", secao: "3.5", titulo: "Exemplos: PPP sobre SONET, ADSL e DOCSIS", blocos: [
      { tipo: "texto", html: "O <strong>PPP</strong> (Point-to-Point Protocol, RFC 1661) é o principal protocolo de enlace da Internet em linhas ponto a ponto. Oferece três coisas: um método de enquadramento com detecção de erros, o <strong>LCP</strong> (Link Control Protocol) para ativar, testar, negociar opções e desativar o enlace, e os <strong>NCPs</strong> (um por protocolo de rede) para negociar opções da camada de rede, como o endereço IP." },
      { tipo: "tabela", titulo: "Quadro PPP", cabecalho: ["Campo", "Bytes", "Conteúdo"], linhas: [
        ["Flag", "1", "<code>0x7E</code> (01111110), o mesmo do HDLC"],
        ["Endereço", "1", "<code>11111111</code> (todas as estações)"],
        ["Controle", "1", "<code>00000011</code> (quadro não numerado: serviço sem conexão e sem confirmação)"],
        ["Protocolo", "1 ou 2", "Qual protocolo vai na carga (IP, LCP, NCP...)"],
        ["Carga útil", "variável", "Padrão de até 1.500 bytes"],
        ["Checksum", "2 ou 4", "CRC"],
        ["Flag", "1", "<code>0x7E</code>"]
      ]},
      { tipo: "texto", html: "O PPP usa <strong>byte stuffing</strong>: um <code>0x7E</code> nos dados vira <code>0x7D 0x5E</code> (o escape <code>0x7D</code> seguido do byte original XOR <code>0x20</code>). Fases do enlace: DEAD → ESTABLISH (LCP) → AUTHENTICATE → NETWORK (NCP) → OPEN (dados) → TERMINATE → DEAD." },
      { tipo: "lista", itens: [
        "<strong>Pacotes sobre SONET</strong>: o PPP transporta pacotes IP dentro da carga dos quadros SONET em enlaces de longa distância.",
        "<strong>ADSL</strong>: o computador manda IP ao modem DSL (via Ethernet); do modem ao <strong>DSLAM</strong> a pilha mais popular é IP sobre <strong>PPP</strong> sobre <strong>AAL5</strong> sobre <strong>ATM</strong> (células de 53 bytes) sobre ADSL.",
        "<strong>DOCSIS</strong>: protocolo de enlace das redes de TV a cabo, com quadros de tamanho variável e códigos de correção (LDPC/BCH no DOCSIS 3.1)."
      ]}
    ]}
  ],
  questoes: [
    { id: "c3q01", tipo: "unica", enunciado: "Com bit stuffing e flag 01111110, o que o transmissor faz ao encontrar cinco bits 1 consecutivos nos dados?",
      opcoes: ["Insere um byte de escape.", "Insere um bit 0.", "Insere um bit 1.", "Divide o quadro em dois."], correta: [1],
      explicacao: "Após cinco 1s seguidos é inserido um 0, para que o padrão do flag (seis 1s) nunca apareça nos dados. O receptor remove esse 0.", ref: "§ 3.1.2" },
    { id: "c3q02", tipo: "unica", enunciado: "Qual é o principal problema do método de enquadramento por contagem de bytes?",
      opcoes: ["Exige o dobro da largura de banda.", "Se o campo de contagem for corrompido, o receptor perde o sincronismo e não acha mais o início dos próximos quadros.", "Não permite quadros de tamanho variável.", "Só funciona em fibra óptica."], correta: [1],
      explicacao: "Mesmo detectando o erro pelo checksum, o receptor não sabe quantos bytes pular para reencontrar o próximo quadro.", ref: "§ 3.1.2" },
    { id: "c3q03", tipo: "unica", enunciado: "Para corrigir até d erros, qual deve ser a distância de Hamming mínima do código?",
      opcoes: ["d", "d + 1", "2d", "2d + 1"], correta: [3],
      explicacao: "Com distância 2d + 1, mesmo com d erros a palavra recebida continua mais perto da original do que de qualquer outra. Para só detectar d erros basta d + 1.", ref: "§ 3.2.1" },
    { id: "c3q04", tipo: "unica", enunciado: "Qual é a distância de Hamming entre 10001001 e 10110001?",
      opcoes: ["2", "3", "4", "5"], correta: [1],
      explicacao: "XOR = 00111000, que tem três bits 1: distância 3.", ref: "§ 3.2.1" },
    { id: "c3q05", tipo: "vf", enunciado: "Um bit de paridade simples detecta qualquer número ímpar de bits errados, mas não detecta dois bits trocados.",
      correta: true,
      explicacao: "Dois erros mantêm a paridade e passam despercebidos. Organizar o bloco em matriz e calcular várias paridades melhora a detecção de rajadas.", ref: "§ 3.2.2" },
    { id: "c3q06", tipo: "unica", enunciado: "Um CRC com polinômio gerador de grau r (r bits de verificação) detecta com certeza:",
      opcoes: ["Somente erros de um único bit.", "Todas as rajadas de erros de comprimento ≤ r.", "Qualquer combinação de erros, sem exceção.", "Apenas erros em número par."], correta: [1],
      explicacao: "Todas as rajadas de até r bits são detectadas; rajadas maiores escapam com probabilidade muito pequena.", ref: "§ 3.2.2" },
    { id: "c3q07", tipo: "unica", enunciado: "Qual código de correção é especialmente bom contra erros em rajada e é usado em DSL, cabo, CDs e DVDs?",
      opcoes: ["Paridade simples", "Hamming", "Reed-Solomon", "Checksum da Internet"], correta: [2],
      explicacao: "Reed-Solomon opera sobre símbolos de m bits: uma rajada que estraga vários bits de um símbolo conta como um único erro de símbolo.", ref: "§ 3.2.1" },
    { id: "c3q08", tipo: "unica", enunciado: "No protocolo stop-and-wait para canal com ruído, por que um número de sequência de 1 bit é suficiente?",
      opcoes: ["Porque nunca há perda de quadros.", "Porque só é preciso distinguir um quadro de seu sucessor imediato: só existe um quadro pendente por vez.", "Porque o receptor guarda todos os quadros fora de ordem.", "Porque o timer nunca expira."], correta: [1],
      explicacao: "Com só um quadro em trânsito, basta saber se o recebido é o esperado ou uma retransmissão do anterior.", ref: "§ 3.3.3" },
    { id: "c3q09", tipo: "unica", enunciado: "O que é piggybacking?",
      opcoes: ["Retransmitir todos os quadros a partir do perdido.", "Anexar a confirmação ao próximo quadro de dados que segue no sentido contrário.", "Enviar uma confirmação negativa (NAK).", "Inserir bytes de escape nos dados."], correta: [1],
      explicacao: "Em vez de mandar um quadro só de ACK, a confirmação vai no campo ack de um quadro de dados de saída.", ref: "§ 3.4.1" },
    { id: "c3q10", tipo: "unica", enunciado: "No go-back-n, o que o receptor faz com os quadros que chegam corretamente depois de um quadro perdido?",
      opcoes: ["Guarda em buffer e confirma individualmente.", "Descarta todos e não os confirma.", "Entrega à camada de rede fora de ordem.", "Envia um NAK para cada um."], correta: [1],
      explicacao: "A janela de recepção é 1: só o quadro esperado é aceito. O transmissor terá de reenviar o perdido e todos os seguintes.", ref: "§ 3.4.2" },
    { id: "c3q11", tipo: "unica", enunciado: "Na repetição seletiva com números de sequência de 3 bits (0 a 7), qual é o tamanho máximo da janela de recepção?",
      opcoes: ["2", "4", "7", "8"], correta: [1],
      explicacao: "(MAX_SEQ + 1)/2 = 8/2 = 4. Uma janela maior faria a janela nova se sobrepor à antiga e o receptor aceitaria duplicatas como quadros novos.", ref: "§ 3.4.2" },
    { id: "c3q12", tipo: "multipla", enunciado: "Quais são componentes do PPP?",
      opcoes: ["Método de enquadramento com detecção de erros.", "LCP, para ativar, testar e negociar opções do enlace.", "NCPs, para negociar opções da camada de rede.", "Algoritmo de roteamento por estado de enlace."], correta: [0, 1, 2],
      explicacao: "O PPP não faz roteamento: ele só cuida do enlace ponto a ponto.", ref: "§ 3.5.1" },
    { id: "c3q13", tipo: "unica", enunciado: "No PPP, como é transmitido um byte 0x7E que aparece dentro dos dados?",
      opcoes: ["0x7E 0x7E", "0x7D 0x5E", "0x00 0x7E", "Um bit 0 após cinco 1s."], correta: [1],
      explicacao: "O PPP usa byte stuffing: o escape 0x7D seguido do byte XOR 0x20 (0x7E XOR 0x20 = 0x5E).", ref: "§ 3.5.1" },
    { id: "c3q14", tipo: "vf", enunciado: "Códigos de detecção de erros (com retransmissão) costumam ser preferidos em canais muito confiáveis, como a fibra; códigos de correção são preferidos em canais ruidosos, como o sem fio.",
      correta: true,
      explicacao: "Em canais com poucos erros, é mais barato retransmitir de vez em quando; em canais ruidosos, retransmissões também falhariam.", ref: "§ 3.2" },
    { id: "c3q15", tipo: "unica", enunciado: "Na ADSL, qual é a pilha mais popular entre o modem DSL e o DSLAM, segundo o livro?",
      opcoes: ["IP sobre Ethernet sobre fibra", "IP sobre PPP sobre AAL5 sobre ATM sobre ADSL", "IP sobre DOCSIS", "IP sobre 802.11"], correta: [1],
      explicacao: "Os pacotes IP vão em PPP, que é adaptado para células ATM pela camada AAL5.", ref: "§ 3.5.2" }
  ]
});
