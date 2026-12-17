//@pt:capitulos
    /* ============================== CAPÍTULO 17 ============================== */
    {
      id: "cap17",
      numero: 17,
      titulo: "Fundamentos de tecnologia WLAN",
      fonte: "HCIA-Datacom V2.0, curso “WLAN Technology Basics”",
      introducao: "O que é WLAN e como surgiu, conceitos de comunicação sem fio (onda de rádio, frequência, fase, codificação, modulação, canais e interferência), as tecnologias que aumentam a velocidade (QAM, OFDM, channel bonding, MIMO), o CSMA/CA e os padrões 802.11 até o Wi-Fi 7. Este capítulo não traz comandos CLI.",
      topicos: [
        {
          id: "visao",
          titulo: "O que é WLAN e sua evolução",
          blocos: [
            { tipo: "texto", html: "Redes cabeadas prendem o usuário a pontos fixos. A <strong>WLAN</strong> é uma rede local que liga dispositivos por tecnologia sem fio (Wi-Fi, Bluetooth), usando <strong>ondas de rádio</strong> como meio: dá mobilidade, flexibilidade de implantação (prédios históricos, armazéns, fábricas) e suporte a muitos dispositivos IoT. A cobertura vai de um cômodo a um prédio (dezenas a centenas de metros)." },
            { tipo: "lista", itens: [
              "Opera em faixas <strong>não licenciadas</strong>: as mais comuns são <strong>2,4 GHz e 5 GHz</strong>; o Wi-Fi 7 introduz <strong>6 GHz</strong>.",
              "O padrão <strong>IEEE 802.11</strong> garante interoperabilidade entre fabricantes.",
              "<strong>Wi-Fi</strong> é a tecnologia WLAN mais usada e marca da <strong>Wi-Fi Alliance</strong>. Todo Wi-Fi é WLAN, mas nem toda WLAN é Wi-Fi. No curso, WLAN = Wi-Fi (802.11)."
            ]},
            { tipo: "tabela", titulo: "Marcos da evolução", cabecalho: ["Ano", "Marco"], linhas: [
              ["1971", "ALOHAnet (Univ. do Havaí, Norman Abramson): primeira rede de rádio por pacotes"],
              ["1997", "Primeiro padrão IEEE 802.11 (MAC e PHY), 1 e 2 Mbit/s"],
              ["1999", "Criada a WECA (renomeada Wi-Fi Alliance em 2002); lançados 802.11b e 802.11a (5 GHz, 54 Mbit/s)"],
              ["2003", "802.11g (2,4 GHz, 54 Mbit/s)"],
              ["2009", "802.11n (Wi-Fi 4): 2,4 e 5 GHz, até 600 Mbit/s"],
              ["2013", "802.11ac: ultrapassa o gigabit"],
              ["2019", "Wi-Fi 6 (802.11ax)"],
              ["2024", "Wi-Fi 7 (802.11be): throughput máximo e baixa latência"]
            ]},
            { tipo: "alerta", html: "O material se contradiz no ano do Wi-Fi 6: as notas dizem que ele foi lançado em <strong>2018</strong>, mas a linha do tempo e a tabela de padrões mostram <strong>2019</strong>. A tabela acima segue a linha do tempo." },
            { tipo: "prova", itens: [
              "Wi-Fi é marca da Wi-Fi Alliance; WLAN é o conceito mais amplo.",
              "Faixas: 2,4 GHz, 5 GHz e, no Wi-Fi 7, 6 GHz."
            ]}
          ]
        },
        {
          id: "conceitos",
          titulo: "Conceitos de comunicação sem fio",
          blocos: [
            { tipo: "definicoes", itens: [
              ["Fonte e destino (sink)", "Quem origina e quem recebe a informação (celular, computador, sensor)."],
              ["Transmissor / receptor", "O transmissor faz codificação de fonte, codificação de canal e modulação; o receptor demodula e decodifica."],
              ["Canal / interface aérea", "Na comunicação sem fio o canal é o espaço livre; a ligação invisível entre transmissor e receptor é a <strong>interface aérea</strong>."],
              ["Onda de rádio", "Onda eletromagnética de frequência baixa e comprimento de onda longo; fica na ponta de menor frequência do espectro."],
              ["Frequência e comprimento de onda", "Frequência: ciclos por segundo (Hz). Comprimento de onda = velocidade da luz / frequência: <strong>mais frequência, menor comprimento de onda</strong>."],
              ["Amplitude", "Distância da posição de equilíbrio até o pico; mede a força do sinal. É independente da frequência."],
              ["Fase", "Posição relativa de duas ondas de mesma frequência (graus). Em fase os sinais se <strong>somam</strong>; defasados 180° se <strong>anulam</strong>."]
            ]},
            { tipo: "tabela", titulo: "Codificação", cabecalho: ["Tipo", "Objetivo", "Como"], linhas: [
              ["Codificação de fonte", "Eficiência: menos bits para a mesma informação", "Compressão e digitalização (ex.: H.264 para vídeo)"],
              ["Codificação de canal", "Confiabilidade contra ruído e interferência", "Adiciona bits de verificação (redundância); na WLAN é comum o <strong>LDPC</strong>"]
            ]},
            { tipo: "definicoes", itens: [
              ["Portadora (carrier)", "Onda de rádio não modulada de alta frequência que “carrega” os dados, como um caminhão. Parâmetros: amplitude, frequência e fase."],
              ["Modulação", "Muda a amplitude (<strong>AM</strong>), a frequência (<strong>FM</strong>) ou a fase (<strong>PM</strong>) da portadora conforme o sinal. A demodulação é o inverso."],
              ["Eficiência de codificação", "Bits antes da codificação ÷ bits depois. A codificação de canal pode reduzir a taxa útil, mas aumenta o sucesso da transmissão."]
            ]},
            { tipo: "prova", itens: [
              "Frequência maior → comprimento de onda menor.",
              "Codificação de fonte = eficiência; de canal = confiabilidade.",
              "AM, FM e PM mudam amplitude, frequência e fase."
            ]}
          ]
        },
        {
          id: "canais",
          titulo: "Faixas, canais e interferência",
          blocos: [
            { tipo: "tabela", titulo: "Faixas da WLAN", cabecalho: ["Faixa", "Intervalo", "Canais"], linhas: [
              ["2,4 GHz", "2,4–2,48 GHz", "14 canais de 20 MHz <strong>sobrepostos</strong>; sem sobreposição: <strong>1, 6 e 11</strong> (ou 1, 5, 9 e 13 ignorando o 802.11b)"],
              ["5 GHz", "5,17–5,33 GHz e 5,49–5,835 GHz", "Muitos canais sem sobreposição"],
              ["6 GHz", "5,945–7,125 GHz", "Faixa mais nova, sem sobreposição; abertura varia por país"]
            ]},
            { tipo: "lista", itens: [
              "Canais sobrepostos no mesmo espaço causam interferência. O 802.11b usa canais de 22 MHz.",
              "Cada país regula quais frequências podem ser usadas.",
              "<strong>Interferência de Wi-Fi</strong>: interferência co-canal, com muitos transmissores no mesmo espaço sem otimizar canais.",
              "<strong>Interferência não Wi-Fi</strong>: micro-ondas, Bluetooth e fones na faixa de 2,4 GHz.",
              "<strong>Utilização do canal</strong> = tempo de canal ocupado ÷ período de envio. Interferência aumenta colisões e backoff."
            ]},
            { tipo: "prova", itens: [
              "Canais sem sobreposição em 2,4 GHz: 1, 6 e 11.",
              "5 GHz e 6 GHz: canais em geral sem sobreposição."
            ]}
          ]
        },
        {
          id: "tecnologias",
          titulo: "Tecnologias para alta velocidade: QAM, OFDM, bonding e MIMO",
          blocos: [
            { tipo: "tabela", titulo: "Quatro frentes de melhoria", cabecalho: ["Frente", "Tecnologia"], linhas: [
              ["Esquema de modulação", "QAM de ordem maior"],
              ["Número de portadoras", "OFDM"],
              ["Largura do canal", "Channel bonding"],
              ["Número de fluxos espaciais", "MIMO"]
            ]},
            { tipo: "definicoes", itens: [
              ["QAM", "Modula amplitude e fase ao mesmo tempo (portadoras I e Q). Com 2ⁿ símbolos, cada símbolo leva n bits: 64-QAM = 6 bits; o máximo atual, <strong>4096-QAM = 12 bits</strong>. O diagrama de constelação mostra os símbolos."],
              ["OFDM", "Divide um fluxo rápido em vários fluxos lentos em <strong>subportadoras ortogonais</strong>: no pico de uma, as outras valem zero, então não se interferem."],
              ["Channel bonding", "Junta canais vizinhos sem sobreposição: padrão do AP é 20 MHz; 40 MHz (+ ou −), 80, 80+80, 160 e, em 6 GHz, 320 MHz. Pacotes de gerenciamento vão só no <strong>canal primário</strong>."],
              ["40 MHz+ / 40 MHz−", "Se o canal primário tem frequência central maior que o secundário, é 40 MHz−; senão, 40 MHz+. Ex.: 36+40 com primário 40 = 40 MHz−."],
              ["SISO / SIMO / MISO", "SISO: um caminho. SIMO: uma antena transmite, várias recebem (diversidade de recepção). MISO: várias transmitem, uma recebe (diversidade de transmissão). Os dois dobram a confiabilidade."],
              ["MIMO", "Várias antenas transmitem e recebem fluxos diferentes ao mesmo tempo (<strong>multiplexação espacial</strong>), aumentando a taxa sem mais banda. Introduzido no <strong>802.11n</strong>."],
              ["Fluxo espacial", "Em M×N MIMO, os fluxos ≤ o menor número de antenas: 4×4 → até 4; 3×2 → até 2. 802.11ac/ax: no máximo <strong>8 fluxos</strong> por rádio."]
            ]},
            { tipo: "alerta", html: "Em 2,4 GHz não é recomendado usar 40 MHz: só cabe <strong>um</strong> canal de 40 MHz sem sobreposição (ex.: 1+5 já ocupa até o canal 8)." },
            { tipo: "prova", itens: [
              "Bits por símbolo: 64-QAM 6, 256-QAM 8, 1024-QAM 10, 4096-QAM 12.",
              "Número de fluxos espaciais limitado pelo lado com menos antenas.",
              "Pacotes de gerenciamento só no canal primário."
            ]}
          ]
        },
        {
          id: "csma-ca",
          titulo: "CSMA/CA",
          blocos: [
            { tipo: "texto", html: "O CSMA/CD da Ethernet não serve no ar: um rádio não transmite e escuta na mesma frequência ao mesmo tempo (não detecta colisão), e a escuta é pouco confiável por causa dos nós <strong>ocultos</strong> e <strong>expostos</strong>. O 802.11 usa o <strong>CSMA/CA</strong> na camada MAC: em vez de detectar, <strong>evita</strong> colisões." },
            { tipo: "definicoes", itens: [
              ["Nó oculto", "A e C alcançam B, mas não se ouvem; os dois acham o canal livre, transmitem e colidem em B."],
              ["Nó exposto", "C ouve B transmitindo para A e adia o envio para D, embora não fosse interferir."],
              ["Carrier sense", "Escuta o canal antes de enviar; ocupado, espera."],
              ["IFS", "Intervalo obrigatório antes de enviar; quadros de maior prioridade esperam menos."],
              ["Backoff", "Espera aleatória antes de enviar, para reduzir transmissões simultâneas."],
              ["ACK", "O receptor confirma cada quadro; sem ACK, o transmissor considera falha e retransmite."]
            ]},
            { tipo: "prova", itens: [
              "CSMA/CA (sem fio, evita) x CSMA/CD (cabeado, detecta e para).",
              "Componentes: carrier sense, IFS, backoff e ACK."
            ]}
          ]
        },
        {
          id: "padroes",
          titulo: "Padrões 802.11 e gerações Wi-Fi",
          blocos: [
            { tipo: "tabela", titulo: "Padrões e gerações (conforme o material)", cabecalho: ["Geração", "Padrão", "Ano", "Faixa", "Modulação máx.", "Taxa teórica"], linhas: [
              ["—", "802.11b", "1999", "2,4 GHz", "—", "11 Mbit/s"],
              ["—", "802.11a", "1999", "5 GHz", "—", "54 Mbit/s"],
              ["—", "802.11g", "2003", "2,4 GHz", "64-QAM", "54 Mbit/s"],
              ["Wi-Fi 4", "802.11n", "2009", "2,4 ou 5 GHz", "64-QAM", "450 Mbit/s (2,4) / 600 Mbit/s (5)"],
              ["Wi-Fi 5", "802.11ac Wave 1 / Wave 2", "2013 / 2015", "5 GHz", "256-QAM", "3,47 Gbit/s / 6,9 Gbit/s"],
              ["Wi-Fi 6", "802.11ax", "2019", "2,4 ou 5 GHz", "1024-QAM", "1,15 Gbit/s (2,4) / 9,6 Gbit/s (5)"],
              ["Wi-Fi 7", "802.11be", "2024", "2,4, 5 ou 6 GHz", "4096-QAM", "1,37 / 11,52 / 23,05 Gbit/s"]
            ]},
            { tipo: "alerta", html: "A tabela de padrões do PDF ficou desalinhada na extração; as linhas acima juntam os valores que o texto do material confirma (anos, faixas, modulações e taxas). Colunas como número de fluxos e larguras por padrão ficaram fora por não estarem legíveis. Fora do material: no mercado existe o Wi-Fi 6E (802.11ax em 6 GHz); para a prova, siga o material, que liga 6 GHz ao 802.11be." },
            { tipo: "texto", html: "<strong>Taxa teórica</strong> = fluxos espaciais × bits por subportadora × taxa de codificação × subportadoras válidas ÷ (símbolo + GI). Ex.: Wi-Fi 6 em 5 GHz/160 MHz: (8 × 10 × 5/6 × 1960) / (12,8 + 0,8) µs ≈ <strong>9607 Mbit/s</strong>; Wi-Fi 7 em 6 GHz/320 MHz: (8 × 12 × 5/6 × 1960 × 2) / 13,6 ≈ <strong>23058 Mbit/s</strong>. A taxa alcançável (do produto) e a real (distância, obstáculos, usuários) são menores." },
            { tipo: "definicoes", itens: [
              ["OFDMA (Wi-Fi 6)", "Divide o canal em <strong>RUs</strong> (resource units, de 26 a 2×996 tons) e vários usuários transmitem ao mesmo tempo, cada um na sua RU. Bom para pacotes pequenos e baixa latência."],
              ["MU-MIMO", "Fluxos espaciais paralelos para <strong>vários usuários</strong> ao mesmo tempo, usando toda a banda. 802.11ac: só DL 4×4; 802.11ax: DL 8×8 e introduz o <strong>UL MU-MIMO</strong>. Bom para alta banda e pacotes grandes."],
              ["MRU (Wi-Fi 7)", "Um usuário pode usar <strong>várias RUs</strong>, contíguas ou não, de tamanhos diferentes."],
              ["MLO (Wi-Fi 7)", "Multi-link: transmissor e receptor usam várias faixas ao mesmo tempo. Modo 1: balanceamento (mais desempenho). Modo 2: envio redundante (mais confiabilidade)."]
            ]},
            { tipo: "tabela", titulo: "Wi-Fi 7 x Wi-Fi 6", cabecalho: ["", "Wi-Fi 6", "Wi-Fi 7"], linhas: [
              ["Modulação", "1024-QAM", "4096-QAM (12 bits/símbolo)"],
              ["RU por usuário", "1 RU", "MRU (várias)"],
              ["Links", "Um (2,4 ou 5 GHz)", "Multi-link (2,4 + 5 + 6 GHz)"],
              ["Largura máxima", "160 MHz", "320 MHz"]
            ]},
            { tipo: "prova", itens: [
              "Qual padrão suporta 6 GHz segundo o material: 802.11be.",
              "Não confundir OFDMA (subdivide o canal) com MU-MIMO (fluxos espaciais para vários usuários).",
              "Wi-Fi 4 = 802.11n, Wi-Fi 5 = 802.11ac, Wi-Fi 6 = 802.11ax, Wi-Fi 7 = 802.11be."
            ]}
          ]
        }
      ]
    },
