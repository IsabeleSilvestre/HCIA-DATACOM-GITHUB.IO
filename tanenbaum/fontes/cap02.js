CAPITULOS.push({
  id: "cap2", numero: 2, titulo: "A camada física", paginas: "57–128",
  introducao: "A base de todas as redes: meios guiados e sem fio, os limites teóricos de Nyquist e Shannon, como bits viram sinais (codificação de linha e modulação), multiplexação, e os grandes sistemas de acesso: telefonia fixa, celular (1G a 5G), cabo e satélite.",
  topicos: [
    { id: "guiados", secao: "2.1", titulo: "Meios de transmissão guiados", blocos: [
      { tipo: "texto", html: "Meios guiados conduzem o sinal por um meio sólido. O livro começa lembrando que até <strong>armazenamento persistente</strong> (levar fitas ou discos fisicamente) pode ter largura de banda enorme, mas com atraso muito alto." },
      { tipo: "definicoes", itens: [
        ["Par trançado", "Dois fios de cobre trançados para que as interferências se cancelem (sinal diferencial). Usado na telefonia e em LANs. Categorias: Cat 3 (telefonia, 10 Mbps), <strong>Cat 5e</strong> (4 pares, 1 Gbps), Cat 6 (10 Gbps em distâncias curtas), Cat 7/8. <strong>UTP</strong> = sem blindagem; STP = blindado."],
        ["Cabo coaxial", "Núcleo de cobre, isolante, malha condutora e capa. Melhor blindagem que o par trançado: maior largura de banda e alcance. Muito usado na TV a cabo."],
        ["Linhas de energia elétrica", "Usar a fiação elétrica da casa para dados (PLC). Ruim por ter sido feita para 50/60 Hz: muito ruído e atenuação."],
        ["Fibra óptica", "Pulso de luz = 1, ausência = 0. Três partes: fonte de luz, meio (vidro) e detector. A luz fica presa no núcleo por <strong>reflexão interna total</strong>."]
      ]},
      { tipo: "texto", html: "<strong>Simplex</strong>: só um sentido. <strong>Half-duplex</strong>: os dois sentidos, mas um de cada vez. <strong>Full-duplex</strong>: os dois sentidos ao mesmo tempo. Ethernet de 100 Mbps usa 2 dos 4 pares (um por sentido); a de 1 Gbps usa os 4 pares nos dois sentidos ao mesmo tempo." },
      { tipo: "tabela", titulo: "Fibra multimodo × monomodo", cabecalho: ["", "Multimodo", "Monomodo"], linhas: [
        ["Núcleo", "Mais grosso (~50 μm)", "Fino (8–10 μm), a luz segue quase em linha reta"],
        ["Fonte de luz típica", "LED", "Laser semicondutor"],
        ["Distância / taxa", "Menor", "Maior: 100 Gbps por 100 km sem amplificação"],
        ["Custo", "Mais barata", "Mais cara"]
      ]},
      { tipo: "lista", titulo: "Detalhes da fibra", itens: [
        "Usa três janelas de comprimento de onda com baixa atenuação: <strong>0,85; 1,30 e 1,55 μm</strong>.",
        "A <strong>dispersão cromática</strong> espalha os pulsos ao longo do caminho; pulsos em formato especial (sólitons) reduzem o problema.",
        "Vantagens sobre o cobre: muito mais largura de banda, menos atenuação (repetidores a cada ~50 km contra ~5 km), imune a interferência eletromagnética, leve, difícil de grampear. Desvantagens: frágil, comunicação naturalmente unidirecional (precisa de duas fibras ou duas faixas), interfaces caras."
      ]}
    ]},
    { id: "semfio", secao: "2.2–2.3", titulo: "Transmissão sem fio e pelo espectro", blocos: [
      { tipo: "formula", titulo: "Relação fundamental", eq: "λ · f = c", html: "Comprimento de onda × frequência = velocidade da luz (≈ 3 × 10<sup>8</sup> m/s no vácuo; cerca de 2/3 disso no cobre ou na fibra)." },
      { tipo: "definicoes", itens: [
        ["FHSS (salto de frequência)", "O transmissor muda de frequência centenas de vezes por segundo seguindo uma sequência pseudoaleatória. Difícil de detectar e de bloquear; resiste a múltiplos caminhos. Usado no Bluetooth e no 802.11 antigo."],
        ["DSSS (sequência direta)", "Espalha o sinal por uma banda larga usando uma sequência de código (chips). Base do CDMA e do 802.11b."],
        ["UWB (banda ultralarga)", "Pulsos muito curtos que ocupam uma faixa enorme (≥ 500 MHz) com potência baixa, sem atrapalhar outros sinais."]
      ]},
      { tipo: "tabela", titulo: "Propagação por faixa", cabecalho: ["Faixa", "Comportamento"], linhas: [
        ["Rádio VLF, LF, MF", "Ondas seguem a curvatura da Terra (ondas terrestres)."],
        ["Rádio HF, VHF", "Refletidas pela ionosfera; usadas por radioamadores e militares."],
        ["Micro-ondas (> 100 MHz)", "Viajam em linha reta: antenas alinhadas com visada direta; torres altas. Desvanecimento por múltiplos caminhos; acima de ~4 GHz, absorvidas pela chuva."],
        ["Infravermelho", "Curta distância, não atravessa paredes (controle remoto)."],
        ["Luz (laser, FSO)", "Lasers entre prédios; alta capacidade, mas sofre com chuva, neblina e até correntes térmicas."]
      ]},
      { tipo: "texto", html: "As faixas <strong>ISM</strong> (industrial, científica e médica: 900 MHz, 2,4 GHz, 5 GHz) são <strong>não licenciadas</strong>: qualquer um pode usar com potência limitada. É onde operam WiFi e Bluetooth." }
    ]},
    { id: "teoria", secao: "2.4.1–2.4.2", titulo: "Base teórica e taxa máxima de um canal", blocos: [
      { tipo: "texto", html: "Pela <strong>análise de Fourier</strong>, qualquer sinal periódico é uma soma de senos e cossenos (harmônicos). Nenhum meio transmite todas as frequências igualmente: a faixa que passa sem grande atenuação é a <strong>largura de banda</strong> (em Hz). Quanto menor a largura de banda, menos harmônicos passam e mais o sinal se deforma." },
      { tipo: "formula", titulo: "Teorema de Nyquist (canal sem ruído)", eq: "taxa máxima = 2 · B · log₂ V  bits/s", html: "B = largura de banda (Hz), V = número de níveis discretos do sinal. Um sinal de largura de banda B pode ser totalmente reconstruído com <strong>2B amostras por segundo</strong>. Ex.: canal de 3 kHz com sinal binário → no máximo 6.000 bits/s." },
      { tipo: "formula", titulo: "Limite de Shannon (canal com ruído térmico)", eq: "taxa máxima = B · log₂(1 + S/N)  bits/s", html: "S/N é a relação sinal-ruído (não em dB). Em decibéis: <strong>10 · log₁₀(S/N)</strong>; S/N = 1.000 equivale a 30 dB. Ex.: 3.000 Hz e 30 dB → ≈ 30 kbps, não importa quantos níveis se usem." },
      { tipo: "prova", itens: [
        "Nyquist limita pelo número de níveis (canal ideal); Shannon limita pelo ruído e vale sempre. Na prática, o menor dos dois é o limite.",
        "Taxa de bauds (símbolos/s) ≠ taxa de bits. Com V níveis, cada símbolo carrega log₂V bits: bits/s = bauds × log₂V."
      ]}
    ]},
    { id: "modulacao", secao: "2.4.3", titulo: "Modulação digital", blocos: [
      { tipo: "definicoes", itens: [
        ["NRZ (Non-Return-to-Zero)", "Tensão positiva = 1, negativa = 0. Simples, mas longas sequências iguais fazem o receptor perder o sincronismo do <strong>clock</strong>."],
        ["NRZI", "Transição no meio do bit = 1; sem transição = 0. Usado no USB. Ainda tem problema com sequências de 0s."],
        ["Manchester", "Faz XOR do clock com os dados: sempre há transição no meio do bit. Recupera o clock, mas exige o dobro da largura de banda. Usado na Ethernet clássica."],
        ["4B/5B", "Cada 4 bits viram 5, escolhidos para nunca ter mais de três 0s seguidos. Overhead de 25%. Usado na Fast Ethernet."],
        ["Embaralhamento (scrambling)", "XOR com uma sequência pseudoaleatória antes de transmitir, para ter transições; não aumenta a largura de banda."],
        ["Sinal balanceado", "Média de tensão zero (sem componente DC). Ex.: codificação bipolar/AMI."]
      ]},
      { tipo: "texto", html: "Para <strong>banda passante</strong> (ex.: rádio), os bits modulam uma <strong>portadora</strong>: <strong>ASK</strong> (amplitude), <strong>FSK</strong> (frequência), <strong>PSK</strong> (fase; BPSK = 2 fases, QPSK = 4 fases → 2 bits por símbolo). A <strong>QAM</strong> combina amplitude e fase: QAM-16 = 4 bits/símbolo, QAM-64 = 6 bits/símbolo. Os pontos válidos formam o <strong>diagrama de constelação</strong>. O <strong>código Gray</strong> faz símbolos vizinhos diferirem em só 1 bit, para que um erro pequeno vire um erro de 1 bit." }
    ]},
    { id: "multiplex", secao: "2.4.4", titulo: "Multiplexação", blocos: [
      { tipo: "definicoes", itens: [
        ["FDM (frequência)", "Divide o espectro em faixas, uma por usuário, com <strong>bandas de proteção</strong> entre elas. Ex.: rádio AM."],
        ["OFDM", "FDM com subportadoras ortogonais, tão próximas que se sobrepõem sem interferir. Usado em 802.11, LTE, ADSL (onde se chama DMT) e DOCSIS 3.1."],
        ["TDM (tempo)", "Cada usuário usa a banda toda em fatias de tempo em rodízio. <strong>STDM</strong> (estatístico) aloca conforme a demanda."],
        ["CDM / CDMA (código)", "Todos transmitem na mesma faixa ao mesmo tempo, cada um com uma <strong>sequência de chips</strong> ortogonal (Walsh). O receptor extrai o sinal de quem quer fazendo o produto interno com a sequência dele. Base do 3G."],
        ["WDM (comprimento de onda)", "FDM em fibra óptica: vários comprimentos de onda (cores) na mesma fibra. DWDM = muitos canais bem próximos."]
      ]},
      { tipo: "prova", itens: [
        "No CDMA: sequências de chips de estações diferentes têm produto interno normalizado 0; a de uma estação consigo mesma dá 1 e com o complemento dá −1.",
        "FDM e TDM são eficientes com poucos usuários fixos e tráfego contínuo; ruins para tráfego em rajadas."
      ]}
    ]},
    { id: "telefonia", secao: "2.5", titulo: "A rede pública de telefonia comutada", blocos: [
      { tipo: "texto", html: "Três componentes: <strong>circuitos terminais</strong> (local loops: par trançado analógico até a casa), <strong>troncos</strong> (fibra digital entre centrais) e <strong>centrais de comutação</strong> (switches). Hierarquia: central local (end office) → centrais tandem/interurbanas." },
      { tipo: "definicoes", itens: [
        ["Modem", "Converte bits em sinal analógico pela linha telefônica. O canal de voz tem ~3.100 Hz; o limite prático chegou a 56 kbps (V.90/V.92)."],
        ["ADSL", "Usa o espectro de ~1,1 MHz do par trançado, dividido em <strong>256 canais de 4.312,5 Hz</strong> (DMT/OFDM). Canal 0 = voz (POTS), alguns canais vazios, o resto para dados, com mais canais para download (assimétrico). Um <strong>splitter</strong> separa voz e dados; do lado da central fica o <strong>DSLAM</strong>. Chega a até ~40 Mbps conforme o comprimento do circuito."],
        ["FTTH / PON", "Fibra até a casa. Na <strong>PON</strong> (rede óptica passiva) um splitter passivo divide a fibra entre várias casas; downstream é broadcast e upstream usa TDMA. Do lado do provedor fica o <strong>OLT</strong>, em casa o <strong>ONT/ONU</strong>. Padrões GPON e EPON."]
      ]},
      { tipo: "texto", html: "Nos troncos, a voz é digitalizada por <strong>PCM</strong>: <strong>8.000 amostras/s</strong> (Nyquist para ~4 kHz) × 8 bits = <strong>64 kbps</strong> por canal. A portadora <strong>T1</strong> junta 24 canais: 193 bits por quadro de 125 μs = <strong>1,544 Mbps</strong>. A E1 (Europa/Brasil) tem 32 canais = 2,048 Mbps. <strong>SONET/SDH</strong> padroniza a hierarquia óptica: OC-1 = 51,84 Mbps; OC-3/STM-1 = 155,52 Mbps; quadros também a cada 125 μs." },
      { tipo: "tabela", titulo: "Comutação de circuitos × de pacotes", cabecalho: ["Item", "Circuitos", "Pacotes"], linhas: [
        ["Estabelecimento", "Necessário", "Não"],
        ["Caminho físico dedicado", "Sim", "Não"],
        ["Ordem de chegada", "Sempre em ordem", "Pode chegar fora de ordem"],
        ["Falha de um switch", "Derruba o circuito", "Pacotes podem desviar"],
        ["Largura de banda", "Fixa (desperdiçada se ociosa)", "Dinâmica"],
        ["Congestionamento", "No estabelecimento", "Em cada pacote"],
        ["Cobrança", "Por tempo", "Por volume"],
        ["Store-and-forward", "Não", "Sim"]
      ]}
    ]},
    { id: "celular", secao: "2.6", titulo: "Redes de telefonia móvel", blocos: [
      { tipo: "texto", html: "Conceitos comuns: <strong>células</strong> com reutilização de frequências em células não vizinhas; <strong>handoff</strong> (troca de célula, <em>hard</em> = solta uma antes de pegar a outra, <em>soft</em> = fica nas duas por um tempo); <strong>paging</strong> (localizar o aparelho para entregar uma chamada)." },
      { tipo: "tabela", cabecalho: ["Geração", "Características"], linhas: [
        ["1G", "Voz analógica. <strong>AMPS</strong> (EUA), FDM, 832 canais full-duplex."],
        ["2G", "Voz digital. <strong>GSM</strong> (o mais usado do mundo): FDM + TDM, canais de 200 kHz com 8 slots. Usa <strong>SIM card</strong>, HLR/VLR para localização, criptografia."],
        ["3G", "Voz e dados digitais. <strong>UMTS/WCDMA</strong>, baseado em CDMA de banda larga (canais de 5 MHz); soft handoff."],
        ["4G", "<strong>LTE</strong>: núcleo todo de <strong>comutação de pacotes</strong> (EPC), OFDMA, MIMO. A voz passa a ir sobre IP (VoLTE)."],
        ["5G", "Células menores, <strong>MIMO maciço</strong>, muito mais espectro (inclusive ondas milimétricas), latência baixa e <em>network slicing</em>."]
      ]}
    ]},
    { id: "cabo", secao: "2.7–2.9", titulo: "Redes por cabo, satélites e comparação", blocos: [
      { tipo: "lista", titulo: "Redes por cabo", itens: [
        "Começaram como <strong>CATV</strong> (TV por antena comunitária): uma antena e o sinal distribuído por coaxial.",
        "Hoje são <strong>HFC</strong> (híbridas fibra-coaxial): fibra até um <strong>nó de fibra</strong>, coaxial até as casas. O cabo é <strong>compartilhado</strong> pelos assinantes do mesmo nó (diferente do DSL, que é dedicado até a central).",
        "<strong>DOCSIS</strong> é o padrão dos cable modems. Do lado do provedor fica o <strong>CMTS</strong>. Downstream em canais de 6 MHz (EUA) ou 8 MHz; upstream dividido em <strong>minislots</strong> requisitados pelos modems. DOCSIS 3.1 usa OFDM e chega a ~10 Gbps downstream."
      ]},
      { tipo: "tabela", titulo: "Satélites", cabecalho: ["Tipo", "Altitude", "Características"], linhas: [
        ["GEO (geoestacionário)", "≈ 35.800 km", "Período de 24 h: parece parado no céu. Atraso de ida e volta de 250–300 ms. Cobertura enorme; poucos podem ficar na órbita (espaçamento de ~2°). Faixas L, S, C, Ku, Ka."],
        ["MEO (órbita média)", "Entre os dois cinturões de Van Allen", "Ex.: GPS, cerca de 20.000 km."],
        ["LEO (órbita baixa)", "Até ~2.000 km (abaixo do cinturão inferior)", "Atraso de poucos ms; precisa de muitos satélites. Ex.: Iridium."]
      ]},
      { tipo: "lista", titulo: "Comparando redes de acesso", itens: [
        "Fibra (FTTH) tem a maior capacidade; cabo é compartilhado no nó; ADSL é dedicado mas limitado pela distância.",
        "Satélite atende lugares remotos e faz broadcast barato, mas GEO tem atraso alto."
      ]}
    ]},
    { id: "politica", secao: "2.10", titulo: "Política na camada física", blocos: [
      { tipo: "texto", html: "O espectro é regulado por agências governamentais (nos EUA, a FCC). Formas de alocar: <strong>concurso de beleza</strong> (quem tiver a melhor proposta), <strong>sorteio</strong> e <strong>leilão</strong>, além de liberar faixas não licenciadas (ISM). Na telefonia, a quebra do monopólio da AT&T (1984) criou as LECs/IXCs; hoje há concorrência entre operadoras." }
    ]}
  ],
  questoes: [
    { id: "c2q01", tipo: "unica", enunciado: "Um canal sem ruído de 4 kHz transmite um sinal com 4 níveis. Qual é a taxa máxima de dados pelo teorema de Nyquist?",
      opcoes: ["8 kbps", "16 kbps", "32 kbps", "4 kbps"], correta: [1],
      explicacao: "2 · B · log₂V = 2 × 4.000 × log₂4 = 2 × 4.000 × 2 = 16.000 bits/s.", ref: "§ 2.4.2" },
    { id: "c2q02", tipo: "unica", enunciado: "Um canal de 3.000 Hz tem relação sinal-ruído de 30 dB. Qual é, aproximadamente, a capacidade máxima segundo Shannon?",
      opcoes: ["6 kbps", "9 kbps", "30 kbps", "90 kbps"], correta: [2],
      explicacao: "30 dB → S/N = 1.000. B·log₂(1+S/N) = 3.000 × log₂(1.001) ≈ 3.000 × 9,97 ≈ 30 kbps.", ref: "§ 2.4.2" },
    { id: "c2q03", tipo: "vf", enunciado: "Pelo limite de Shannon, aumentar indefinidamente o número de níveis do sinal permite aumentar a taxa de dados sem limite em um canal com ruído.",
      correta: false,
      explicacao: "Shannon vale independentemente do número de níveis: o ruído fixa um teto. Mais níveis só ajudam até esse limite.", ref: "§ 2.4.2" },
    { id: "c2q04", tipo: "unica", enunciado: "Qual característica da codificação Manchester resolve o problema de recuperação do clock?",
      opcoes: ["Usa 5 bits para cada 4 bits de dados.", "Sempre há uma transição no meio de cada bit.", "Usa três níveis de tensão.", "Faz XOR com uma sequência pseudoaleatória."], correta: [1],
      explicacao: "A transição garantida no meio do bit permite ao receptor se sincronizar, ao custo do dobro da largura de banda. 4B/5B e scrambling são outras técnicas.", ref: "§ 2.4.3" },
    { id: "c2q05", tipo: "unica", enunciado: "Quantos bits por símbolo transmite uma modulação QAM-64?",
      opcoes: ["4", "6", "8", "64"], correta: [1],
      explicacao: "64 pontos na constelação = 2⁶ → 6 bits por símbolo. QAM-16 transmite 4 bits.", ref: "§ 2.4.3" },
    { id: "c2q06", tipo: "unica", enunciado: "Na ADSL, como o espectro de cerca de 1,1 MHz do circuito terminal é aproveitado?",
      opcoes: ["Em um único canal com TDM.", "Em 256 canais independentes de 4.312,5 Hz usando DMT (uma forma de OFDM).", "Com CDMA entre todos os vizinhos do prédio.", "Em dois canais: um de voz e um de dados."], correta: [1],
      explicacao: "O canal 0 é usado para a voz (POTS) e a maioria dos outros para dados, com mais canais para download.", ref: "§ 2.5.2" },
    { id: "c2q07", tipo: "unica", enunciado: "Na digitalização de voz por PCM usada nos troncos telefônicos, qual é a taxa de um canal de voz?",
      opcoes: ["8 kbps", "56 kbps", "64 kbps", "1,544 Mbps"], correta: [2],
      explicacao: "8.000 amostras por segundo × 8 bits = 64 kbps. 1,544 Mbps é a portadora T1, com 24 desses canais.", ref: "§ 2.5.3" },
    { id: "c2q08", tipo: "multipla", enunciado: "Quais são vantagens da fibra óptica sobre o cobre?",
      opcoes: ["Imunidade a interferência eletromagnética.", "Comunicação naturalmente bidirecional em uma única fibra.", "Muito mais largura de banda e menos atenuação.", "Mais difícil de grampear."], correta: [0, 2, 3],
      explicacao: "A comunicação na fibra é naturalmente unidirecional: em geral são precisas duas fibras ou duas faixas de frequência.", ref: "§ 2.1.5" },
    { id: "c2q09", tipo: "unica", enunciado: "Qual técnica de multiplexação permite que todas as estações transmitam ao mesmo tempo na mesma faixa de frequência, separando-as por sequências de chips ortogonais?",
      opcoes: ["FDM", "TDM", "CDMA", "WDM"], correta: [2],
      explicacao: "No CDMA cada estação tem sua sequência de chips; o receptor recupera o sinal pelo produto interno com a sequência desejada.", ref: "§ 2.4.4" },
    { id: "c2q10", tipo: "unica", enunciado: "Qual é a principal diferença de arquitetura entre o acesso por cabo (HFC) e o ADSL?",
      opcoes: ["O cabo é compartilhado entre os assinantes do mesmo nó; o ADSL usa um par dedicado até a central.", "O ADSL usa fibra até a casa e o cabo usa par trançado.", "O cabo não tem upstream.", "O ADSL é compartilhado por toda a rua."], correta: [0],
      explicacao: "No HFC a capacidade do nó é dividida entre os vizinhos; no ADSL o circuito terminal é exclusivo do assinante.", ref: "§ 2.7 e 2.9.1" },
    { id: "c2q11", tipo: "unica", enunciado: "Um satélite geoestacionário fica a cerca de 35.800 km de altitude. Qual consequência isso tem?",
      opcoes: ["Atraso de ida e volta de aproximadamente 250 a 300 ms.", "Precisa de dezenas de satélites para cobrir a Terra.", "Atraso de poucos milissegundos.", "Precisa ser rastreado por antenas móveis o tempo todo."], correta: [0],
      explicacao: "A grande distância gera atraso alto. Em compensação, parece parado no céu e cobre uma área enorme.", ref: "§ 2.8.1" },
    { id: "c2q12", tipo: "vf", enunciado: "Na comutação de circuitos, a largura de banda reservada fica desperdiçada se não for usada, enquanto na comutação de pacotes ela é alocada conforme a demanda.",
      correta: true,
      explicacao: "Circuitos reservam a banda do início ao fim; pacotes compartilham a banda dinamicamente (store-and-forward).", ref: "§ 2.5.4" },
    { id: "c2q13", tipo: "unica", enunciado: "Qual geração de telefonia móvel introduziu o núcleo totalmente baseado em comutação de pacotes?",
      opcoes: ["1G", "2G", "3G", "4G"], correta: [3],
      explicacao: "O 4G (LTE) passou a ter núcleo de pacotes (EPC). O 3G se baseou em CDMA de banda larga; o 2G, GSM, era digital com circuitos.", ref: "§ 2.6.6" },
    { id: "c2q14", tipo: "unica", enunciado: "Quanto mede o comprimento de onda de um sinal de 3 GHz no vácuo? (c = 3 × 10⁸ m/s)",
      opcoes: ["1 m", "10 cm", "1 cm", "10 m"], correta: [1],
      explicacao: "λ = c / f = 3×10⁸ / 3×10⁹ = 0,1 m = 10 cm.", ref: "§ 2.2.1" },
    { id: "c2q15", tipo: "multipla", enunciado: "Sobre a PON (rede óptica passiva), quais afirmações estão corretas?",
      opcoes: ["Usa um splitter passivo para dividir uma fibra entre várias casas.", "O downstream é transmitido para todas as casas (broadcast).", "Cada casa tem uma fibra exclusiva até o provedor, sem divisão.", "O upstream é compartilhado com TDMA."], correta: [0, 1, 3],
      explicacao: "Na PON a fibra é dividida passivamente; o provedor (OLT) envia para todos e os ONTs transmitem em fatias de tempo.", ref: "§ 2.5.2" }
  ]
});
