CAPITULOS.push({
  id: "cap5", numero: 5, titulo: "A camada de rede", paginas: "231–320",
  introducao: "Como levar pacotes da origem ao destino passando por muitos roteadores: datagramas e circuitos virtuais, algoritmos de roteamento (Dijkstra, vetor de distância, estado de enlace), controle de congestionamento, qualidade de serviço, interligação de redes, SDN e a camada de rede da Internet: IPv4, endereçamento e CIDR, NAT, IPv6, ICMP, ARP, DHCP, MPLS, OSPF e BGP.",
  topicos: [
    { id: "projeto", secao: "5.1", titulo: "Questões de projeto da camada de rede", blocos: [
      { tipo: "texto", html: "É a camada mais baixa que lida com a transmissão <strong>fim a fim</strong>. Ela precisa conhecer a topologia, escolher caminhos e evitar sobrecarregar enlaces. A técnica básica é a <strong>comutação de pacotes store-and-forward</strong>: cada roteador recebe o pacote inteiro, confere o checksum e só então o encaminha ao próximo roteador." },
      { tipo: "lista", titulo: "Objetivos do serviço oferecido à camada de transporte", itens: [
        "Ser independente da tecnologia dos roteadores.",
        "Esconder da camada de transporte o número, o tipo e a topologia dos roteadores.",
        "Usar um plano de numeração uniforme para os endereços, mesmo atravessando LANs e WANs."
      ]},
      { tipo: "tabela", titulo: "Datagramas × circuitos virtuais", cabecalho: ["Questão", "Datagramas (sem conexão)", "Circuitos virtuais (com conexão)"], linhas: [
        ["Configuração do circuito", "Não é necessária", "Obrigatória"],
        ["Endereçamento", "Cada pacote tem endereço completo de origem e destino", "Cada pacote leva só um número curto de circuito virtual (rótulo)"],
        ["Estado nos roteadores", "Nenhum estado por conexão", "Cada circuito exige uma entrada na tabela"],
        ["Roteamento", "Cada pacote é roteado de forma independente", "A rota é escolhida no estabelecimento; todos seguem por ela"],
        ["Falha de um roteador", "Só os pacotes que estavam nele se perdem", "Todos os circuitos que passavam por ele são encerrados"],
        ["Qualidade de serviço e congestionamento", "Difícil", "Fácil, se recursos forem reservados antes"]
      ]},
      { tipo: "texto", html: "A Internet (IP) é de datagramas; o <strong>MPLS</strong> é um exemplo de circuito virtual. Em circuitos virtuais, cada roteador pode trocar o identificador do circuito em cada salto (<strong>comutação de rótulos</strong>). A tabela de um roteador de datagramas é a <strong>tabela de encaminhamento</strong>; quem preenche essa tabela é o algoritmo de roteamento." }
    ]},
    { id: "roteamento", secao: "5.2.1–5.2.5", titulo: "Algoritmos de roteamento", blocos: [
      { tipo: "texto", html: "<strong>Roteamento</strong> é decidir as rotas (preencher as tabelas); <strong>encaminhamento</strong> é consultar a tabela e mandar cada pacote para a interface certa. Propriedades desejadas: correção, simplicidade, robustez, estabilidade, equidade e eficiência. Algoritmos <strong>não adaptativos (estáticos)</strong> calculam rotas com antecedência; <strong>adaptativos (dinâmicos)</strong> mudam conforme a topologia e o tráfego." },
      { tipo: "texto", html: "<strong>Princípio de otimização</strong>: se J está no caminho ótimo de I até K, então o caminho ótimo de J até K faz parte dessa mesma rota. Consequência: os caminhos ótimos de todas as origens até um destino formam uma <strong>árvore de escoamento (sink tree)</strong>, sem loops." },
      { tipo: "definicoes", itens: [
        ["Caminho mais curto (Dijkstra)", "Grafo com pesos (distância, atraso, custo). A partir da origem, marca nós com rótulos <em>provisórios</em>; a cada passo torna <em>permanente</em> o nó provisório de menor rótulo e atualiza os vizinhos dele. Calcula a árvore de caminhos mais curtos."],
        ["Inundação (flooding)", "Cada pacote é enviado por todas as linhas, menos a de chegada. Gera muitas duplicatas: controla-se com contador de saltos ou registrando números de sequência já vistos. Muito robusto: sempre encontra o caminho mais curto, se existir. Usado em broadcast e como base de outros algoritmos."],
        ["Vetor de distância (Bellman-Ford)", "Cada roteador mantém uma tabela (vetor) com a melhor distância conhecida até cada destino e a linha a usar, e troca esse vetor <strong>só com os vizinhos</strong>, periodicamente. Era o algoritmo da ARPANET e é o do <strong>RIP</strong>."],
        ["Estado de enlace (link state)", "Cada roteador: (1) descobre os vizinhos (pacote HELLO); (2) mede o custo até cada um; (3) monta um <strong>pacote de estado de enlace</strong>; (4) envia esse pacote para <strong>todos</strong> os roteadores por inundação (com número de sequência e idade); (5) calcula os caminhos mais curtos com Dijkstra sobre o mapa completo. Usado no <strong>OSPF</strong> e no <strong>IS-IS</strong>."]
      ]},
      { tipo: "alerta", html: "<strong>Problema da contagem ao infinito</strong> no vetor de distância: boas notícias se espalham rápido (um salto por troca), mas más notícias se espalham devagar. Se um roteador cai, os vizinhos ficam aumentando a distância um do outro aos poucos, um apontando para o outro, até chegar a um valor que represente infinito. É por isso que o estado de enlace substituiu o vetor de distância na ARPANET em 1979." },
      { tipo: "prova", itens: [
        "Vetor de distância: nova estimativa via vizinho X = distância até X + distância que X anuncia até o destino. Escolhe-se a menor.",
        "No estado de enlace, os pacotes levam <strong>número de sequência</strong> (para descartar duplicatas e versões velhas) e <strong>idade</strong> (decrementada; ao chegar a zero, a informação é descartada)."
      ]}
    ]},
    { id: "outrosroteamentos", secao: "5.2.6–5.2.9", titulo: "Roteamento hierárquico, broadcast, multicast e anycast", blocos: [
      { tipo: "definicoes", itens: [
        ["Roteamento hierárquico", "Com redes grandes, as tabelas crescem demais. Os roteadores são divididos em <strong>regiões</strong>: cada um conhece os detalhes da sua região, mas só uma entrada para cada outra região. Economiza tabela ao custo de caminhos às vezes mais longos. Para N roteadores, o número ótimo de níveis é ln N."],
        ["Broadcast", "Enviar para todos. Opções: mandar uma cópia para cada destino (desperdício), <strong>roteamento multidestinos</strong>, <strong>inundação</strong>, e o <strong>encaminhamento pelo caminho reverso (RPF)</strong>: o roteador só repassa o pacote de broadcast se ele chegou pela linha que o próprio roteador usa para enviar à origem; senão, é provavelmente duplicata e é descartado. Melhor: usar uma <strong>spanning tree</strong>."],
        ["Multicast", "Enviar a um <strong>grupo</strong>. Cada roteador poda (<em>pruning</em>) a spanning tree para manter só os ramos com membros do grupo. Alternativa: <strong>árvores baseadas em núcleo</strong> (core-based trees), uma árvore compartilhada por grupo com raiz no núcleo. Os hosts entram em grupos com o <strong>IGMP</strong>; entre roteadores usa-se o <strong>PIM</strong>."],
        ["Anycast", "Entregar ao membro <strong>mais próximo</strong> de um grupo. Basta anunciar o mesmo endereço em vários lugares: o roteamento comum leva ao mais perto. Usado no DNS (servidores raiz)."]
      ]}
    ]},
    { id: "congestionamento", secao: "5.3", titulo: "Controle de congestionamento na camada de rede", blocos: [
      { tipo: "texto", html: "<strong>Congestionamento</strong>: carga maior do que a rede (ou parte dela) consegue tratar. Quando a carga se aproxima da capacidade, o atraso dispara; passando do ponto, a vazão útil cai (<strong>colapso de congestionamento</strong>), porque pacotes atrasados são retransmitidos e há duplicatas. Mais memória nos roteadores não resolve: pacotes ficam tanto tempo na fila que já foram retransmitidos (Nagle, 1987)." },
      { tipo: "alerta", html: "<strong>Controle de congestionamento</strong> é garantir que a <em>rede</em> aguente o tráfego (problema global). <strong>Controle de fluxo</strong> é proteger um <em>receptor</em> lento de um transmissor rápido (problema ponto a ponto). Os dois se confundem porque a solução para ambos é fazer o host transmitir mais devagar." },
      { tipo: "tabela", titulo: "Técnicas, da mais lenta à mais rápida (escala de tempo)", cabecalho: ["Técnica", "Ideia"], linhas: [
        ["Provisionamento", "Aumentar a capacidade onde o tráfego exige (meses)."],
        ["Roteamento ciente do tráfego", "Ajustar rotas conforme os padrões de tráfego do dia (cuidado com oscilações)."],
        ["Controle de admissão", "Recusar novos circuitos/fluxos se a rede não puder atendê-los."],
        ["Controle de tráfego (throttling)", "Avisar as origens para reduzir: <strong>pacotes reguladores (choke packets)</strong>, <strong>ECN</strong> (Explicit Congestion Notification: o roteador marca 2 bits no cabeçalho IP; o receptor avisa o transmissor) e <strong>pressão para trás (backpressure) salto a salto</strong>."],
        ["Descarte de carga (load shedding)", "Jogar pacotes fora quando não há saída. Política <em>vinho</em> (novo é melhor que velho, ex.: transferência de arquivo) ou <em>leite</em> (velho é melhor, ex.: mídia em tempo real). <strong>RED</strong> (detecção aleatória antecipada): descarta aleatoriamente antes de a fila encher, para os transmissores TCP reduzirem cedo."]
      ]}
    ]},
    { id: "qos", secao: "5.4", titulo: "Qualidade de serviço", blocos: [
      { tipo: "texto", html: "Um <strong>fluxo</strong> é caracterizado por quatro parâmetros: <strong>largura de banda</strong>, <strong>atraso</strong>, <strong>flutuação (jitter)</strong> e <strong>perda</strong>. Ex.: e-mail e transferência de arquivos toleram atraso e jitter; telefonia e videoconferência exigem atraso e jitter baixos. Também se fala em <strong>qualidade da experiência (QoE)</strong>, a qualidade percebida pelo usuário." },
      { tipo: "texto", html: "A solução mais simples é o <strong>superprovisionamento</strong> (capacidade de sobra), como faz a rede telefônica. Quando não basta, combinam-se técnicas:" },
      { tipo: "definicoes", itens: [
        ["Modelagem de tráfego (traffic shaping)", "Regular a taxa e as rajadas do tráfego que entra na rede, conforme um acordo (SLA). <strong>Policiamento</strong> é verificar se o tráfego cumpre o acordo."],
        ["Balde furado (leaky bucket)", "Os pacotes saem a uma taxa constante R, não importa como chegam; se o balde (fila de capacidade B) encher, os pacotes são descartados."],
        ["Balde de fichas (token bucket)", "Fichas entram no balde a uma taxa R, até a capacidade B. Para enviar, é preciso gastar fichas. Permite <strong>rajadas</strong> de até B mantendo a média R."],
        ["Escalonamento de pacotes", "Chamado de \"listagem de pacotes\" na tradução. Como o roteador escolhe qual pacote da fila sai: <strong>FIFO</strong> (com descarte no fim da fila), <strong>enfileiramento justo</strong> (fair queueing: uma fila por fluxo, atendidas em rodízio byte a byte), <strong>WFQ</strong> (enfileiramento justo ponderado, com pesos) e prioridades."],
        ["Controle de admissão", "Aceitar ou recusar um novo fluxo conforme os recursos (banda, buffer, CPU) disponíveis no caminho."]
      ]},
      { tipo: "formula", titulo: "Duração máxima de uma rajada no token bucket", eq: "S = B / (M − R)", html: "B = capacidade do balde (bytes), R = taxa das fichas, M = taxa máxima de saída do enlace. Ex.: B = 9.600 KB, M = 125 MB/s, R = 25 MB/s → rajada de ~94 ms." },
      { tipo: "tabela", cabecalho: ["", "Serviços integrados (IntServ)", "Serviços diferenciados (DiffServ)"], linhas: [
        ["Ideia", "Reservar recursos para <strong>cada fluxo</strong> ao longo do caminho", "Tratar <strong>classes</strong> de tráfego, sem estado por fluxo"],
        ["Mecanismo", "Protocolo <strong>RSVP</strong>: o receptor faz a reserva subindo a árvore multicast", "Pacotes marcados no campo <strong>DS (DSCP)</strong> do cabeçalho IP; cada roteador aplica um <strong>comportamento por salto (PHB)</strong>"],
        ["Classes", "—", "<strong>Encaminhamento expresso (EF)</strong>: baixa perda e atraso, como linha dedicada. <strong>Encaminhamento garantido (AF)</strong>: 4 classes × 3 níveis de prioridade de descarte"],
        ["Escala", "Difícil de escalar (estado por fluxo em cada roteador)", "Escala bem; implementado dentro de um domínio"]
      ]}
    ]},
    { id: "interligacao", secao: "5.5", titulo: "Interligação de redes", blocos: [
      { tipo: "texto", html: "Redes diferem em serviço (com ou sem conexão), endereçamento, broadcast/multicast, tamanho de pacote, ordem, QoS, confiabilidade, segurança e contabilização. A Internet resolve isso com uma camada comum: o <strong>IP</strong>, que qualquer rede consegue transportar. Roteadores conectam redes diferentes." },
      { tipo: "definicoes", itens: [
        ["Tunelamento", "Quando origem e destino estão na mesma tecnologia, mas há uma rede diferente no meio: o pacote é <strong>encapsulado</strong> inteiro dentro do pacote da rede do meio (ex.: IPv6 dentro de IPv4). Como um carro colocado num trem para atravessar o canal da Mancha. Não funciona se origem e destino forem de tecnologias diferentes."],
        ["Roteamento entre redes", "Em dois níveis: <strong>protocolo de gateway interior</strong> (dentro de um sistema autônomo, AS) e <strong>protocolo de gateway exterior</strong> (entre ASs). Na Internet: OSPF/IS-IS dentro e BGP entre ASs."],
        ["MTU", "Maximum Transmission Unit: o maior pacote que uma rede aceita (ex.: 1.500 bytes na Ethernet). O <strong>Path MTU</strong> é a menor MTU do caminho."],
        ["Fragmentação transparente", "O roteador de saída divide e o de entrada da rede seguinte remonta. Todos os fragmentos precisam passar pelo mesmo roteador."],
        ["Fragmentação não transparente", "Remontagem só no destino final (é o que o IPv4 faz). Fragmentos numerados com deslocamento (offset) e um bit de fim."],
        ["Descoberta da MTU do caminho", "Os pacotes saem com o bit <strong>DF</strong> (não fragmentar); se um roteador não puder passá-lo, descarta e envia uma mensagem de erro com a MTU dele. A origem reduz o tamanho e tenta de novo. É o caminho do IPv6."]
      ]}
    ]},
    { id: "sdn", secao: "5.6", titulo: "Redes definidas por software (SDN)", blocos: [
      { tipo: "texto", html: "SDN <strong>separa o plano de controle</strong> (que decide as rotas) <strong>do plano de dados</strong> (que encaminha os pacotes). O controle fica <strong>logicamente centralizado</strong> em um software (controlador), que instala regras nos switches. Facilita gerenciar, experimentar e reconfigurar a rede." },
      { tipo: "lista", itens: [
        "<strong>Plano de controle</strong>: controlador com visão global da rede; programas definem o comportamento. Pode ser fisicamente distribuído para tolerar falhas, mas é logicamente único.",
        "<strong>OpenFlow</strong>: protocolo para o controlador instalar regras de <strong>correspondência-ação</strong> (match-action) nas tabelas de fluxo dos switches (ex.: casar campos de cabeçalho e encaminhar, descartar, reescrever).",
        "<strong>Plano de dados programável</strong>: linguagens como <strong>P4</strong> permitem definir como o switch processa pacotes (até novos cabeçalhos).",
        "<strong>Telemetria programável</strong> (ex.: INT, In-band Network Telemetry): os próprios pacotes coletam medições (filas, atrasos) ao passar pelos switches."
      ]}
    ]},
    { id: "ipv4", secao: "5.7.1", titulo: "IPv4: o cabeçalho", blocos: [
      { tipo: "texto", html: "A Internet é uma coleção de <strong>sistemas autônomos (ASs)</strong> interconectados; o que os une é o protocolo <strong>IP</strong>, que oferece entrega por <strong>melhor esforço</strong> (sem garantias). O cabeçalho IPv4 tem <strong>20 bytes fixos</strong> mais opções (até 40 bytes)." },
      { tipo: "tabela", cabecalho: ["Campo", "Bits", "Função"], linhas: [
        ["Versão", "4", "4 para IPv4"],
        ["IHL", "4", "Tamanho do cabeçalho em palavras de 32 bits (mín. 5 = 20 bytes, máx. 15 = 60 bytes)"],
        ["Serviços diferenciados", "8", "6 bits de classe (DSCP) + 2 bits de ECN (antigo \"tipo de serviço\")"],
        ["Tamanho total", "16", "Cabeçalho + dados; máximo 65.535 bytes"],
        ["Identificação", "16", "Identifica a qual datagrama pertence um fragmento"],
        ["DF / MF", "1 + 1", "<strong>DF</strong> = não fragmentar; <strong>MF</strong> = mais fragmentos (todos menos o último)"],
        ["Deslocamento do fragmento", "13", "Posição do fragmento no datagrama, em unidades de <strong>8 bytes</strong>"],
        ["Tempo de vida (TTL)", "8", "Decrementado a cada salto; em 0, o pacote é descartado e a origem avisada"],
        ["Protocolo", "8", "Para quem entregar os dados: 6 = TCP, 17 = UDP, 1 = ICMP"],
        ["Checksum do cabeçalho", "16", "Só do cabeçalho; recalculado a cada salto (o TTL muda)"],
        ["Endereço de origem / destino", "32 + 32", "Endereços IP"],
        ["Opções", "variável", "Segurança, rota estrita/livre pela origem, registro de rota, timestamp"]
      ]}
    ]},
    { id: "enderecos", secao: "5.7.2", titulo: "Endereços IP, CIDR e NAT", blocos: [
      { tipo: "texto", html: "Um endereço IPv4 tem 32 bits, escrito em <strong>notação decimal com pontos</strong> (ex.: 128.208.2.151). O endereço pertence à <strong>interface</strong>, não ao host. É hierárquico: uma parte de <strong>rede (prefixo)</strong> e uma parte de <strong>host</strong>. O tamanho do prefixo é escrito como <code>/n</code> ou como <strong>máscara de sub-rede</strong> (ex.: /16 = 255.255.0.0)." },
      { tipo: "definicoes", itens: [
        ["Sub-redes", "Dividir internamente um bloco em blocos menores. Externamente a rede continua aparecendo como um prefixo só. Os roteadores fazem AND do endereço com a máscara para achar a sub-rede."],
        ["CIDR", "Roteamento interdomínio sem classes: blocos de qualquer tamanho e <strong>agregação de rotas</strong> (vários prefixos viram um maior, mais curto). Reduz as tabelas de roteamento."],
        ["Maior prefixo correspondente", "Se várias entradas da tabela casam com o destino, vence a de <strong>prefixo mais longo</strong> (mais específica)."],
        ["Endereçamento com classes (histórico)", "Classe A (/8, primeiro bit 0), B (/16, 10), C (/24, 110), D (multicast, 1110), E (reservada, 1111). Desperdiçava endereços: substituído pelo CIDR."],
        ["Endereços especiais", "Tudo 0 = este host; rede com host 0 = a rede; tudo 1 = broadcast na rede local; rede com host todo 1 = broadcast dirigido; <strong>127.x.x.x</strong> = loopback."],
        ["NAT", "Para contornar a falta de endereços: dentro da rede usam-se endereços privados e, na saída, a caixa NAT troca o endereço de origem pelo único endereço público, usando o <strong>número de porta</strong> TCP/UDP para saber a qual máquina interna devolver a resposta."]
      ]},
      { tipo: "tabela", titulo: "Faixas privadas (nunca podem aparecer na Internet)", cabecalho: ["Faixa", "Prefixo", "Endereços"], linhas: [
        ["10.0.0.0 – 10.255.255.255", "10.0.0.0/8", "16.777.216"],
        ["172.16.0.0 – 172.31.255.255", "172.16.0.0/12", "1.048.576"],
        ["192.168.0.0 – 192.168.255.255", "192.168.0.0/16", "65.536"]
      ]},
      { tipo: "alerta", html: "Críticas ao NAT: viola o modelo de que cada endereço IP identifica uma máquina; quebra a conectividade fim a fim (de fora não dá para iniciar conexão para dentro); deixa a Internet com estado como se fosse orientada a conexões; viola a independência das camadas (mexe em portas TCP/UDP); atrapalha aplicações que enviam endereços na carga, como o FTP." },
      { tipo: "prova", itens: [
        "Um bloco /n tem 2<sup>32−n</sup> endereços. Ex.: /22 → 1.024 endereços.",
        "Os blocos são atribuídos pela ICANN às RIRs regionais, que repassam aos ISPs."
      ]}
    ]},
    { id: "ipv6", secao: "5.7.3", titulo: "IPv6", blocos: [
      { tipo: "texto", html: "Criado porque os endereços IPv4 estão acabando. Objetivos: bilhões de hosts, tabelas menores, protocolo mais simples (processamento mais rápido), mais segurança, atenção ao tipo de serviço, multicast, mobilidade e convivência com o IPv4." },
      { tipo: "lista", itens: [
        "Endereços de <strong>128 bits</strong>, escritos em 8 grupos de 4 dígitos hexadecimais separados por <code>:</code>. Zeros à esquerda podem sumir e uma sequência de grupos zerados vira <code>::</code> (uma vez só). Ex.: <code>8000::123:4567:89AB:CDEF</code>. Endereços IPv4 podem ser escritos como <code>::192.31.20.46</code>.",
        "Cabeçalho fixo de <strong>40 bytes</strong> com só 7 campos (antes 13): versão, <strong>classe de tráfego</strong>, <strong>rótulo de fluxo</strong> (20 bits), tamanho da carga, <strong>próximo cabeçalho</strong>, <strong>limite de saltos</strong> (equivale ao TTL), origem e destino.",
        "<strong>Não há checksum</strong> no cabeçalho (camadas de cima já verificam) nem campos de fragmentação no cabeçalho principal.",
        "<strong>Cabeçalhos de extensão</strong> opcionais encadeados pelo campo próximo cabeçalho: opções salto a salto (ex.: jumbogramas acima de 64 KB), opções de destino, roteamento, fragmento, autenticação, carga de segurança criptografada.",
        "<strong>Só a origem fragmenta</strong>; os roteadores não fragmentam (usa-se descoberta da MTU do caminho). MTU mínima de 1.280 bytes.",
        "Transição lenta: pilha dupla, túneis IPv6 sobre IPv4 e tradução."
      ]}
    ]},
    { id: "controle", secao: "5.7.4–5.7.5", titulo: "ICMP, ARP, DHCP e MPLS", blocos: [
      { tipo: "tabela", titulo: "ICMP (Internet Control Message Protocol)", cabecalho: ["Mensagem", "Significado"], linhas: [
        ["Destination unreachable", "Não foi possível entregar o pacote (inclusive: precisava fragmentar e DF estava ligado)."],
        ["Time exceeded", "O TTL chegou a 0. Base do <strong>traceroute</strong>, que envia pacotes com TTL 1, 2, 3..."],
        ["Parameter problem", "Campo do cabeçalho inválido."],
        ["Source quench", "Pedia para a origem desacelerar (obsoleto)."],
        ["Redirect", "Avisa o host que há uma rota melhor."],
        ["Echo / Echo reply", "Testa se um destino está vivo: base do <strong>ping</strong>."],
        ["Timestamp request / reply", "Como o echo, mas com marca de tempo."],
        ["Router advertisement / solicitation", "Descobrir roteadores próximos."]
      ]},
      { tipo: "definicoes", itens: [
        ["ARP", "Descobre o <strong>endereço Ethernet (MAC)</strong> a partir do endereço IP: o host envia em broadcast \"quem tem o IP X?\" e o dono responde com seu MAC. As respostas ficam em <strong>cache</strong> por alguns minutos. O <strong>ARP gratuito</strong> é o host perguntando pelo próprio IP ao iniciar (detecta duplicados e atualiza caches). Para destinos fora da LAN, o host usa o MAC do <strong>roteador padrão</strong>; o <strong>proxy ARP</strong> é o roteador respondendo por hosts de outra rede."],
        ["DHCP", "Atribui endereços automaticamente. O host envia em broadcast um <strong>DHCP DISCOVER</strong>; o servidor (ou um <em>relay agent</em> no roteador, que repassa para um servidor em outra rede) responde com um <strong>DHCP OFFER</strong>. O endereço é <strong>alugado (leasing)</strong> por um tempo e precisa ser renovado. Também informa máscara, gateway padrão e servidores DNS."],
        ["MPLS", "Multiprotocol Label Switching: acrescenta na frente do pacote IP um <strong>rótulo</strong> de 4 bytes (rótulo de 20 bits, QoS, bit S de fim de pilha, TTL). Os roteadores (LSRs) encaminham só olhando o rótulo, como circuitos virtuais; o roteador de borda (LER) classifica o pacote em uma <strong>FEC</strong> (classe de equivalência de encaminhamento). Rótulos podem ser empilhados. Usado por ISPs para engenharia de tráfego, QoS e VPNs. Fica entre as camadas 2 e 3 (\"camada 2,5\")."]
      ]}
    ]},
    { id: "ospfbgp", secao: "5.7.6–5.8", titulo: "OSPF, BGP, multicast na Internet e política", blocos: [
      { tipo: "definicoes", itens: [
        ["OSPF", "Protocolo de gateway interior de <strong>estado de enlace</strong>, padrão aberto (RFC 2328). Suporta métricas de distância variadas, adapta-se rápido, permite <strong>balanceamento de carga</strong> entre caminhos de mesmo custo (ECMP), suporta hierarquia e tem segurança (autenticação)."],
        ["Áreas OSPF", "O AS é dividido em <strong>áreas</strong>; a <strong>área 0 é o backbone</strong>, ao qual todas as outras se ligam. Roteadores: internos, de <strong>borda de área (ABR)</strong>, de backbone e de <strong>borda de AS (ASBR)</strong>. Em uma LAN, elege-se um <strong>roteador designado</strong> para reduzir o número de adjacências."],
        ["Mensagens OSPF", "HELLO (descobrir vizinhos), LINK STATE UPDATE (enviar custos), LINK STATE ACK, DATABASE DESCRIPTION (anunciar quais atualizações tem), LINK STATE REQUEST (pedir informações)."],
        ["BGP", "Protocolo de gateway <strong>exterior</strong>, entre ASs. O que importa não é só o caminho mais curto, mas a <strong>política</strong>: acordos comerciais, quem paga a quem, tráfego que não pode atravessar certos ASs. É um <strong>protocolo de vetor de caminho</strong>: em vez de só o custo, cada rota leva o <strong>roteador do próximo hop</strong> e a sequência de ASs percorridos (o <strong>caminho do AS</strong>), o que permite detectar loops. Roteadores BGP conversam por <strong>conexões TCP</strong>."],
        ["Políticas BGP", "Um ISP anuncia aos seus <strong>clientes</strong> todas as rotas; a <strong>pares (peers)</strong> e a provedores de trânsito anuncia só as rotas dos próprios clientes. Assim não fornece trânsito de graça. Rotas são preferidas: clientes > pares > provedores; depois, caminho de ASs mais curto; depois, menor custo interno (<strong>roteamento batata quente</strong>: entregar o tráfego ao outro AS o mais cedo possível)."],
        ["eBGP / iBGP", "eBGP entre ASs diferentes; iBGP distribui as rotas aprendidas para os roteadores dentro do mesmo AS."],
        ["Multicast na Internet", "Endereços da antiga classe D (224.0.0.0/4). <strong>IGMP</strong> entre hosts e roteador; <strong>PIM</strong> entre roteadores (modo denso: inundar e podar; modo esparso: árvores com ponto de encontro)."]
      ]},
      { tipo: "texto", html: "<strong>Política na camada de rede</strong>: disputas de peering entre grandes redes (quem paga a interconexão quando o tráfego é desbalanceado, como com provedores de vídeo) e a priorização de tráfego, ligada ao debate da neutralidade da rede." }
    ]}
  ],
  questoes: [
    { id: "c5q01", tipo: "unica", enunciado: "Qual é a diferença entre roteamento e encaminhamento?",
      opcoes: ["São sinônimos.", "Roteamento preenche e atualiza as tabelas (escolhe as rotas); encaminhamento consulta a tabela para decidir a saída de cada pacote.", "Encaminhamento é feito só em circuitos virtuais.", "Roteamento é feito no host e encaminhamento no switch."], correta: [1],
      explicacao: "O algoritmo de roteamento roda em segundo plano montando as tabelas; o encaminhamento é a ação rápida feita para cada pacote que chega.", ref: "§ 5.2" },
    { id: "c5q02", tipo: "unica", enunciado: "Em uma rede de circuitos virtuais, o que acontece quando um roteador do caminho falha?",
      opcoes: ["Só o pacote que estava no roteador se perde.", "Todos os circuitos virtuais que passavam por ele são encerrados.", "Nada: os pacotes desviam sozinhos.", "A rede se transforma em rede de datagramas."], correta: [1],
      explicacao: "Os circuitos dependem do estado guardado nos roteadores. Em datagramas, só os pacotes que estavam naquele roteador se perdem.", ref: "§ 5.1.5" },
    { id: "c5q03", tipo: "unica", enunciado: "O problema da contagem ao infinito é característico de qual tipo de algoritmo?",
      opcoes: ["Estado de enlace", "Vetor de distância", "Inundação", "Dijkstra centralizado"], correta: [1],
      explicacao: "No vetor de distância as más notícias (queda de enlace) se propagam devagar, com vizinhos aumentando as distâncias um do outro aos poucos.", ref: "§ 5.2.4" },
    { id: "c5q04", tipo: "multipla", enunciado: "Quais passos fazem parte do roteamento de estado de enlace?",
      opcoes: ["Descobrir os vizinhos e seus endereços (HELLO).", "Medir o custo até cada vizinho.", "Enviar o pacote de estado de enlace a todos os roteadores.", "Trocar a tabela inteira só com os vizinhos, sem conhecer a topologia."], correta: [0, 1, 2],
      explicacao: "Trocar a tabela só com os vizinhos é o vetor de distância. No estado de enlace, todos recebem o mapa e rodam Dijkstra.", ref: "§ 5.2.5" },
    { id: "c5q05", tipo: "unica", enunciado: "No encaminhamento pelo caminho reverso (RPF), quando um roteador repassa um pacote de broadcast?",
      opcoes: ["Sempre, por todas as linhas.", "Só se o pacote chegou pela linha que o roteador normalmente usa para enviar pacotes à origem do broadcast.", "Só se o TTL for maior que 10.", "Só se for o roteador raiz."], correta: [1],
      explicacao: "Pacotes que chegam pelo caminho preferido provavelmente são a primeira cópia; os outros são duplicatas e são descartados.", ref: "§ 5.2.7" },
    { id: "c5q06", tipo: "unica", enunciado: "Qual técnica de modelagem de tráfego permite rajadas e mantém uma taxa média limitada?",
      opcoes: ["Balde furado (leaky bucket)", "Balde de fichas (token bucket)", "FIFO", "RED"], correta: [1],
      explicacao: "As fichas se acumulam até a capacidade B; uma rajada pode gastá-las de uma vez. O leaky bucket força uma saída constante.", ref: "§ 5.4" },
    { id: "c5q07", tipo: "unica", enunciado: "Por que o RED (Random Early Detection) descarta pacotes antes de a fila do roteador encher?",
      opcoes: ["Para economizar energia.", "Para que transmissores TCP percebam a perda e reduzam a taxa cedo, antes de um congestionamento grave.", "Para dar prioridade ao tráfego de voz.", "Para detectar ataques."], correta: [1],
      explicacao: "O TCP interpreta perda como sinal de congestionamento; descartar aleatoriamente cedo faz as origens desacelerarem aos poucos.", ref: "§ 5.3.2" },
    { id: "c5q08", tipo: "unica", enunciado: "Qual é a principal diferença entre os serviços integrados (IntServ) e os serviços diferenciados (DiffServ)?",
      opcoes: ["O IntServ trabalha com classes e o DiffServ com reservas por fluxo.", "O IntServ reserva recursos por fluxo (RSVP); o DiffServ trata classes marcadas no cabeçalho, sem estado por fluxo.", "O DiffServ só funciona em IPv6.", "Não há diferença prática."], correta: [1],
      explicacao: "Por isso o DiffServ escala melhor. Suas classes incluem encaminhamento expresso (EF) e garantido (AF).", ref: "§ 5.4.4–5.4.5" },
    { id: "c5q09", tipo: "unica", enunciado: "No IPv4, em qual unidade é medido o campo de deslocamento do fragmento?",
      opcoes: ["Bits", "Bytes", "Múltiplos de 8 bytes", "Palavras de 32 bits"], correta: [2],
      explicacao: "Com 13 bits em unidades de 8 bytes, cobre 8.192 × 8 = 65.536 bytes. Por isso todos os fragmentos, menos o último, têm tamanho múltiplo de 8.", ref: "§ 5.7.1" },
    { id: "c5q10", tipo: "unica", enunciado: "Quantos endereços tem um bloco 192.168.4.0/22?",
      opcoes: ["256", "512", "1.024", "4.096"], correta: [2],
      explicacao: "2^(32−22) = 2¹⁰ = 1.024 endereços (de 192.168.4.0 a 192.168.7.255).", ref: "§ 5.7.2" },
    { id: "c5q11", tipo: "unica", enunciado: "Um roteador tem as rotas 10.0.0.0/8 e 10.1.0.0/16. Para onde ele encaminha um pacote com destino 10.1.2.3?",
      opcoes: ["Pela rota /8, porque vem primeiro.", "Pela rota /16, porque é o prefixo mais longo que corresponde.", "Para as duas.", "Descarta o pacote, por ambiguidade."], correta: [1],
      explicacao: "Regra do maior prefixo correspondente: vence a rota mais específica.", ref: "§ 5.7.2" },
    { id: "c5q12", tipo: "multipla", enunciado: "Quais são críticas ao NAT apresentadas no livro?",
      opcoes: ["Quebra a conectividade fim a fim: de fora não se consegue iniciar uma conexão para dentro.", "Viola a independência das camadas, alterando portas TCP/UDP.", "Aumenta o número de endereços públicos usados.", "Atrapalha protocolos que levam endereços IP na carga, como o FTP."], correta: [0, 1, 3],
      explicacao: "O NAT existe justamente para economizar endereços públicos: vários hosts compartilham um só.", ref: "§ 5.7.2" },
    { id: "c5q13", tipo: "multipla", enunciado: "Quais afirmações sobre o IPv6 estão corretas?",
      opcoes: ["Os endereços têm 128 bits.", "O cabeçalho fixo tem 40 bytes e não tem checksum.", "Os roteadores fragmentam pacotes grandes no caminho.", "Opções vão em cabeçalhos de extensão encadeados pelo campo próximo cabeçalho."], correta: [0, 1, 3],
      explicacao: "No IPv6 só a origem fragmenta; os roteadores não fragmentam e a origem usa a descoberta da MTU do caminho.", ref: "§ 5.7.3" },
    { id: "c5q14", tipo: "unica", enunciado: "Qual mensagem ICMP o traceroute usa para descobrir os roteadores do caminho?",
      opcoes: ["Echo reply", "Time exceeded", "Redirect", "Source quench"], correta: [1],
      explicacao: "Ele envia pacotes com TTL 1, 2, 3... Cada roteador que zera o TTL descarta o pacote e devolve TIME EXCEEDED, revelando seu endereço.", ref: "§ 5.7.4" },
    { id: "c5q15", tipo: "unica", enunciado: "Qual protocolo descobre o endereço Ethernet correspondente a um endereço IP na mesma LAN?",
      opcoes: ["DHCP", "ARP", "ICMP", "DNS"], correta: [1],
      explicacao: "O ARP pergunta em broadcast quem tem aquele IP; o dono responde com seu MAC. O DHCP atribui endereços IP; o DNS traduz nomes.", ref: "§ 5.7.4" },
    { id: "c5q16", tipo: "unica", enunciado: "Por que se diz que o BGP é um protocolo de vetor de caminho?",
      opcoes: ["Porque calcula Dijkstra sobre o mapa completo da Internet.", "Porque os anúncios levam a lista completa de ASs do caminho, o que permite detectar loops e aplicar políticas.", "Porque só funciona dentro de um AS.", "Porque usa inundação para todos os roteadores."], correta: [1],
      explicacao: "O caminho do AS registra os ASs percorridos; se um AS vê o próprio número no caminho, descarta a rota (loop).", ref: "§ 5.7.7" },
    { id: "c5q17", tipo: "unica", enunciado: "Em uma rede OSPF dividida em áreas, qual é o papel da área 0?",
      opcoes: ["É a área sem roteadores.", "É o backbone, ao qual todas as outras áreas se ligam.", "É a área do roteador designado.", "É reservada para o BGP."], correta: [1],
      explicacao: "O tráfego entre áreas passa pelo backbone (área 0) por meio dos roteadores de borda de área.", ref: "§ 5.7.6" },
    { id: "c5q18", tipo: "vf", enunciado: "Na SDN, o plano de controle é separado do plano de dados e fica logicamente centralizado em um controlador, que instala regras de correspondência-ação nos switches (por exemplo, via OpenFlow).",
      correta: true,
      explicacao: "Essa separação é a ideia central da SDN; P4 ainda permite programar o próprio plano de dados.", ref: "§ 5.6" }
  ]
});