//@en:capitulos
    /* ============================== CHAPTER 17 ============================== */
    {
      id: "cap17",
      numero: 17,
      titulo: "WLAN technology basics",
      fonte: "HCIA-Datacom V2.0, course “WLAN Technology Basics”",
      introducao: "What WLAN is and how it emerged, wireless communication concepts (radio wave, frequency, phase, coding, modulation, channels and interference), the technologies that raise speed (QAM, OFDM, channel bonding, MIMO), CSMA/CA and the 802.11 standards up to Wi-Fi 7. This chapter has no CLI commands.",
      topicos: [
        {
          id: "visao",
          titulo: "What WLAN is and its evolution",
          blocos: [
            { tipo: "texto", html: "Wired networks tie users to fixed points. A <strong>WLAN</strong> is a local network that connects devices with wireless technology (Wi-Fi, Bluetooth), using <strong>radio waves</strong> as the medium: it brings mobility, deployment flexibility (historic buildings, warehouses, factories) and support for many IoT devices. Coverage ranges from a room to a building (tens to hundreds of meters)." },
            { tipo: "lista", itens: [
              "It operates on <strong>unlicensed</strong> bands: the most common are <strong>2.4 GHz and 5 GHz</strong>; Wi-Fi 7 introduces <strong>6 GHz</strong>.",
              "The <strong>IEEE 802.11</strong> standard ensures interoperability between vendors.",
              "<strong>Wi-Fi</strong> is the most used WLAN technology and a trademark of the <strong>Wi-Fi Alliance</strong>. All Wi-Fi is WLAN, but not all WLAN is Wi-Fi. In the course, WLAN = Wi-Fi (802.11)."
            ]},
            { tipo: "tabela", titulo: "Milestones", cabecalho: ["Year", "Milestone"], linhas: [
              ["1971", "ALOHAnet (Univ. of Hawaii, Norman Abramson): first packet radio network"],
              ["1997", "First IEEE 802.11 standard (MAC and PHY), 1 and 2 Mbit/s"],
              ["1999", "WECA founded (renamed Wi-Fi Alliance in 2002); 802.11b and 802.11a (5 GHz, 54 Mbit/s) released"],
              ["2003", "802.11g (2.4 GHz, 54 Mbit/s)"],
              ["2009", "802.11n (Wi-Fi 4): 2.4 and 5 GHz, up to 600 Mbit/s"],
              ["2013", "802.11ac: breaks the gigabit barrier"],
              ["2019", "Wi-Fi 6 (802.11ax)"],
              ["2024", "Wi-Fi 7 (802.11be): top throughput and low latency"]
            ]},
            { tipo: "alerta", html: "The material contradicts itself on the Wi-Fi 6 year: the notes say it was released in <strong>2018</strong>, but the timeline and the standards table show <strong>2019</strong>. The table above follows the timeline." },
            { tipo: "prova", itens: [
              "Wi-Fi is a Wi-Fi Alliance trademark; WLAN is the broader concept.",
              "Bands: 2.4 GHz, 5 GHz and, with Wi-Fi 7, 6 GHz."
            ]}
          ]
        },
        {
          id: "conceitos",
          titulo: "Wireless communication concepts",
          blocos: [
            { tipo: "definicoes", itens: [
              ["Source and sink", "Who originates and who receives the information (phone, computer, sensor)."],
              ["Transmitter / receiver", "The transmitter does source coding, channel coding and modulation; the receiver demodulates and decodes."],
              ["Channel / air interface", "In wireless communication the channel is free space; the invisible link between transmitter and receiver is the <strong>air interface</strong>."],
              ["Radio wave", "An electromagnetic wave with low frequency and long wavelength; it sits at the lowest-frequency end of the spectrum."],
              ["Frequency and wavelength", "Frequency: cycles per second (Hz). Wavelength = speed of light / frequency: <strong>higher frequency, shorter wavelength</strong>."],
              ["Amplitude", "Distance from the equilibrium position to the peak; it measures signal strength. It is independent of frequency."],
              ["Phase", "Relative position of two waves of the same frequency (degrees). In phase, signals <strong>add up</strong>; 180° out of phase, they <strong>cancel</strong>."]
            ]},
            { tipo: "tabela", titulo: "Coding", cabecalho: ["Type", "Goal", "How"], linhas: [
              ["Source coding", "Efficiency: fewer bits for the same information", "Compression and digitalization (e.g. H.264 for video)"],
              ["Channel coding", "Reliability against noise and interference", "Adds check bits (redundancy); <strong>LDPC</strong> is common in WLANs"]
            ]},
            { tipo: "definicoes", itens: [
              ["Carrier", "An unmodulated high-frequency radio wave that “carries” the data, like a truck. Parameters: amplitude, frequency and phase."],
              ["Modulation", "Changes the carrier's amplitude (<strong>AM</strong>), frequency (<strong>FM</strong>) or phase (<strong>PM</strong>) according to the signal. Demodulation is the reverse."],
              ["Coding efficiency", "Bits before coding ÷ bits after. Channel coding can reduce the useful rate, but increases transmission success."]
            ]},
            { tipo: "prova", itens: [
              "Higher frequency → shorter wavelength.",
              "Source coding = efficiency; channel coding = reliability.",
              "AM, FM and PM change amplitude, frequency and phase."
            ]}
          ]
        },
        {
          id: "canais",
          titulo: "Bands, channels and interference",
          blocos: [
            { tipo: "tabela", titulo: "WLAN bands", cabecalho: ["Band", "Range", "Channels"], linhas: [
              ["2.4 GHz", "2.4–2.48 GHz", "14 <strong>overlapping</strong> 20 MHz channels; non-overlapping: <strong>1, 6 and 11</strong> (or 1, 5, 9 and 13 ignoring 802.11b)"],
              ["5 GHz", "5.17–5.33 GHz and 5.49–5.835 GHz", "Many non-overlapping channels"],
              ["6 GHz", "5.945–7.125 GHz", "Newest band, non-overlapping; availability varies by country"]
            ]},
            { tipo: "lista", itens: [
              "Overlapping channels in the same space cause interference. 802.11b uses 22 MHz channels.",
              "Each country regulates which frequencies can be used.",
              "<strong>Wi-Fi interference</strong>: co-channel interference, with many transmitters in the same space and no channel optimization.",
              "<strong>Non-Wi-Fi interference</strong>: microwave ovens, Bluetooth and headsets on the 2.4 GHz band.",
              "<strong>Channel utilization</strong> = time the channel is busy ÷ sending period. Interference increases collisions and backoff."
            ]},
            { tipo: "prova", itens: [
              "Non-overlapping 2.4 GHz channels: 1, 6 and 11.",
              "5 GHz and 6 GHz: channels generally non-overlapping."
            ]}
          ]
        },
        {
          id: "tecnologias",
          titulo: "High-speed technologies: QAM, OFDM, bonding and MIMO",
          blocos: [
            { tipo: "tabela", titulo: "Four areas of improvement", cabecalho: ["Area", "Technology"], linhas: [
              ["Modulation scheme", "Higher-order QAM"],
              ["Number of carriers", "OFDM"],
              ["Channel width", "Channel bonding"],
              ["Number of spatial streams", "MIMO"]
            ]},
            { tipo: "definicoes", itens: [
              ["QAM", "Modulates amplitude and phase at the same time (I and Q carriers). With 2ⁿ symbols, each symbol carries n bits: 64-QAM = 6 bits; the current maximum, <strong>4096-QAM = 12 bits</strong>. The constellation diagram shows the symbols."],
              ["OFDM", "Splits a fast stream into several slow streams on <strong>orthogonal subcarriers</strong>: at one subcarrier's peak the others are zero, so they do not interfere."],
              ["Channel bonding", "Joins adjacent non-overlapping channels: the AP default is 20 MHz; 40 MHz (+ or −), 80, 80+80, 160 and, at 6 GHz, 320 MHz. Management packets travel only on the <strong>primary channel</strong>."],
              ["40 MHz+ / 40 MHz−", "If the primary channel's center frequency is higher than the secondary's, it is 40 MHz−; otherwise, 40 MHz+. E.g. 36+40 with primary 40 = 40 MHz−."],
              ["SISO / SIMO / MISO", "SISO: one path. SIMO: one antenna transmits, several receive (receive diversity). MISO: several transmit, one receives (transmit diversity). Both double reliability."],
              ["MIMO", "Several antennas send and receive different streams at the same time (<strong>spatial multiplexing</strong>), raising the rate without more bandwidth. Introduced in <strong>802.11n</strong>."],
              ["Spatial stream", "In M×N MIMO, streams ≤ the smaller number of antennas: 4×4 → up to 4; 3×2 → up to 2. 802.11ac/ax: at most <strong>8 streams</strong> per radio."]
            ]},
            { tipo: "alerta", html: "On 2.4 GHz, using 40 MHz is not recommended: only <strong>one</strong> non-overlapping 40 MHz channel fits (e.g. 1+5 already takes up to channel 8)." },
            { tipo: "prova", itens: [
              "Bits per symbol: 64-QAM 6, 256-QAM 8, 1024-QAM 10, 4096-QAM 12.",
              "The number of spatial streams is limited by the side with fewer antennas.",
              "Management packets only on the primary channel."
            ]}
          ]
        },
        {
          id: "csma-ca",
          titulo: "CSMA/CA",
          blocos: [
            { tipo: "texto", html: "Ethernet's CSMA/CD does not work over the air: a radio cannot transmit and listen on the same frequency at the same time (no collision detection), and sensing is unreliable because of <strong>hidden</strong> and <strong>exposed</strong> nodes. 802.11 uses <strong>CSMA/CA</strong> at the MAC layer: instead of detecting collisions, it <strong>avoids</strong> them." },
            { tipo: "definicoes", itens: [
              ["Hidden node", "A and C reach B but cannot hear each other; both find the channel idle, transmit and collide at B."],
              ["Exposed node", "C hears B transmitting to A and defers sending to D, even though it would not interfere."],
              ["Carrier sense", "Listen to the channel before sending; if busy, wait."],
              ["IFS", "Mandatory interval before sending; higher-priority frames wait less."],
              ["Backoff", "Random wait before sending, to reduce simultaneous transmissions."],
              ["ACK", "The receiver acknowledges each frame; with no ACK, the transmitter assumes failure and retransmits."]
            ]},
            { tipo: "prova", itens: [
              "CSMA/CA (wireless, avoids) vs. CSMA/CD (wired, detects and stops).",
              "Components: carrier sense, IFS, backoff and ACK."
            ]}
          ]
        },
        {
          id: "padroes",
          titulo: "802.11 standards and Wi-Fi generations",
          blocos: [
            { tipo: "tabela", titulo: "Standards and generations (per the material)", cabecalho: ["Generation", "Standard", "Year", "Band", "Max. modulation", "Theoretical rate"], linhas: [
              ["—", "802.11b", "1999", "2.4 GHz", "—", "11 Mbit/s"],
              ["—", "802.11a", "1999", "5 GHz", "—", "54 Mbit/s"],
              ["—", "802.11g", "2003", "2.4 GHz", "64-QAM", "54 Mbit/s"],
              ["Wi-Fi 4", "802.11n", "2009", "2.4 or 5 GHz", "64-QAM", "450 Mbit/s (2.4) / 600 Mbit/s (5)"],
              ["Wi-Fi 5", "802.11ac Wave 1 / Wave 2", "2013 / 2015", "5 GHz", "256-QAM", "3.47 Gbit/s / 6.9 Gbit/s"],
              ["Wi-Fi 6", "802.11ax", "2019", "2.4 or 5 GHz", "1024-QAM", "1.15 Gbit/s (2.4) / 9.6 Gbit/s (5)"],
              ["Wi-Fi 7", "802.11be", "2024", "2.4, 5 or 6 GHz", "4096-QAM", "1.37 / 11.52 / 23.05 Gbit/s"]
            ]},
            { tipo: "alerta", html: "The PDF's standards table came out misaligned when extracted; the rows above combine the values confirmed by the material's text (years, bands, modulations and rates). Columns such as streams and widths per standard were left out because they were not readable. Outside the material: the market has Wi-Fi 6E (802.11ax at 6 GHz); for the exam, follow the material, which ties 6 GHz to 802.11be." },
            { tipo: "texto", html: "<strong>Theoretical rate</strong> = spatial streams × bits per subcarrier × coding rate × valid subcarriers ÷ (symbol + GI). E.g. Wi-Fi 6 at 5 GHz/160 MHz: (8 × 10 × 5/6 × 1960) / (12.8 + 0.8) µs ≈ <strong>9607 Mbit/s</strong>; Wi-Fi 7 at 6 GHz/320 MHz: (8 × 12 × 5/6 × 1960 × 2) / 13.6 ≈ <strong>23058 Mbit/s</strong>. The achievable rate (of the product) and the actual rate (distance, obstacles, users) are lower." },
            { tipo: "definicoes", itens: [
              ["OFDMA (Wi-Fi 6)", "Divides the channel into <strong>RUs</strong> (resource units, from 26 to 2×996 tones) and several users transmit at the same time, each on its RU. Good for small packets and low latency."],
              ["MU-MIMO", "Parallel spatial streams to <strong>several users</strong> at once, using the whole bandwidth. 802.11ac: DL 4×4 only; 802.11ax: DL 8×8 and introduces <strong>UL MU-MIMO</strong>. Good for high bandwidth and large packets."],
              ["MRU (Wi-Fi 7)", "One user can use <strong>several RUs</strong>, contiguous or not, of different sizes."],
              ["MLO (Wi-Fi 7)", "Multi-link: transmitter and receiver use several bands at the same time. Mode 1: load balancing (more performance). Mode 2: redundant sending (more reliability)."]
            ]},
            { tipo: "tabela", titulo: "Wi-Fi 7 vs. Wi-Fi 6", cabecalho: ["", "Wi-Fi 6", "Wi-Fi 7"], linhas: [
              ["Modulation", "1024-QAM", "4096-QAM (12 bits/symbol)"],
              ["RU per user", "1 RU", "MRU (several)"],
              ["Links", "One (2.4 or 5 GHz)", "Multi-link (2.4 + 5 + 6 GHz)"],
              ["Max. width", "160 MHz", "320 MHz"]
            ]},
            { tipo: "prova", itens: [
              "Which standard supports 6 GHz according to the material: 802.11be.",
              "Do not confuse OFDMA (subdivides the channel) with MU-MIMO (spatial streams for several users).",
              "Wi-Fi 4 = 802.11n, Wi-Fi 5 = 802.11ac, Wi-Fi 6 = 802.11ax, Wi-Fi 7 = 802.11be."
            ]}
          ]
        }
      ]
    },
