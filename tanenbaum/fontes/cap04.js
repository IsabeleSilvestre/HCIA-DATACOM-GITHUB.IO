CAPITULOS.push({
  id: "cap4", numero: 4, titulo: "A subcamada de controle de acesso ao meio", paginas: "173–230",
  introducao: "Quando vários usuários dividem um canal de broadcast, quem transmite? Este capítulo cobre a alocação de canais, os protocolos de acesso múltiplo (ALOHA, CSMA, livres de colisão), a Ethernet em todas as suas velocidades, as LANs sem fio 802.11, o Bluetooth, o DOCSIS e a comutação na camada de enlace: bridges, spanning tree e VLANs.",
  topicos: [
    { id: "alocacao", secao: "4.1", titulo: "O problema da alocação de canais", blocos: [
      { tipo: "texto", html: "A subcamada <strong>MAC</strong> (Medium Access Control) é a parte de baixo da camada de enlace que decide quem usa um <strong>canal de acesso múltiplo</strong> (canal de broadcast). É especialmente importante em LANs." },
      { tipo: "texto", html: "<strong>Alocação estática</strong> (FDM ou TDM) divide o canal em N partes fixas. Funciona bem com poucos usuários e tráfego constante, mas é ineficiente com tráfego em <strong>rajadas</strong>: partes ficam ociosas enquanto outras estações têm fila. Dividir um canal em N subcanais multiplica o atraso médio por N." },
      { tipo: "lista", titulo: "Premissas para a alocação dinâmica", itens: [
        "<strong>Tráfego independente</strong>: N estações geram quadros de forma independente (modelo de Poisson).",
        "<strong>Canal único</strong> compartilhado por todas.",
        "<strong>Colisões observáveis</strong>: se dois quadros se sobrepõem, ambos se perdem e todas as estações conseguem detectar isso.",
        "<strong>Tempo contínuo ou segmentado (slotted)</strong>.",
        "<strong>Detecção de portadora ou não</strong>: as estações conseguem (ou não) saber se o canal está em uso antes de transmitir."
      ]}
    ]},
    { id: "aloha", secao: "4.2.1–4.2.2", titulo: "ALOHA e CSMA", blocos: [
      { tipo: "definicoes", itens: [
        ["ALOHA puro", "Criado na Universidade do Havaí (anos 1970). Cada estação transmite quando quiser; se houver colisão, espera um tempo aleatório e tenta de novo. O <strong>período de vulnerabilidade</strong> é de 2 tempos de quadro."],
        ["Slotted ALOHA", "O tempo é dividido em slots do tamanho de um quadro e só se pode transmitir no início de um slot. O período de vulnerabilidade cai pela metade."],
        ["CSMA 1-persistente", "Escuta o canal; se estiver livre, transmite; se ocupado, espera ficar livre e transmite imediatamente (probabilidade 1). Colide muito quando várias estações esperam o mesmo fim."],
        ["CSMA não persistente", "Se o canal estiver ocupado, espera um tempo aleatório antes de escutar de novo. Melhor utilização, mais atraso."],
        ["CSMA p-persistente", "Para canais segmentados: se livre, transmite com probabilidade p e adia para o próximo slot com probabilidade q = 1 − p."],
        ["CSMA/CD", "Com detecção de colisão: ao perceber colisão, a estação <strong>aborta</strong> a transmissão imediatamente, economizando tempo. Base da Ethernet clássica."]
      ]},
      { tipo: "tabela", titulo: "Desempenho do ALOHA (G = carga oferecida por tempo de quadro)", cabecalho: ["Protocolo", "Vazão S", "Máximo"], linhas: [
        ["ALOHA puro", "S = G·e<sup>−2G</sup>", "Em G = 0,5: S = 1/(2e) ≈ <strong>0,184 (18%)</strong>"],
        ["Slotted ALOHA", "S = G·e<sup>−G</sup>", "Em G = 1: S = 1/e ≈ <strong>0,368 (37%)</strong>, o dobro"]
      ]},
      { tipo: "prova", itens: [
        "No slotted ALOHA com G = 1: cerca de 37% de slots vazios, 37% de sucessos e 26% de colisões.",
        "No CSMA/CD, o tempo para ter certeza de que pegou o canal é <strong>2τ</strong>, onde τ é o tempo de propagação entre as estações mais distantes. Por isso o quadro precisa durar pelo menos 2τ.",
        "O livro modela o CSMA/CD como períodos alternados de disputa (contenção), transmissão e inatividade."
      ]}
    ]},
    { id: "semcolisao", secao: "4.2.3–4.2.4", titulo: "Protocolos livres de colisão e de disputa limitada", blocos: [
      { tipo: "definicoes", itens: [
        ["Protocolo de mapa de bits (bit-map)", "Um período de disputa com N slots: a estação j põe 1 no slot j se tiver quadro. Depois as estações transmitem em ordem. É um <strong>protocolo de reserva</strong>. Overhead de 1 bit por estação; favorece estações de número alto em carga baixa."],
        ["Passagem de token", "Uma mensagem (token) circula em ordem predefinida; só quem tem o token transmite. Ex.: token ring, FDDI."],
        ["Contagem regressiva binária", "Cada estação transmite seu endereço bit a bit, começando do mais significativo; os bits são combinados com OR. Quem vê um 1 onde tem 0 desiste. Vence o <strong>maior endereço</strong>; eficiência de d/(d + log₂N)."],
        ["Protocolos de disputa limitada", "Combinam o melhor dos dois: disputa em carga baixa (pouco atraso) e menos disputa em carga alta. Dividem as estações em grupos e só um grupo disputa cada slot."],
        ["Protocolo de percurso em árvore (tree walk)", "As estações são folhas de uma árvore binária. Após uma colisão, só as estações de uma subárvore disputam o slot seguinte, descendo até isolar uma única estação."]
      ]}
    ]},
    { id: "lansemfio", secao: "4.2.5", titulo: "Protocolos de LANs sem fio", blocos: [
      { tipo: "definicoes", itens: [
        ["Problema do terminal oculto", "A e C estão fora do alcance uma da outra, mas ambas alcançam B. A transmite para B; C não ouve A, acha o canal livre e também transmite para B: colisão em B."],
        ["Problema do terminal exposto", "B transmite para A. C quer transmitir para D (que está longe de B), mas ouve B e acha erradamente que não pode transmitir."],
        ["MACA (RTS/CTS)", "O transmissor manda um pequeno <strong>RTS</strong> (Request to Send) com o tamanho do quadro; o receptor responde com <strong>CTS</strong> (Clear to Send). Quem ouve o CTS fica em silêncio (evita o terminal oculto); quem ouve só o RTS pode transmitir (alivia o terminal exposto)."]
      ]},
      { tipo: "alerta", html: "Em uma LAN sem fio, o que importa é a interferência <strong>no receptor</strong>, não no transmissor. Por isso a simples detecção de portadora do transmissor não basta." }
    ]},
    { id: "ethernet", secao: "4.3", titulo: "Ethernet", blocos: [
      { tipo: "texto", html: "A <strong>Ethernet clássica</strong> (10 Mbps, padrão IEEE 802.3, de Metcalfe e Boggs na Xerox PARC) usava um cabo coaxial grosso compartilhado (10Base5, máx. 500 m por segmento; até 2,5 km com repetidores). Era half-duplex e usava <strong>CSMA/CD</strong>." },
      { tipo: "tabela", titulo: "Quadro Ethernet (DIX e IEEE 802.3)", cabecalho: ["Campo", "Bytes", "Observação"], linhas: [
        ["Preâmbulo", "8", "10101010 repetido para sincronizar; no 802.3, o último byte (10101011) é o delimitador de início de quadro"],
        ["Endereço de destino", "6", "Primeiro bit transmitido = 0 (individual) ou 1 (grupo: multicast). Tudo 1 = broadcast"],
        ["Endereço de origem", "6", "Endereço MAC único; os 3 primeiros bytes identificam o fabricante (OUI)"],
        ["Tipo / Tamanho", "2", "Valor ≥ 0x600 (1536) = tipo (ex.: 0x0800 = IPv4); &lt; = tamanho (802.3 com LLC)"],
        ["Dados", "0–1.500", "Máximo de 1.500 bytes"],
        ["Preenchimento (pad)", "0–46", "Garante o quadro mínimo"],
        ["Checksum", "4", "CRC-32"]
      ]},
      { tipo: "prova", itens: [
        "Quadro mínimo de <strong>64 bytes</strong> (do endereço de destino ao checksum). A 10 Mbps, com 2.500 m e 4 repetidores, o tempo de ida e volta é de ~50 μs, que equivale a 500 bits; arredondado para <strong>512 bits = 64 bytes</strong>. Assim o transmissor ainda está transmitindo quando a colisão volta.",
        "<strong>Recuo exponencial binário</strong>: após a i-ésima colisão, espera um número aleatório de slots (de 51,2 μs) entre 0 e 2<sup>i</sup> − 1. Congela em 1.023 após 10 colisões e desiste após 16.",
        "Ao detectar colisão, a estação envia um sinal de reforço (jam) e aborta."
      ]},
      { tipo: "texto", html: "<strong>Ethernet comutada</strong>: com hubs, todas as estações ficam num único domínio de colisão. Com <strong>switches</strong>, cada porta é seu próprio domínio de colisão; com enlaces full-duplex, <strong>não há colisões</strong> e o CSMA/CD não é mais necessário. O switch encaminha quadros entre portas em paralelo e guarda em buffer quadros para portas ocupadas." },
      { tipo: "tabela", titulo: "Evolução da Ethernet", cabecalho: ["Padrão", "Velocidade", "Exemplos de meio"], linhas: [
        ["Clássica (802.3)", "10 Mbps", "10Base5 (coaxial grosso), 10Base2 (fino), 10Base-T (par trançado), Manchester"],
        ["Fast Ethernet (802.3u, 1995)", "100 Mbps", "100Base-T4 (Cat 3), 100Base-TX (Cat 5, 4B/5B), 100Base-FX (fibra). Mantém formato de quadro; tamanho máx. da rede cai ~10×. <strong>Autonegociação</strong> de velocidade e duplex"],
        ["Gigabit Ethernet (802.3ab/z)", "1 Gbps", "1000Base-T (4 pares Cat 5), 1000Base-SX/LX (fibra). Full-duplex na prática; para half-duplex: <em>carrier extension</em> e <em>frame bursting</em>. <strong>Quadros jumbo</strong> (até ~9 KB) e controle de fluxo com quadros PAUSE"],
        ["10 Gigabit (802.3ae etc.)", "10 Gbps", "Fibra e Cat 6a/7. Só full-duplex; sem CSMA/CD. Codificação 64B/66B"],
        ["40 e 100 Gigabit (802.3ba)", "40/100 Gbps", "Vários canais paralelos (pistas), fibra e cobre de curta distância, em data centers"]
      ]}
    ]},
    { id: "wifi", secao: "4.4", titulo: "LANs sem fio 802.11", blocos: [
      { tipo: "texto", html: "Dois modos: <strong>infraestrutura</strong> (clientes ligados a um <strong>ponto de acesso, AP</strong>, que se liga à rede com fio: <em>sistema de distribuição</em>) e <strong>ad hoc</strong> (entre computadores). A rede é identificada pelo <strong>SSID</strong>." },
      { tipo: "tabela", titulo: "Camadas físicas", cabecalho: ["Padrão", "Ano", "Faixa", "Técnica", "Velocidade"], linhas: [
        ["802.11 (legado)", "1997", "2,4 GHz", "Salto de frequência / DSSS / infravermelho", "1–2 Mbps"],
        ["802.11b", "1999", "2,4 GHz", "Espectro de dispersão (DSSS)", "11 Mbps"],
        ["802.11a", "1999", "5 GHz", "OFDM", "54 Mbps"],
        ["802.11g", "2003", "2,4 GHz", "OFDM", "54 Mbps"],
        ["802.11n (WiFi 4)", "2009", "2,4 e 5 GHz", "OFDM + <strong>MIMO</strong> (várias antenas no transmissor e no receptor)", "Centenas de Mbps"],
        ["802.11ac (WiFi 5)", "2013", "Só 5 GHz (aparelhos só de 2,4 GHz não usam)", "OFDM + MU-MIMO, canais mais largos", "Gbps"],
        ["802.11ax (WiFi 6)", "2019", "2,4 e 5 GHz", "<strong>OFDMA</strong> + MU-MIMO", "Ainda mais velocidade"]
      ]},
      { tipo: "definicoes", itens: [
        ["CSMA/CA", "Escuta o canal; se livre por um intervalo (DIFS), transmite; se ocupado, espera ficar livre e conta um <strong>recuo aleatório</strong> em slots, pausando a contagem enquanto o canal estiver ocupado. Cada quadro <strong>unicast é confirmado (ACK)</strong>; sem ACK, considera erro e dobra o recuo."],
        ["DCF / PCF", "DCF (função de coordenação distribuída) = CSMA/CA, sem controle central; é o modo usado. PCF (com o AP coordenando) praticamente não é usada."],
        ["Detecção virtual de portadora (NAV)", "Cada quadro informa no campo <strong>Duração</strong> por quanto tempo o canal ficará ocupado; as outras estações marcam o NAV e não transmitem."],
        ["Espaçamentos entre quadros", "<strong>SIFS</strong> (menor: ACK, CTS, rajadas), <strong>AIFS</strong> (tráfego com prioridades, 802.11e), <strong>DIFS</strong> (quadros normais), <strong>EIFS</strong> (após quadro com erro). Quanto menor o intervalo, maior a prioridade."],
        ["Economia de energia", "O AP manda <strong>beacons</strong> periódicos; os clientes dormem e o AP guarda os quadros deles (mapa TIM). Também APSD (U-APSD)."],
        ["Adaptação de taxa", "Estações reduzem a taxa (modulação mais robusta) quando muitos quadros se perdem."]
      ]},
      { tipo: "texto", html: "<strong>Quadro 802.11</strong>: campo de controle, duração, <strong>três endereços</strong> (receptor, transmissor e o terceiro: o destino ou origem final na rede com fio, porque o AP é só um ponto de passagem; o quarto existe em casos de ponte), sequência, dados (até 2.312 bytes) e checksum. Há quadros de dados, de controle (RTS, CTS, ACK) e de gerenciamento (beacon, associação)." },
      { tipo: "lista", titulo: "Serviços", itens: [
        "<strong>Associação</strong> (ligar-se a um AP), <strong>reassociação</strong> (mudar de AP: roaming) e <strong>desassociação</strong>.",
        "<strong>Autenticação</strong>: com <strong>WPA2</strong> (802.11i), usando senha compartilhada ou servidor (802.1X) e criptografia AES. WEP era falho.",
        "<strong>Distribuição</strong> (como encaminhar quadros), <strong>integração</strong> (traduzir para redes não 802.11), <strong>entrega de dados</strong>, <strong>QoS</strong> e controle de potência de transmissão."
      ]}
    ]},
    { id: "bluetooth", secao: "4.5–4.6", titulo: "Bluetooth e DOCSIS", blocos: [
      { tipo: "lista", titulo: "Bluetooth (IEEE 802.15.1)", itens: [
        "Unidade básica: a <strong>piconet</strong>, com um nó <strong>mestre</strong> e até <strong>7 escravos ativos</strong> (e até 255 estacionados) a até ~10 m. Várias piconets ligadas formam uma <strong>scatternet</strong>.",
        "O mestre controla o relógio e decide quem transmite em cada slot (TDM): sistema centralizado, sem colisão.",
        "Opera na faixa ISM de 2,4 GHz com <strong>salto de frequência</strong>: 79 canais de 1 MHz, 1.600 saltos por segundo. O salto adaptativo evita canais usados pelo WiFi.",
        "Aplicações definidas por <strong>perfis</strong> (fone de ouvido, teclado, transferência de arquivos...).",
        "Enlaces: <strong>SCO</strong> (síncrono, para voz em tempo real) e <strong>ACL</strong> (assíncrono, para dados). Camada L2CAP acima.",
        "<strong>Bluetooth 5</strong>: foco em IoT, maior alcance e taxa em modo de baixa energia (BLE)."
      ]},
      { tipo: "lista", titulo: "DOCSIS na subcamada MAC", itens: [
        "Ao ligar, o modem faz <strong>ranging</strong> (alcance): mede a distância até o CMTS para ajustar o tempo de transmissão.",
        "O upstream é dividido em <strong>minislots</strong>. O modem pede minislots em um período de disputa (pode colidir, com recuo exponencial); o CMTS concede e anuncia a alocação.",
        "O downstream é controlado só pelo CMTS: não há disputa."
      ]}
    ]},
    { id: "comutacao", secao: "4.7", titulo: "Comutação na camada de enlace", blocos: [
      { tipo: "texto", html: "<strong>Bridges</strong> (pontes) ligam várias LANs em uma única LAN lógica, operando na camada de enlace com base nos endereços MAC. Hoje \"bridge\" e \"switch\" significam praticamente a mesma coisa." },
      { tipo: "lista", titulo: "Learning bridge (aprendizado reverso)", ordenada: true, itens: [
        "A bridge funciona em <strong>modo promíscuo</strong>: recebe todo quadro de todas as portas.",
        "Aprende: anota o <strong>endereço de origem</strong> e a porta por onde o quadro chegou numa tabela hash (com marca de tempo; entradas antigas expiram em alguns minutos).",
        "Encaminha: se a porta de destino for a mesma de origem → descarta; se for outra conhecida → envia só por ela; se o destino for desconhecido (ou broadcast) → <strong>inunda</strong> (flooding) por todas as portas menos a de entrada."
      ]},
      { tipo: "texto", html: "Com bridges em <strong>cut-through</strong>, o quadro começa a ser encaminhado assim que o endereço de destino chega, sem esperar o quadro inteiro (store-and-forward)." },
      { tipo: "texto", html: "Ligações redundantes criam <strong>loops</strong>: quadros inundados circulariam para sempre. A solução é o <strong>spanning tree</strong> (IEEE 802.1D, algoritmo de Radia Perlman): as bridges trocam mensagens (BPDUs), elegem como <strong>raiz</strong> a de <strong>menor identificador</strong> (baseado no MAC) e montam uma árvore de <strong>caminhos mais curtos até a raiz</strong>; portas fora da árvore ficam bloqueadas. Se algo falha, a árvore é recalculada." },
      { tipo: "tabela", titulo: "Dispositivos por camada", cabecalho: ["Camada", "Dispositivo", "O que examina"], linhas: [
        ["Física", "Repetidor, hub", "Nada: só regenera/repete sinais. Hub = todas as portas num domínio de colisão."],
        ["Enlace", "Bridge, switch", "Endereços MAC dos quadros. Cada porta é um domínio de colisão."],
        ["Rede", "Roteador", "Endereço do pacote (ex.: IP), após retirar o cabeçalho do quadro."],
        ["Transporte", "Gateway de transporte", "Ex.: converte entre conexões TCP e SCTP."],
        ["Aplicação", "Gateway de aplicação", "Entende o formato dos dados (ex.: e-mail para SMS)."]
      ]},
      { tipo: "texto", html: "<strong>VLANs</strong> (LANs virtuais) separam a topologia lógica da física: grupos (departamentos) ficam em LANs diferentes mesmo ligados aos mesmos switches. Motivos: <strong>segurança</strong>, <strong>carga</strong> e <strong>tráfego de broadcast</strong> (cada VLAN é um domínio de broadcast). O padrão <strong>IEEE 802.1Q</strong> insere uma tag de 4 bytes no quadro Ethernet:" },
      { tipo: "tabela", titulo: "Tag 802.1Q", cabecalho: ["Campo", "Bits", "Função"], linhas: [
        ["ID de protocolo de VLAN (TPID)", "16", "Sempre <code>0x8100</code>: marca o quadro como 802.1Q"],
        ["Pri", "3", "Prioridade (802.1p)"],
        ["CFI", "1", "Indicador de formato canônico (hoje usado como DEI)"],
        ["Identificador de VLAN (VID)", "12", "Qual VLAN: até 4.096 valores"]
      ]},
      { tipo: "prova", itens: [
        "A tag é inserida e removida pelos switches que conhecem VLANs (a primeira e a última bridge que tratam VLAN); estações antigas nem a veem.",
        "Com a tag, o quadro máximo passa de 1.518 para 1.522 bytes."
      ]}
    ]}
  ],
  questoes: [
    { id: "c4q01", tipo: "unica", enunciado: "Qual é a vazão máxima do ALOHA puro e em que carga ela ocorre?",
      opcoes: ["37% com G = 1", "18% com G = 0,5", "50% com G = 0,5", "18% com G = 1"], correta: [1],
      explicacao: "S = G·e⁻²ᴳ é máximo em G = 0,5, dando 1/(2e) ≈ 0,184. O slotted ALOHA chega a 1/e ≈ 0,368 com G = 1.", ref: "§ 4.2.1" },
    { id: "c4q02", tipo: "unica", enunciado: "Por que o slotted ALOHA tem o dobro da vazão máxima do ALOHA puro?",
      opcoes: ["Porque usa detecção de portadora.", "Porque o período de vulnerabilidade cai de 2 para 1 tempo de quadro.", "Porque usa RTS/CTS.", "Porque elimina totalmente as colisões."], correta: [1],
      explicacao: "Como só se transmite no início dos slots, um quadro só colide com outros do mesmo slot.", ref: "§ 4.2.1" },
    { id: "c4q03", tipo: "unica", enunciado: "Na Ethernet clássica de 10 Mbps, por que o quadro mínimo tem 64 bytes?",
      opcoes: ["Para caber o cabeçalho IP.", "Para que a estação ainda esteja transmitindo quando o sinal de uma colisão na outra ponta da rede voltar (2τ ≈ 51,2 μs = 512 bits).", "Por causa do tamanho do preâmbulo.", "Para permitir quadros jumbo."], correta: [1],
      explicacao: "Se o quadro fosse curto demais, a transmissão terminaria antes de a colisão ser detectada, e o transmissor acharia que deu certo.", ref: "§ 4.3.2" },
    { id: "c4q04", tipo: "unica", enunciado: "No recuo exponencial binário, depois da 3ª colisão seguida, a estação escolhe esperar um número aleatório de slots entre:",
      opcoes: ["0 e 3", "0 e 7", "0 e 15", "1 e 8"], correta: [1],
      explicacao: "Após i colisões o intervalo é de 0 a 2ⁱ − 1: com i = 3, de 0 a 7. O teto é 1.023 (após 10 colisões) e desiste após 16.", ref: "§ 4.3.2" },
    { id: "c4q05", tipo: "unica", enunciado: "A estação C não ouve A, mas ambas alcançam B. A está transmitindo para B e C, achando o canal livre, também transmite para B. Que problema é esse?",
      opcoes: ["Terminal exposto", "Terminal oculto", "Desvanecimento por múltiplos caminhos", "Captura de canal"], correta: [1],
      explicacao: "C está oculto de A. No terminal exposto, ao contrário, uma estação deixa de transmitir sem necessidade.", ref: "§ 4.2.5" },
    { id: "c4q06", tipo: "unica", enunciado: "No MACA (RTS/CTS), qual estação deve ficar em silêncio durante a transmissão de dados?",
      opcoes: ["Somente quem ouviu o RTS.", "Quem ouviu o CTS.", "Todas as estações da rede, sempre.", "Nenhuma: o RTS/CTS não silencia ninguém."], correta: [1],
      explicacao: "Ouvir o CTS significa estar perto do receptor, então transmitir causaria colisão lá. Quem só ouviu o RTS pode transmitir.", ref: "§ 4.2.5" },
    { id: "c4q07", tipo: "vf", enunciado: "Em uma Ethernet comutada com enlaces full-duplex, não há colisões e o CSMA/CD deixa de ser necessário.",
      correta: true,
      explicacao: "Cada porta do switch é um domínio separado e o full-duplex permite enviar e receber ao mesmo tempo.", ref: "§ 4.3.4" },
    { id: "c4q08", tipo: "unica", enunciado: "Qual padrão 802.11 introduziu o OFDMA e é chamado de WiFi 6?",
      opcoes: ["802.11g", "802.11n", "802.11ac", "802.11ax"], correta: [3],
      explicacao: "O 802.11ax (2019) trouxe OFDMA e MU-MIMO. O 802.11n trouxe MIMO e o 802.11ac MU-MIMO no downlink.", ref: "§ 4.4.2" },
    { id: "c4q09", tipo: "unica", enunciado: "No 802.11, qual espaçamento entre quadros é o menor e é usado, por exemplo, antes de um ACK?",
      opcoes: ["DIFS", "SIFS", "AIFS", "EIFS"], correta: [1],
      explicacao: "SIFS é o menor: dá prioridade ao ACK, ao CTS e à continuação de uma rajada. Depois vêm AIFS, DIFS e EIFS.", ref: "§ 4.4.3" },
    { id: "c4q10", tipo: "unica", enunciado: "Para que serve o NAV (Network Allocation Vector) no 802.11?",
      opcoes: ["Para criptografar os quadros.", "Detecção virtual de portadora: a estação sabe, pelo campo Duração dos quadros que ouve, por quanto tempo o canal ficará ocupado.", "Para escolher o canal de rádio.", "Para medir a potência do sinal."], correta: [1],
      explicacao: "Mesmo sem ouvir o sinal físico, a estação adia a transmissão durante o tempo anunciado.", ref: "§ 4.4.3" },
    { id: "c4q11", tipo: "unica", enunciado: "Uma piconet Bluetooth pode ter, no máximo, quantos escravos ativos?",
      opcoes: ["3", "7", "15", "255"], correta: [1],
      explicacao: "Um mestre e até 7 escravos ativos; até 255 podem ficar estacionados. Piconets interligadas formam uma scatternet.", ref: "§ 4.5.1" },
    { id: "c4q12", tipo: "unica", enunciado: "O que faz uma learning bridge quando recebe um quadro cujo endereço de destino ainda não está em sua tabela?",
      opcoes: ["Descarta o quadro.", "Envia de volta pela porta de entrada.", "Inunda o quadro por todas as portas, exceto a de entrada.", "Pergunta ao roteador."], correta: [2],
      explicacao: "Destino desconhecido = flooding. A bridge aprende os endereços olhando a origem dos quadros recebidos (aprendizado reverso).", ref: "§ 4.7.2" },
    { id: "c4q13", tipo: "unica", enunciado: "No algoritmo de spanning tree, qual bridge é escolhida como raiz?",
      opcoes: ["A que tem mais portas.", "A de menor identificador.", "A mais próxima do roteador.", "A primeira a ser ligada."], correta: [1],
      explicacao: "A bridge de menor identificador (baseado no MAC) vira raiz; as outras calculam o caminho mais curto até ela e bloqueiam as demais portas.", ref: "§ 4.7.3" },
    { id: "c4q14", tipo: "multipla", enunciado: "Sobre a tag IEEE 802.1Q, quais afirmações estão corretas?",
      opcoes: ["O campo TPID vale 0x8100.", "O identificador de VLAN tem 12 bits.", "Tem um campo de prioridade de 3 bits.", "A tag é sempre inserida pelo computador do usuário."], correta: [0, 1, 2],
      explicacao: "A tag normalmente é inserida e removida pelos switches que conhecem VLANs, não pelas estações finais.", ref: "§ 4.7.5" },
    { id: "c4q15", tipo: "multipla", enunciado: "Quais dispositivos operam na camada de enlace e examinam endereços MAC?",
      opcoes: ["Hub", "Switch", "Bridge", "Repetidor"], correta: [1, 2],
      explicacao: "Repetidores e hubs são da camada física: só repetem sinais, sem olhar endereços.", ref: "§ 4.7.4" },
    { id: "c4q16", tipo: "unica", enunciado: "No protocolo de contagem regressiva binária, qual estação vence a disputa?",
      opcoes: ["A de menor endereço.", "A de maior endereço.", "A que esperou mais tempo.", "Uma escolhida ao acaso."], correta: [1],
      explicacao: "Os bits dos endereços são combinados com OR, do mais significativo para o menos; quem tem 0 onde aparece 1 desiste. Sobra o maior endereço.", ref: "§ 4.2.3" }
  ]
});