//@pt:flashcards
    // Capítulo 17
    { id: "c17-f01", cap: "cap17", topico: "visao", frente: "Qual a relação entre Wi-Fi e WLAN?", verso: "Wi-Fi é a tecnologia WLAN mais usada (802.11) e marca da Wi-Fi Alliance. Todo Wi-Fi é WLAN, mas nem toda WLAN é Wi-Fi." },
    { id: "c17-f02", cap: "cap17", topico: "visao", frente: "Faixas de frequência usadas pela WLAN?", verso: "2,4 GHz e 5 GHz (as mais comuns) e 6 GHz, introduzida no Wi-Fi 7. São faixas não licenciadas." },
    { id: "c17-f03", cap: "cap17", topico: "visao", frente: "O que foi a ALOHAnet?", verso: "A primeira rede de rádio por pacotes, de 1971, da Universidade do Havaí; base de protocolos do Wi-Fi." },
    { id: "c17-f04", cap: "cap17", topico: "conceitos", frente: "Relação entre frequência e comprimento de onda?", verso: "Comprimento de onda = velocidade da luz / frequência. Mais frequência, menor comprimento de onda." },
    { id: "c17-f05", cap: "cap17", topico: "conceitos", frente: "O que acontece com dois sinais de mesma frequência em fase e defasados 180°?", verso: "Em fase se somam (sinal mais forte); defasados 180° se anulam (sinal mais fraco)." },
    { id: "c17-f06", cap: "cap17", topico: "conceitos", frente: "Codificação de fonte x de canal?", verso: "Fonte: eficiência, menos bits (compressão, ex.: H.264). Canal: confiabilidade, adiciona redundância (ex.: LDPC)." },
    { id: "c17-f07", cap: "cap17", topico: "conceitos", frente: "Três tipos básicos de modulação?", verso: "AM (amplitude), FM (frequência) e PM (fase) da portadora." },
    { id: "c17-f08", cap: "cap17", topico: "canais", frente: "Canais sem sobreposição em 2,4 GHz?", verso: "1, 6 e 11 (ou 1, 5, 9 e 13 se ignorar a compatibilidade com o 802.11b)." },
    { id: "c17-f09", cap: "cap17", topico: "canais", frente: "Fórmula da utilização do canal?", verso: "Tempo em que o canal está ocupado ÷ período de envio." },
    { id: "c17-f10", cap: "cap17", topico: "tecnologias", frente: "Quatro frentes para aumentar a velocidade da WLAN e suas tecnologias?", verso: "Modulação (QAM), número de portadoras (OFDM), largura do canal (channel bonding) e fluxos espaciais (MIMO)." },
    { id: "c17-f11", cap: "cap17", topico: "tecnologias", frente: "Quantos bits por símbolo em 64-QAM e 4096-QAM?", verso: "6 e 12 (2ⁿ símbolos = n bits por símbolo)." },
    { id: "c17-f12", cap: "cap17", topico: "tecnologias", frente: "Por que as subportadoras do OFDM não se interferem?", verso: "São ortogonais: no pico de uma subportadora, as demais têm amplitude zero." },
    { id: "c17-f13", cap: "cap17", topico: "tecnologias", frente: "Em channel bonding, o que vai só no canal primário?", verso: "Os pacotes de gerenciamento." },
    { id: "c17-f14", cap: "cap17", topico: "tecnologias", frente: "Quantos fluxos espaciais em 4×4 e 3×2 MIMO?", verso: "4×4: até 4. 3×2: até 2 (limitado pelo lado com menos antenas)." },
    { id: "c17-f15", cap: "cap17", topico: "csma-ca", frente: "Por que o CSMA/CD não funciona na WLAN?", verso: "O rádio não transmite e escuta na mesma frequência ao mesmo tempo, e há nós ocultos e expostos." },
    { id: "c17-f16", cap: "cap17", topico: "csma-ca", frente: "O que é o problema do nó oculto?", verso: "A e C alcançam B mas não se ouvem; transmitem juntos e colidem em B." },
    { id: "c17-f17", cap: "cap17", topico: "padroes", frente: "Wi-Fi 4, 5, 6 e 7 correspondem a quais padrões?", verso: "802.11n, 802.11ac, 802.11ax e 802.11be." },
    { id: "c17-f18", cap: "cap17", topico: "padroes", frente: "OFDMA x MU-MIMO?", verso: "OFDMA divide o canal em RUs para vários usuários (pacotes pequenos, baixa latência). MU-MIMO usa fluxos espaciais para vários usuários na banda inteira (alta banda)." },
    { id: "c17-f19", cap: "cap17", topico: "padroes", frente: "Novidades do Wi-Fi 7?", verso: "4096-QAM, MRU (várias RUs por usuário), MLO (multi-link) e faixa de 6 GHz com canais de 320 MHz." },
    { id: "c17-f20", cap: "cap17", topico: "padroes", frente: "Fórmula da taxa teórica do Wi-Fi?", verso: "Fluxos espaciais × bits por subportadora × taxa de codificação × subportadoras válidas ÷ (símbolo + GI)." },
//@en:flashcards
    // Chapter 17
    { id: "c17-f01", cap: "cap17", topico: "visao", frente: "What is the relationship between Wi-Fi and WLAN?", verso: "Wi-Fi is the most used WLAN technology (802.11) and a Wi-Fi Alliance trademark. All Wi-Fi is WLAN, but not all WLAN is Wi-Fi." },
    { id: "c17-f02", cap: "cap17", topico: "visao", frente: "Frequency bands used by WLAN?", verso: "2.4 GHz and 5 GHz (the most common) and 6 GHz, introduced with Wi-Fi 7. They are unlicensed bands." },
    { id: "c17-f03", cap: "cap17", topico: "visao", frente: "What was ALOHAnet?", verso: "The first packet radio network, from 1971, at the University of Hawaii; a basis for Wi-Fi protocols." },
    { id: "c17-f04", cap: "cap17", topico: "conceitos", frente: "Relationship between frequency and wavelength?", verso: "Wavelength = speed of light / frequency. Higher frequency, shorter wavelength." },
    { id: "c17-f05", cap: "cap17", topico: "conceitos", frente: "What happens to two same-frequency signals in phase and 180° out of phase?", verso: "In phase they add up (stronger signal); 180° out of phase they cancel (weaker signal)." },
    { id: "c17-f06", cap: "cap17", topico: "conceitos", frente: "Source coding vs. channel coding?", verso: "Source: efficiency, fewer bits (compression, e.g. H.264). Channel: reliability, adds redundancy (e.g. LDPC)." },
    { id: "c17-f07", cap: "cap17", topico: "conceitos", frente: "Three basic modulation types?", verso: "AM (amplitude), FM (frequency) and PM (phase) of the carrier." },
    { id: "c17-f08", cap: "cap17", topico: "canais", frente: "Non-overlapping channels on 2.4 GHz?", verso: "1, 6 and 11 (or 1, 5, 9 and 13 if 802.11b compatibility is ignored)." },
    { id: "c17-f09", cap: "cap17", topico: "canais", frente: "Channel utilization formula?", verso: "Time the channel is busy ÷ sending period." },
    { id: "c17-f10", cap: "cap17", topico: "tecnologias", frente: "Four areas to raise WLAN speed and their technologies?", verso: "Modulation (QAM), number of carriers (OFDM), channel width (channel bonding) and spatial streams (MIMO)." },
    { id: "c17-f11", cap: "cap17", topico: "tecnologias", frente: "How many bits per symbol in 64-QAM and 4096-QAM?", verso: "6 and 12 (2ⁿ symbols = n bits per symbol)." },
    { id: "c17-f12", cap: "cap17", topico: "tecnologias", frente: "Why don't OFDM subcarriers interfere with each other?", verso: "They are orthogonal: at one subcarrier's peak, the others have zero amplitude." },
    { id: "c17-f13", cap: "cap17", topico: "tecnologias", frente: "In channel bonding, what travels only on the primary channel?", verso: "Management packets." },
    { id: "c17-f14", cap: "cap17", topico: "tecnologias", frente: "How many spatial streams in 4×4 and 3×2 MIMO?", verso: "4×4: up to 4. 3×2: up to 2 (limited by the side with fewer antennas)." },
    { id: "c17-f15", cap: "cap17", topico: "csma-ca", frente: "Why doesn't CSMA/CD work on a WLAN?", verso: "A radio cannot transmit and listen on the same frequency at the same time, and there are hidden and exposed nodes." },
    { id: "c17-f16", cap: "cap17", topico: "csma-ca", frente: "What is the hidden node problem?", verso: "A and C reach B but cannot hear each other; they transmit together and collide at B." },
    { id: "c17-f17", cap: "cap17", topico: "padroes", frente: "Which standards do Wi-Fi 4, 5, 6 and 7 correspond to?", verso: "802.11n, 802.11ac, 802.11ax and 802.11be." },
    { id: "c17-f18", cap: "cap17", topico: "padroes", frente: "OFDMA vs. MU-MIMO?", verso: "OFDMA divides the channel into RUs for several users (small packets, low latency). MU-MIMO uses spatial streams for several users across the whole bandwidth (high bandwidth)." },
    { id: "c17-f19", cap: "cap17", topico: "padroes", frente: "What is new in Wi-Fi 7?", verso: "4096-QAM, MRU (several RUs per user), MLO (multi-link) and the 6 GHz band with 320 MHz channels." },
    { id: "c17-f20", cap: "cap17", topico: "padroes", frente: "Formula for the Wi-Fi theoretical rate?", verso: "Spatial streams × bits per subcarrier × coding rate × valid subcarriers ÷ (symbol + GI)." },
//@pt:questoes
    // Capítulo 17
    { id: "c17-q01", cap: "cap17", topico: "padroes", tipo: "unica", fonte: "Quiz do material",
      enunciado: "Qual dos protocolos 802.11 abaixo suporta a faixa de 6 GHz?",
      opcoes: ["802.11a", "802.11ac", "802.11ax", "802.11be"], correta: [3],
      explicacao: "Segundo o material, o Wi-Fi 7 (802.11be) introduz a faixa de 6 GHz. 802.11a e 802.11ac usam 5 GHz; o 802.11ax aparece na tabela com 2,4 ou 5 GHz." },
    { id: "c17-q02", cap: "cap17", topico: "canais", tipo: "multipla", fonte: "Gerada a partir do material",
      enunciado: "Quais são os canais sem sobreposição tradicionalmente usados na faixa de 2,4 GHz?",
      opcoes: ["1", "6", "11", "3"], correta: [0, 1, 2],
      explicacao: "1, 6 e 11. Ignorando o 802.11b, também se podem usar 1, 5, 9 e 13." },
    { id: "c17-q03", cap: "cap17", topico: "tecnologias", tipo: "lacuna", fonte: "Gerada a partir do material",
      enunciado: "Na modulação 64-QAM, cada símbolo carrega ______ bits.",
      correta: ["6", "seis"],
      explicacao: "2ⁿ símbolos → n bits: 64 = 2⁶, então 6 bits. No 4096-QAM são 12 bits." },
    { id: "c17-q04", cap: "cap17", topico: "tecnologias", tipo: "unica", fonte: "Gerada a partir do material",
      enunciado: "Um AP com 4 antenas transmite para um terminal com 2 antenas (4×2 MIMO). Quantos fluxos espaciais, no máximo, podem ser usados?",
      opcoes: ["1", "2", "4", "8"], correta: [1],
      explicacao: "O número de fluxos é limitado pelo lado com menos antenas: no máximo 2." },
    { id: "c17-q05", cap: "cap17", topico: "tecnologias", tipo: "vf", fonte: "Gerada a partir do material",
      enunciado: "Na tecnologia de channel bonding, os pacotes de gerenciamento são transmitidos tanto no canal primário quanto no secundário.",
      correta: false,
      explicacao: "Falso. Os pacotes de gerenciamento vão só no canal primário." },
    { id: "c17-q06", cap: "cap17", topico: "csma-ca", tipo: "unica", fonte: "Gerada a partir do material",
      enunciado: "Por que a WLAN usa CSMA/CA em vez de CSMA/CD?",
      opcoes: ["Porque o CSMA/CA é mais antigo", "Porque o rádio não consegue transmitir e escutar na mesma frequência ao mesmo tempo, e há nós ocultos e expostos", "Porque a WLAN não sofre colisões", "Porque o CSMA/CD exige fibra óptica"], correta: [1],
      explicacao: "Sem detecção confiável de colisão no ar, o 802.11 usa mecanismos para evitá-las: carrier sense, IFS, backoff aleatório e ACK." },
    { id: "c17-q07", cap: "cap17", topico: "csma-ca", tipo: "unica", fonte: "Gerada a partir do material",
      enunciado: "C ouve B transmitindo para A e adia seu envio para D, embora esse envio não fosse atrapalhar. Esse é o problema do:",
      opcoes: ["Nó oculto", "Nó exposto", "Canal sobreposto", "Backoff"], correta: [1],
      explicacao: "Nó exposto. No nó oculto, dois transmissores que não se ouvem colidem no receptor." },
    { id: "c17-q08", cap: "cap17", topico: "padroes", tipo: "unica", fonte: "Gerada a partir do material",
      enunciado: "Qual tecnologia do Wi-Fi 6 divide o canal em resource units (RUs) para que vários usuários transmitam ao mesmo tempo?",
      opcoes: ["MU-MIMO", "OFDMA", "MLO", "Channel bonding"], correta: [1],
      explicacao: "OFDMA aloca RUs a usuários diferentes. MU-MIMO usa fluxos espaciais; MLO é do Wi-Fi 7." },
    { id: "c17-q09", cap: "cap17", topico: "padroes", tipo: "multipla", fonte: "Gerada a partir do material",
      enunciado: "Quais são novidades do Wi-Fi 7 em relação ao Wi-Fi 6?",
      opcoes: ["4096-QAM", "MRU", "Multi-link operation (MLO)", "Introdução do OFDM"], correta: [0, 1, 2],
      explicacao: "O OFDM já existia antes; o Wi-Fi 6 trouxe o OFDMA. O Wi-Fi 7 traz 4096-QAM, MRU, MLO e 320 MHz em 6 GHz." },
    { id: "c17-q10", cap: "cap17", topico: "conceitos", tipo: "vf", fonte: "Gerada a partir do material",
      enunciado: "Quanto maior a frequência de uma onda, maior o seu comprimento de onda.",
      correta: false,
      explicacao: "Falso. Comprimento de onda = velocidade da luz / frequência; mais frequência, menor comprimento de onda." },
    { id: "c17-q11", cap: "cap17", topico: "padroes", tipo: "lacuna", fonte: "Gerada a partir do material",
      enunciado: "O Wi-Fi 6 corresponde ao padrão IEEE 802.11______.",
      correta: ["ax"],
      explicacao: "Wi-Fi 4 = 802.11n, Wi-Fi 5 = 802.11ac, Wi-Fi 6 = 802.11ax, Wi-Fi 7 = 802.11be." },
//@en:questoes
    // Chapter 17
    { id: "c17-q01", cap: "cap17", topico: "padroes", tipo: "unica", fonte: "Material quiz",
      enunciado: "Which of the following 802.11 protocols supports the 6 GHz frequency band?",
      opcoes: ["802.11a", "802.11ac", "802.11ax", "802.11be"], correta: [3],
      explicacao: "According to the material, Wi-Fi 7 (802.11be) introduces the 6 GHz band. 802.11a and 802.11ac use 5 GHz; 802.11ax appears in the table with 2.4 or 5 GHz." },
    { id: "c17-q02", cap: "cap17", topico: "canais", tipo: "multipla", fonte: "Generated from the material",
      enunciado: "Which non-overlapping channels are traditionally used on the 2.4 GHz band?",
      opcoes: ["1", "6", "11", "3"], correta: [0, 1, 2],
      explicacao: "1, 6 and 11. Ignoring 802.11b, 1, 5, 9 and 13 can also be used." },
    { id: "c17-q03", cap: "cap17", topico: "tecnologias", tipo: "lacuna", fonte: "Generated from the material",
      enunciado: "With 64-QAM modulation, each symbol carries ______ bits.",
      correta: ["6", "six"],
      explicacao: "2ⁿ symbols → n bits: 64 = 2⁶, so 6 bits. With 4096-QAM it is 12 bits." },
    { id: "c17-q04", cap: "cap17", topico: "tecnologias", tipo: "unica", fonte: "Generated from the material",
      enunciado: "An AP with 4 antennas transmits to a terminal with 2 antennas (4×2 MIMO). What is the maximum number of spatial streams?",
      opcoes: ["1", "2", "4", "8"], correta: [1],
      explicacao: "The number of streams is limited by the side with fewer antennas: at most 2." },
    { id: "c17-q05", cap: "cap17", topico: "tecnologias", tipo: "vf", fonte: "Generated from the material",
      enunciado: "With channel bonding, management packets are transmitted on both the primary and secondary channels.",
      correta: false,
      explicacao: "False. Management packets travel only on the primary channel." },
    { id: "c17-q06", cap: "cap17", topico: "csma-ca", tipo: "unica", fonte: "Generated from the material",
      enunciado: "Why does WLAN use CSMA/CA instead of CSMA/CD?",
      opcoes: ["Because CSMA/CA is older", "Because a radio cannot transmit and listen on the same frequency at the same time, and there are hidden and exposed nodes", "Because WLANs have no collisions", "Because CSMA/CD requires optical fiber"], correta: [1],
      explicacao: "With no reliable collision detection over the air, 802.11 uses mechanisms to avoid them: carrier sense, IFS, random backoff and ACK." },
    { id: "c17-q07", cap: "cap17", topico: "csma-ca", tipo: "unica", fonte: "Generated from the material",
      enunciado: "C hears B transmitting to A and defers its own sending to D, although it would not interfere. This is the:",
      opcoes: ["Hidden node problem", "Exposed node problem", "Overlapping channel problem", "Backoff problem"], correta: [1],
      explicacao: "Exposed node. With a hidden node, two transmitters that cannot hear each other collide at the receiver." },
    { id: "c17-q08", cap: "cap17", topico: "padroes", tipo: "unica", fonte: "Generated from the material",
      enunciado: "Which Wi-Fi 6 technology divides the channel into resource units (RUs) so several users can transmit at the same time?",
      opcoes: ["MU-MIMO", "OFDMA", "MLO", "Channel bonding"], correta: [1],
      explicacao: "OFDMA allocates RUs to different users. MU-MIMO uses spatial streams; MLO belongs to Wi-Fi 7." },
    { id: "c17-q09", cap: "cap17", topico: "padroes", tipo: "multipla", fonte: "Generated from the material",
      enunciado: "Which are new in Wi-Fi 7 compared with Wi-Fi 6?",
      opcoes: ["4096-QAM", "MRU", "Multi-link operation (MLO)", "Introduction of OFDM"], correta: [0, 1, 2],
      explicacao: "OFDM existed before; Wi-Fi 6 brought OFDMA. Wi-Fi 7 brings 4096-QAM, MRU, MLO and 320 MHz at 6 GHz." },
    { id: "c17-q10", cap: "cap17", topico: "conceitos", tipo: "vf", fonte: "Generated from the material",
      enunciado: "The higher a wave's frequency, the longer its wavelength.",
      correta: false,
      explicacao: "False. Wavelength = speed of light / frequency; higher frequency, shorter wavelength." },
    { id: "c17-q11", cap: "cap17", topico: "padroes", tipo: "lacuna", fonte: "Generated from the material",
      enunciado: "Wi-Fi 6 corresponds to the IEEE 802.11______ standard.",
      correta: ["ax"],
      explicacao: "Wi-Fi 4 = 802.11n, Wi-Fi 5 = 802.11ac, Wi-Fi 6 = 802.11ax, Wi-Fi 7 = 802.11be." },
//@pt:glossario
    { termo: "WLAN", nome: "Wireless Local Area Network", definicao: "Rede local sem fio por ondas de rádio; no curso, baseada no Wi-Fi (IEEE 802.11).", cap: "cap17" },
    { termo: "Wi-Fi", nome: "Wi-Fi", definicao: "Tecnologia WLAN mais usada, baseada no IEEE 802.11; marca da Wi-Fi Alliance.", cap: "cap17" },
    { termo: "CSMA/CA", nome: "Carrier Sense Multiple Access with Collision Avoidance", definicao: "Mecanismo MAC do 802.11 que evita colisões com carrier sense, IFS, backoff aleatório e ACK.", cap: "cap17" },
    { termo: "QAM", nome: "Quadrature Amplitude Modulation", definicao: "Modulação de amplitude e fase; n bits por símbolo (64-QAM = 6, 4096-QAM = 12).", cap: "cap17" },
    { termo: "OFDM / OFDMA", nome: "Orthogonal Frequency Division Multiplexing / Multiple Access", definicao: "OFDM: subportadoras ortogonais em paralelo. OFDMA (Wi-Fi 6): divide o canal em RUs para vários usuários.", cap: "cap17" },
    { termo: "MIMO / MU-MIMO", nome: "Multiple-Input Multiple-Output / Multi-User MIMO", definicao: "Vários fluxos espaciais simultâneos; no MU-MIMO, para vários usuários (UL MU-MIMO desde o 802.11ax).", cap: "cap17" },
    { termo: "RU / MRU", nome: "Resource Unit / Multiple Resource Unit", definicao: "RU: fatia do canal no OFDMA. MRU (Wi-Fi 7): várias RUs para um usuário.", cap: "cap17" },
    { termo: "MLO", nome: "Multi-Link Operation", definicao: "Wi-Fi 7: vários links simultâneos em faixas diferentes, para desempenho ou confiabilidade.", cap: "cap17" },
//@en:glossario
    { termo: "WLAN", nome: "Wireless Local Area Network", definicao: "Wireless local network using radio waves; in the course, based on Wi-Fi (IEEE 802.11).", cap: "cap17" },
    { termo: "Wi-Fi", nome: "Wi-Fi", definicao: "The most used WLAN technology, based on IEEE 802.11; a Wi-Fi Alliance trademark.", cap: "cap17" },
    { termo: "CSMA/CA", nome: "Carrier Sense Multiple Access with Collision Avoidance", definicao: "802.11 MAC mechanism that avoids collisions with carrier sense, IFS, random backoff and ACK.", cap: "cap17" },
    { termo: "QAM", nome: "Quadrature Amplitude Modulation", definicao: "Amplitude and phase modulation; n bits per symbol (64-QAM = 6, 4096-QAM = 12).", cap: "cap17" },
    { termo: "OFDM / OFDMA", nome: "Orthogonal Frequency Division Multiplexing / Multiple Access", definicao: "OFDM: orthogonal subcarriers in parallel. OFDMA (Wi-Fi 6): divides the channel into RUs for several users.", cap: "cap17" },
    { termo: "MIMO / MU-MIMO", nome: "Multiple-Input Multiple-Output / Multi-User MIMO", definicao: "Several simultaneous spatial streams; with MU-MIMO, to several users (UL MU-MIMO since 802.11ax).", cap: "cap17" },
    { termo: "RU / MRU", nome: "Resource Unit / Multiple Resource Unit", definicao: "RU: a slice of the channel in OFDMA. MRU (Wi-Fi 7): several RUs for one user.", cap: "cap17" },
    { termo: "MLO", nome: "Multi-Link Operation", definicao: "Wi-Fi 7: several simultaneous links on different bands, for performance or reliability.", cap: "cap17" },
//@pt:comparacoes
    { titulo: "Faixas de 2,4 GHz x 5 GHz x 6 GHz", cap: "cap17", cabecalho: ["", "2,4 GHz", "5 GHz", "6 GHz"], linhas: [
      ["Intervalo", "2,4–2,48 GHz", "5,17–5,33 e 5,49–5,835 GHz", "5,945–7,125 GHz"],
      ["Sobreposição", "Sim (sem sobreposição: 1, 6, 11)", "Em geral não", "Em geral não"],
      ["Interferência não Wi-Fi", "Alta (micro-ondas, Bluetooth)", "Menor", "Menor"],
      ["Padrões na tabela do material", "802.11b, g, n, ax, be", "802.11a, n, ac, ax, be", "802.11be"]
    ]},
    { titulo: "OFDMA x MU-MIMO", cap: "cap17", cabecalho: ["", "OFDMA", "MU-MIMO"], linhas: [
      ["Como", "Divide o canal em RUs entre usuários", "Fluxos espaciais diferentes para usuários diferentes, banda inteira"],
      ["Ganho", "Eficiência e menor latência", "Capacidade e taxa por usuário"],
      ["Melhor para", "Pacotes pequenos, baixa banda", "Pacotes grandes, alta banda"]
    ]},
//@en:comparacoes
    { titulo: "2.4 GHz vs. 5 GHz vs. 6 GHz bands", cap: "cap17", cabecalho: ["", "2.4 GHz", "5 GHz", "6 GHz"], linhas: [
      ["Range", "2.4–2.48 GHz", "5.17–5.33 and 5.49–5.835 GHz", "5.945–7.125 GHz"],
      ["Overlap", "Yes (non-overlapping: 1, 6, 11)", "Generally no", "Generally no"],
      ["Non-Wi-Fi interference", "High (microwaves, Bluetooth)", "Lower", "Lower"],
      ["Standards in the material's table", "802.11b, g, n, ax, be", "802.11a, n, ac, ax, be", "802.11be"]
    ]},
    { titulo: "OFDMA vs. MU-MIMO", cap: "cap17", cabecalho: ["", "OFDMA", "MU-MIMO"], linhas: [
      ["How", "Divides the channel into RUs among users", "Different spatial streams to different users, whole bandwidth"],
      ["Gain", "Efficiency and lower latency", "Capacity and per-user rate"],
      ["Best for", "Small packets, low bandwidth", "Large packets, high bandwidth"]
    ]},
