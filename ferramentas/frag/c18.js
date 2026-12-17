//@pt:capitulos
    /* ============================== CAPÍTULO 18 ============================== */
    {
      id: "cap18",
      numero: 18,
      titulo: "Arquitetura de rede WLAN",
      fonte: "HCIA-Datacom V2.0, curso “WLAN Networking Architecture”",
      introducao: "Conceitos básicos (SSID, VAP, BSS, BSSID, ESS), as três arquiteturas de WLAN (WAC + Fit AP, Fat AP e leader AP), o CAPWAP, os modos de rede in-path/off-path e de camada 2/3, o planejamento de VLANs e os cenários de aplicação. Este capítulo não traz comandos CLI.",
      topicos: [
        {
          id: "conceitos",
          titulo: "SSID, VAP, BSS, BSSID e ESS",
          blocos: [
            { tipo: "tabela", titulo: "Conceitos básicos", cabecalho: ["Sigla", "Nome", "O que é"], linhas: [
              ["SSID", "Service set identifier", "Nome que identifica a WLAN na lista de redes; serve para identificar, isolar logicamente, conectar e gerenciar"],
              ["VAP", "Virtual access point", "Entidade virtual no AP; cada VAP tem um SSID. Vários VAPs = <strong>multi-SSID</strong> num só AP"],
              ["BSS", "Basic service set", "Unidade básica da WLAN: a área coberta por um VAP e os STAs ligados a ele (raio típico de 10–15 m)"],
              ["BSSID", "Basic service set identifier", "O <strong>MAC do VAP</strong>; único por BSS"],
              ["ESS", "Extended service set", "Vários BSSs com o <strong>mesmo SSID</strong>, para cobrir áreas maiores sem o usuário perceber a troca"],
              ["ESSID", "Extended service set identifier", "O SSID comum do ESS; na prática, o SSID é o ESSID"]
            ]},
            { tipo: "lista", itens: [
              "Relação VAP ↔ BSS é um para um.",
              "SSID não é BSSID: o BSSID é a “carteira de identidade” (única) e o SSID é o “nome” (pode repetir).",
              "<strong>Roaming</strong>: o STA se move entre APs do mesmo ESS sem interromper o serviço."
            ]},
            { tipo: "alerta", html: "O material define o BSS de duas formas: no texto, “um VAP e os STAs ligados a ele”; na tabela-resumo, “um AP e vários STAs”. As duas descrevem a mesma ideia quando o AP tem um só VAP." },
            { tipo: "prova", itens: [
              "BSSID = MAC do VAP.",
              "ESS = vários BSSs com o mesmo SSID."
            ]}
          ]
        },
        {
          id: "arquiteturas",
          titulo: "As três arquiteturas de WLAN",
          blocos: [
            { tipo: "tabela", titulo: "Visão geral", cabecalho: ["Arquitetura", "Características", "Cenário"], linhas: [
              ["WAC + Fit AP", "O WAC gerencia e configura os APs de forma centralizada; muitas funções; exige equipe mais qualificada", "Empresas médias e grandes"],
              ["Fat AP", "AP trabalha sozinho e é configurado um a um; funções simples, barato", "Casas, lojas pequenas"],
              ["Leader AP", "Um AP trabalha sozinho e gerencia alguns APs, com roaming básico; barato e sem exigir muita qualificação", "Micro e pequenas empresas"]
            ]},
            { tipo: "prova", itens: [
              "Associar cada arquitetura ao seu cenário."
            ]}
          ]
        },
        {
          id: "wac-fit",
          titulo: "WAC + Fit AP, CAPWAP e modos de rede",
          blocos: [
            { tipo: "definicoes", itens: [
              ["WAC", "Controle de acesso, encaminhamento de dados, configuração dos APs, roaming e segurança."],
              ["Fit AP", "Cifra/decifra os pacotes 802.11, faz a camada física 802.11, coleta estatísticas da interface aérea e é gerenciado pelo WAC."],
              ["CAPWAP", "Control And Provisioning of Wireless Access Points (IETF): protocolo de aplicação sobre <strong>UDP</strong> entre WAC e Fit APs. Pacotes de controle na <strong>porta 5246</strong> e de dados na <strong>5247</strong>. Os túneis podem usar cifração <strong>DTLS</strong>."],
              ["Túneis CAPWAP", "Túnel de <strong>controle</strong>: pacotes de gerenciamento. Túnel de <strong>dados</strong>: dados de usuário (no modo de encaminhamento por túnel)."]
            ]},
            { tipo: "lista", titulo: "Vantagens sobre o Fat AP", itens: [
              "Configuração e implantação mais fáceis com muitos APs (canais e potência ajustados automaticamente).",
              "Mais segurança: upgrades e configurações de segurança só no WAC.",
              "Upgrade e expansão fáceis: todos os APs com a mesma versão, atualizados em lote."
            ]},
            { tipo: "tabela", titulo: "In-path x off-path", cabecalho: ["", "In-path", "Off-path"], linhas: [
              ["Posição do WAC", "No caminho; acumula papel de WAC e de switch de agregação", "Ao lado da rede (ligado ao núcleo)"],
              ["Tráfego", "Dados e gerenciamento passam pelo WAC (pode virar gargalo)", "Gerenciamento pelo WAC; dados direto para a rede ou pelo WAC"],
              ["Uso", "Novas WLANs centralizadas pequenas e médias", "Reconstrução de rede ou novos campi grandes e médios"]
            ]},
            { tipo: "tabela", titulo: "Camada 2 x camada 3", cabecalho: ["", "Camada 2", "Camada 3"], linhas: [
              ["WAC e APs", "Mesmo domínio de broadcast", "Redes diferentes; a rede no meio precisa garantir alcance"],
              ["Descoberta do WAC", "Por broadcast", "Configuração extra (ex.: IP do WAC via DHCP)"],
              ["Uso", "Redes pequenas", "WLANs médias e grandes (recomendada em campus grande)"]
            ]},
            { tipo: "lista", titulo: "Combinações", itens: [
              "<strong>Camada 2 in-path</strong>: WAC ligado direto aos APs/switches de acesso; simples; WAC pode ser gargalo. Redes novas pequenas (filiais).",
              "<strong>Camada 3 in-path</strong>: WAC entre agregação e núcleo; APs acham o WAC por DHCP; escala melhor, mas o WAC ainda é gargalo. Empresas pequenas e médias.",
              "<strong>Camada 2 off-path</strong>: WAC ao lado do núcleo, mesmo domínio de broadcast; no encaminhamento direto o tráfego não passa pelo WAC. Poucas mudanças na rede existente.",
              "<strong>Camada 3 off-path</strong>: como a anterior, mas em domínios diferentes; para empresas e campi grandes e médios e reconstrução de WLAN."
            ]},
            { tipo: "definicoes", itens: [
              ["VLAN de gerenciamento", "Leva os pacotes dos túneis CAPWAP (gerenciamento e dados encaminhados pelo túnel)."],
              ["VLAN de serviço", "Leva os dados de serviço. Recomenda-se que seja diferente da de gerenciamento e mapeada aos SSIDs."]
            ]},
            { tipo: "tabela", titulo: "Mapeamento SSID : VLAN", cabecalho: ["Relação", "Quando usar"], linhas: [
              ["1:1", "Um só SSID e a mesma política de encaminhamento em todas as áreas"],
              ["1:N", "Um só SSID, mas políticas diferentes por área (uma VLAN por área)"],
              ["N:1", "Um SSID por área (o usuário sabe onde está), mesma política"],
              ["N:M", "Um SSID por área e políticas diferentes"]
            ]},
            { tipo: "prova", itens: [
              "CAPWAP: UDP 5246 (controle) e 5247 (dados), DTLS opcional.",
              "In-path: WAC no caminho dos dados; off-path: ao lado.",
              "Camada 3 recomendada para campus grande."
            ]}
          ]
        },
        {
          id: "fat-leader",
          titulo: "Fat AP e leader AP",
          blocos: [
            { tipo: "texto", html: "O <strong>Fat AP</strong> (arquitetura autônoma) faz sozinho o acesso dos usuários, a cifração e o encaminhamento, sem WAC. É fácil e barato para casas e lojas, mas difícil de gerenciar em quantidade: <strong>não é recomendado para empresas</strong>." },
            { tipo: "tabela", titulo: "Modos do Fat AP", cabecalho: ["Modo", "Como funciona", "Quando usar"], linhas: [
              ["Bridge", "Um roteador é o gateway da WLAN; o uplink do AP deixa passar a VLAN de serviço", "Usuários com e sem fio na mesma VLAN, rede e gateway"],
              ["Gateway", "O Fat AP é o gateway da WLAN (com roteador à frente ou ele mesmo como saída com IP público e NAT)", "VLANs separadas para com e sem fio, ou AP como saída para a Internet"]
            ]},
            { tipo: "texto", html: "No <strong>leader AP</strong>, um AP trabalha em modo Fat (o leader) e os demais em Fit, normalmente na mesma rede de camada 2. Como um WAC, o leader usa <strong>CAPWAP</strong> para configurar os Fit APs: basta configurar o leader. Não precisa de WAC, tem certa escalabilidade e segurança, suporta <strong>roaming</strong> e o gerenciamento de Fit APs <strong>não depende de licença</strong> (mas gerencia menos APs que um WAC)." },
            { tipo: "lista", titulo: "Endereços dos APs na rede leader AP", itens: [
              "Servidor DHCP externo (leader e Fit APs na mesma VLAN para a descoberta por broadcast CAPWAP).",
              "Servidor DHCP embutido no leader AP.",
              "IPs estáticos (recomendado mesma VLAN)."
            ]},
            { tipo: "tabela", titulo: "Modos do leader AP", cabecalho: ["Modo", "Como funciona", "Observação"], linhas: [
              ["Bridge (recomendado)", "Gateway independente faz DHCP para STAs e APs; encaminhamento direto", "Menos carga no leader, que gerencia mais Fit APs"],
              ["Gateway", "O leader é o gateway: NAT para a Internet e DHCP para APs e STAs; tráfego pelos túneis CAPWAP até o leader", "Mais simples, mas o leader fica carregado e pode virar gargalo"]
            ]},
            { tipo: "prova", itens: [
              "Leader AP = um AP Fat gerenciando Fit APs por CAPWAP, sem WAC.",
              "Fat AP não é recomendado para empresas."
            ]}
          ]
        },
        {
          id: "cenarios",
          titulo: "Cenários de aplicação",
          blocos: [
            { tipo: "tabela", titulo: "Escolha da arquitetura", cabecalho: ["Cenário", "Solução", "Detalhes"], linhas: [
              ["Micro e pequenas empresas, lojas pequenas", "Fat AP único", "AP é gateway e saída; poucos STAs; sem roaming"],
              ["Pequenas empresas (lojas de experiência, logística)", "Leader AP", "Vários APs num switch, gerência centralizada, roaming; switch atende câmeras e impressoras; gateway independente se houver necessidades especiais"],
              ["Pequenas e médias empresas com filiais", "WAC + Fit AP", "WAC e servidor de autenticação na matriz gerenciam todos os APs; filiais usam encaminhamento local"],
              ["Grandes e médias empresas com filiais", "WAC + Fit AP", "WACs na matriz e nas filiais; servidor de autenticação em geral só na matriz"]
            ]},
            { tipo: "prova", itens: [
              "Vantagens do WAC + Fit AP sobre o Fat AP (quiz): configuração mais fácil com muitos APs, upgrade em lote, mais segurança e roaming."
            ]}
          ]
        }
      ]
    },
//@en:capitulos
    /* ============================== CHAPTER 18 ============================== */
    {
      id: "cap18",
      numero: 18,
      titulo: "WLAN networking architecture",
      fonte: "HCIA-Datacom V2.0, course “WLAN Networking Architecture”",
      introducao: "Basic concepts (SSID, VAP, BSS, BSSID, ESS), the three WLAN architectures (WAC + Fit AP, Fat AP and leader AP), CAPWAP, in-path/off-path and Layer 2/3 networking modes, VLAN planning and application scenarios. This chapter has no CLI commands.",
      topicos: [
        {
          id: "conceitos",
          titulo: "SSID, VAP, BSS, BSSID and ESS",
          blocos: [
            { tipo: "tabela", titulo: "Basic concepts", cabecalho: ["Acronym", "Name", "What it is"], linhas: [
              ["SSID", "Service set identifier", "The name that identifies the WLAN in the network list; used to identify, logically isolate, connect and manage"],
              ["VAP", "Virtual access point", "A virtual entity on the AP; each VAP has one SSID. Several VAPs = <strong>multi-SSID</strong> on a single AP"],
              ["BSS", "Basic service set", "The basic WLAN unit: the area covered by a VAP and the STAs attached to it (typical radius 10–15 m)"],
              ["BSSID", "Basic service set identifier", "The <strong>VAP's MAC address</strong>; unique per BSS"],
              ["ESS", "Extended service set", "Several BSSs with the <strong>same SSID</strong>, to cover larger areas without the user noticing the change"],
              ["ESSID", "Extended service set identifier", "The ESS's common SSID; in practice, the SSID is the ESSID"]
            ]},
            { tipo: "lista", itens: [
              "The VAP ↔ BSS relationship is one-to-one.",
              "SSID is not BSSID: the BSSID is the “ID card” (unique) and the SSID is the “name” (it can repeat).",
              "<strong>Roaming</strong>: the STA moves between APs of the same ESS without interrupting service."
            ]},
            { tipo: "alerta", html: "The material defines the BSS in two ways: in the text, “a VAP and the STAs attached to it”; in the summary table, “an AP and multiple STAs”. Both describe the same idea when the AP has a single VAP." },
            { tipo: "prova", itens: [
              "BSSID = the VAP's MAC.",
              "ESS = several BSSs with the same SSID."
            ]}
          ]
        },
        {
          id: "arquiteturas",
          titulo: "The three WLAN architectures",
          blocos: [
            { tipo: "tabela", titulo: "Overview", cabecalho: ["Architecture", "Characteristics", "Scenario"], linhas: [
              ["WAC + Fit AP", "The WAC centrally manages and configures the APs; many functions; needs a more skilled team", "Medium and large enterprises"],
              ["Fat AP", "The AP works alone and is configured one by one; simple functions, cheap", "Homes, small stores"],
              ["Leader AP", "One AP works alone and manages a few APs, with basic roaming; cheap and does not need much skill", "Micro and small enterprises"]
            ]},
            { tipo: "prova", itens: [
              "Match each architecture to its scenario."
            ]}
          ]
        },
        {
          id: "wac-fit",
          titulo: "WAC + Fit AP, CAPWAP and networking modes",
          blocos: [
            { tipo: "definicoes", itens: [
              ["WAC", "Access control, data forwarding, AP configuration, roaming and security."],
              ["Fit AP", "Encrypts/decrypts 802.11 packets, provides the 802.11 physical layer, collects air interface statistics and is managed by the WAC."],
              ["CAPWAP", "Control And Provisioning of Wireless Access Points (IETF): application protocol over <strong>UDP</strong> between WAC and Fit APs. Control packets on <strong>port 5246</strong> and data on <strong>5247</strong>. Tunnels can use <strong>DTLS</strong> encryption."],
              ["CAPWAP tunnels", "<strong>Control</strong> tunnel: management packets. <strong>Data</strong> tunnel: user data (in tunnel forwarding mode)."]
            ]},
            { tipo: "lista", titulo: "Advantages over Fat AP", itens: [
              "Easier configuration and deployment with many APs (channels and power adjusted automatically).",
              "More security: upgrades and security settings only on the WAC.",
              "Easy upgrade and expansion: all APs on the same version, upgraded in batch."
            ]},
            { tipo: "tabela", titulo: "In-path vs. off-path", cabecalho: ["", "In-path", "Off-path"], linhas: [
              ["WAC position", "On the path; acts as both WAC and aggregation switch", "Beside the network (attached to the core)"],
              ["Traffic", "Data and management go through the WAC (it can become a bottleneck)", "Management through the WAC; data straight to the network or through the WAC"],
              ["Use", "New small and medium centralized WLANs", "Network reconstruction or new large and medium campuses"]
            ]},
            { tipo: "tabela", titulo: "Layer 2 vs. Layer 3", cabecalho: ["", "Layer 2", "Layer 3"], linhas: [
              ["WAC and APs", "Same broadcast domain", "Different networks; the network in between must ensure reachability"],
              ["WAC discovery", "By broadcast", "Extra configuration (e.g. WAC IP via DHCP)"],
              ["Use", "Small networks", "Medium and large WLANs (recommended on a large campus)"]
            ]},
            { tipo: "lista", titulo: "Combinations", itens: [
              "<strong>Layer 2 in-path</strong>: WAC connected directly to APs/access switches; simple; the WAC can be a bottleneck. New small networks (branches).",
              "<strong>Layer 3 in-path</strong>: WAC between aggregation and core; APs find the WAC through DHCP; scales better, but the WAC is still a bottleneck. Small and medium enterprises.",
              "<strong>Layer 2 off-path</strong>: WAC beside the core, same broadcast domain; with direct forwarding the traffic does not pass through the WAC. Few changes to the existing network.",
              "<strong>Layer 3 off-path</strong>: like the previous one, but in different domains; for large and medium enterprises and campuses and WLAN reconstruction."
            ]},
            { tipo: "definicoes", itens: [
              ["Management VLAN", "Carries the CAPWAP tunnel packets (management and data forwarded through the tunnel)."],
              ["Service VLAN", "Carries the service data. It should differ from the management VLAN and be mapped to the SSIDs."]
            ]},
            { tipo: "tabela", titulo: "SSID : VLAN mapping", cabecalho: ["Relationship", "When to use"], linhas: [
              ["1:1", "A single SSID and the same forwarding policy in all areas"],
              ["1:N", "A single SSID, but different policies per area (one VLAN per area)"],
              ["N:1", "One SSID per area (users know where they are), same policy"],
              ["N:M", "One SSID per area and different policies"]
            ]},
            { tipo: "prova", itens: [
              "CAPWAP: UDP 5246 (control) and 5247 (data), optional DTLS.",
              "In-path: WAC on the data path; off-path: beside it.",
              "Layer 3 recommended for a large campus."
            ]}
          ]
        },
        {
          id: "fat-leader",
          titulo: "Fat AP and leader AP",
          blocos: [
            { tipo: "texto", html: "A <strong>Fat AP</strong> (autonomous architecture) handles user access, encryption and forwarding on its own, with no WAC. It is easy and cheap for homes and stores, but hard to manage in numbers: <strong>not recommended for enterprises</strong>." },
            { tipo: "tabela", titulo: "Fat AP modes", cabecalho: ["Mode", "How it works", "When to use"], linhas: [
              ["Bridge", "A router is the WLAN gateway; the AP's uplink lets the service VLAN through", "Wired and wireless users in the same VLAN, network and gateway"],
              ["Gateway", "The Fat AP is the WLAN gateway (with a router in front, or itself as the egress with a public IP and NAT)", "Separate VLANs for wired and wireless, or the AP as the Internet egress"]
            ]},
            { tipo: "texto", html: "In <strong>leader AP</strong> networking, one AP works in Fat mode (the leader) and the others in Fit mode, usually on the same Layer 2 network. Like a WAC, the leader uses <strong>CAPWAP</strong> to configure the Fit APs: you only configure the leader. It needs no WAC, has some scalability and security, supports <strong>roaming</strong>, and Fit AP management is <strong>not license-controlled</strong> (but it manages fewer APs than a WAC)." },
            { tipo: "lista", titulo: "AP addressing in leader AP networking", itens: [
              "External DHCP server (leader and Fit APs in the same VLAN for CAPWAP broadcast discovery).",
              "DHCP server built into the leader AP.",
              "Static IPs (same VLAN recommended)."
            ]},
            { tipo: "tabela", titulo: "Leader AP modes", cabecalho: ["Mode", "How it works", "Note"], linhas: [
              ["Bridge (recommended)", "An independent gateway provides DHCP to STAs and APs; direct forwarding", "Less load on the leader, which can manage more Fit APs"],
              ["Gateway", "The leader is the gateway: NAT to the Internet and DHCP for APs and STAs; traffic through CAPWAP tunnels to the leader", "Simpler, but the leader is heavily loaded and can become a bottleneck"]
            ]},
            { tipo: "prova", itens: [
              "Leader AP = one Fat AP managing Fit APs through CAPWAP, with no WAC.",
              "Fat AP is not recommended for enterprises."
            ]}
          ]
        },
        {
          id: "cenarios",
          titulo: "Application scenarios",
          blocos: [
            { tipo: "tabela", titulo: "Choosing the architecture", cabecalho: ["Scenario", "Solution", "Details"], linhas: [
              ["Micro and small enterprises, small stores", "Single Fat AP", "The AP is gateway and egress; few STAs; no roaming"],
              ["Small enterprises (experience and logistics stores)", "Leader AP", "Several APs on a switch, centralized management, roaming; the switch serves cameras and printers; independent gateway for special needs"],
              ["Small and medium enterprises with branches", "WAC + Fit AP", "WAC and authentication server at HQ manage all APs; branches use local forwarding"],
              ["Large and medium enterprises with branches", "WAC + Fit AP", "WACs at HQ and branches; authentication server usually only at HQ"]
            ]},
            { tipo: "prova", itens: [
              "Advantages of WAC + Fit AP over Fat AP (quiz): easier configuration with many APs, batch upgrade, more security and roaming."
            ]}
          ]
        }
      ]
    },
//@pt:flashcards
    // Capítulo 18
    { id: "c18-f01", cap: "cap18", topico: "conceitos", frente: "O que é o SSID?", verso: "O nome que identifica a WLAN na lista de redes do STA; serve para identificar, isolar logicamente, conectar e gerenciar a rede." },
    { id: "c18-f02", cap: "cap18", topico: "conceitos", frente: "O que é um VAP?", verso: "Um AP virtual criado no AP físico; cada VAP tem um SSID, permitindo multi-SSID." },
    { id: "c18-f03", cap: "cap18", topico: "conceitos", frente: "O que é o BSSID?", verso: "O endereço MAC do VAP; identifica de forma única cada BSS." },
    { id: "c18-f04", cap: "cap18", topico: "conceitos", frente: "SSID x BSSID?", verso: "O SSID é o nome (pode repetir entre BSSs); o BSSID é o identificador único (MAC do VAP)." },
    { id: "c18-f05", cap: "cap18", topico: "conceitos", frente: "O que é um ESS?", verso: "Vários BSSs com o mesmo SSID, ampliando a cobertura e permitindo roaming. O SSID comum é o ESSID." },
    { id: "c18-f06", cap: "cap18", topico: "conceitos", frente: "Raio típico de cobertura de um BSS?", verso: "10 a 15 metros." },
    { id: "c18-f07", cap: "cap18", topico: "arquiteturas", frente: "Três arquiteturas de WLAN e seus cenários?", verso: "WAC + Fit AP: empresas médias e grandes. Fat AP: casas e lojas pequenas. Leader AP: micro e pequenas empresas." },
    { id: "c18-f08", cap: "cap18", topico: "wac-fit", frente: "Protocolo e portas entre WAC e Fit AP?", verso: "CAPWAP sobre UDP: 5246 para controle e 5247 para dados." },
    { id: "c18-f09", cap: "cap18", topico: "wac-fit", frente: "Tipos de túnel CAPWAP?", verso: "Controle (gerenciamento dos APs) e dados (dados de usuário no modo de encaminhamento por túnel). Podem usar DTLS." },
    { id: "c18-f10", cap: "cap18", topico: "wac-fit", frente: "In-path x off-path?", verso: "In-path: o WAC fica no caminho e todo o tráfego passa por ele. Off-path: o WAC fica ao lado do núcleo e os dados podem ir direto à rede." },
    { id: "c18-f11", cap: "cap18", topico: "wac-fit", frente: "Rede de camada 2 x camada 3 entre WAC e AP?", verso: "Camada 2: mesmo domínio de broadcast, AP acha o WAC por broadcast (redes pequenas). Camada 3: redes diferentes, configuração extra como DHCP (redes grandes)." },
    { id: "c18-f12", cap: "cap18", topico: "wac-fit", frente: "VLAN de gerenciamento x VLAN de serviço?", verso: "Gerenciamento: pacotes dos túneis CAPWAP. Serviço: dados dos usuários. Recomenda-se que sejam diferentes." },
    { id: "c18-f13", cap: "cap18", topico: "wac-fit", frente: "Quando usar SSID:VLAN = 1:N?", verso: "Quando se quer um só SSID para o usuário, mas políticas de encaminhamento diferentes por área." },
    { id: "c18-f14", cap: "cap18", topico: "fat-leader", frente: "Modos bridge e gateway do Fat AP?", verso: "Bridge: o roteador é o gateway; usuários com e sem fio na mesma VLAN. Gateway: o Fat AP é o gateway (pode ser a saída com NAT)." },
    { id: "c18-f15", cap: "cap18", topico: "fat-leader", frente: "Como funciona a rede leader AP?", verso: "Um AP em modo Fat (leader) gerencia os Fit APs por CAPWAP, sem WAC; suporta roaming e não depende de licença." },
    { id: "c18-f16", cap: "cap18", topico: "fat-leader", frente: "Modo recomendado do leader AP e por quê?", verso: "Bridge: um gateway independente faz o DHCP e o encaminhamento é direto, reduzindo a carga do leader." },
    { id: "c18-f17", cap: "cap18", topico: "cenarios", frente: "Arquitetura para grandes empresas com filiais?", verso: "WAC + Fit AP, com WACs na matriz e nas filiais e servidor de autenticação em geral só na matriz." },
//@en:flashcards
    // Chapter 18
    { id: "c18-f01", cap: "cap18", topico: "conceitos", frente: "What is the SSID?", verso: "The name that identifies the WLAN in the STA's network list; used to identify, logically isolate, connect and manage the network." },
    { id: "c18-f02", cap: "cap18", topico: "conceitos", frente: "What is a VAP?", verso: "A virtual AP created on the physical AP; each VAP has one SSID, enabling multi-SSID." },
    { id: "c18-f03", cap: "cap18", topico: "conceitos", frente: "What is the BSSID?", verso: "The VAP's MAC address; it uniquely identifies each BSS." },
    { id: "c18-f04", cap: "cap18", topico: "conceitos", frente: "SSID vs. BSSID?", verso: "The SSID is the name (it can repeat across BSSs); the BSSID is the unique identifier (the VAP's MAC)." },
    { id: "c18-f05", cap: "cap18", topico: "conceitos", frente: "What is an ESS?", verso: "Several BSSs with the same SSID, extending coverage and allowing roaming. The common SSID is the ESSID." },
    { id: "c18-f06", cap: "cap18", topico: "conceitos", frente: "Typical coverage radius of a BSS?", verso: "10 to 15 meters." },
    { id: "c18-f07", cap: "cap18", topico: "arquiteturas", frente: "Three WLAN architectures and their scenarios?", verso: "WAC + Fit AP: medium and large enterprises. Fat AP: homes and small stores. Leader AP: micro and small enterprises." },
    { id: "c18-f08", cap: "cap18", topico: "wac-fit", frente: "Protocol and ports between WAC and Fit AP?", verso: "CAPWAP over UDP: 5246 for control and 5247 for data." },
    { id: "c18-f09", cap: "cap18", topico: "wac-fit", frente: "Types of CAPWAP tunnel?", verso: "Control (AP management) and data (user data in tunnel forwarding mode). They can use DTLS." },
    { id: "c18-f10", cap: "cap18", topico: "wac-fit", frente: "In-path vs. off-path?", verso: "In-path: the WAC is on the path and all traffic goes through it. Off-path: the WAC sits beside the core and data can go straight to the network." },
    { id: "c18-f11", cap: "cap18", topico: "wac-fit", frente: "Layer 2 vs. Layer 3 networking between WAC and AP?", verso: "Layer 2: same broadcast domain, the AP finds the WAC by broadcast (small networks). Layer 3: different networks, extra configuration such as DHCP (large networks)." },
    { id: "c18-f12", cap: "cap18", topico: "wac-fit", frente: "Management VLAN vs. service VLAN?", verso: "Management: CAPWAP tunnel packets. Service: user data. They should be different." },
    { id: "c18-f13", cap: "cap18", topico: "wac-fit", frente: "When to use SSID:VLAN = 1:N?", verso: "When you want a single SSID for users, but different forwarding policies per area." },
    { id: "c18-f14", cap: "cap18", topico: "fat-leader", frente: "Bridge and gateway modes of a Fat AP?", verso: "Bridge: the router is the gateway; wired and wireless users in the same VLAN. Gateway: the Fat AP is the gateway (it can be the egress with NAT)." },
    { id: "c18-f15", cap: "cap18", topico: "fat-leader", frente: "How does leader AP networking work?", verso: "One AP in Fat mode (the leader) manages the Fit APs through CAPWAP, with no WAC; it supports roaming and is not license-controlled." },
    { id: "c18-f16", cap: "cap18", topico: "fat-leader", frente: "Recommended leader AP mode, and why?", verso: "Bridge: an independent gateway does DHCP and forwarding is direct, reducing the leader's load." },
    { id: "c18-f17", cap: "cap18", topico: "cenarios", frente: "Architecture for large enterprises with branches?", verso: "WAC + Fit AP, with WACs at HQ and branches and an authentication server usually only at HQ." },
//@pt:questoes
    // Capítulo 18
    { id: "c18-q01", cap: "cap18", topico: "wac-fit", tipo: "multipla", fonte: "Quiz do material",
      enunciado: "Quais são vantagens da rede WAC + Fit AP em relação à rede Fat AP?",
      opcoes: ["Configuração e implantação mais fáceis com muitos APs", "Upgrade centralizado dos APs em lote", "Mais segurança", "Suporte a roaming"], correta: [0, 1, 2, 3],
      explicacao: "A resposta do material é ABCD: o WAC configura e atualiza todos os APs, concentra a segurança e permite roaming." },
    { id: "c18-q02", cap: "cap18", topico: "conceitos", tipo: "unica", fonte: "Gerada a partir do material",
      enunciado: "Qual identificador corresponde ao endereço MAC do VAP?",
      opcoes: ["SSID", "ESSID", "BSSID", "VLAN ID"], correta: [2],
      explicacao: "O BSSID é o MAC do VAP e identifica de forma única cada BSS. O SSID (ou ESSID) é o nome da rede." },
    { id: "c18-q03", cap: "cap18", topico: "conceitos", tipo: "vf", fonte: "Gerada a partir do material",
      enunciado: "Dois BSSs de APs diferentes que usam o mesmo SSID fazem parte do mesmo ESS.",
      correta: true,
      explicacao: "Verdadeiro. O ESS é formado por vários BSSs com o mesmo SSID, o que dá ao usuário a sensação de uma só WLAN." },
    { id: "c18-q04", cap: "cap18", topico: "wac-fit", tipo: "lacuna", fonte: "Gerada a partir do material",
      enunciado: "Os pacotes de controle do CAPWAP usam a porta UDP ______.",
      correta: ["5246"],
      explicacao: "Controle na 5246 e dados na 5247, ambos sobre UDP." },
    { id: "c18-q05", cap: "cap18", topico: "wac-fit", tipo: "unica", fonte: "Gerada a partir do material",
      enunciado: "Em qual modo de rede todo o tráfego de dados dos APs passa obrigatoriamente pelo WAC, que acumula o papel de switch de agregação?",
      opcoes: ["Off-path", "In-path", "Leader AP", "Fat AP em bridge"], correta: [1],
      explicacao: "No in-path o WAC está no caminho e processa dados e gerenciamento; por isso pode virar gargalo." },
    { id: "c18-q06", cap: "cap18", topico: "wac-fit", tipo: "unica", fonte: "Gerada a partir do material",
      enunciado: "Num campus grande, com APs em vários prédios e o WAC na sala de equipamentos central, qual rede entre WAC e APs é recomendada?",
      opcoes: ["Camada 2", "Camada 3", "Fat AP", "Nenhuma, usa-se leader AP"], correta: [1],
      explicacao: "O material recomenda a rede de camada 3 para WLANs grandes; WAC e APs ficam em redes diferentes e os APs acham o WAC por DHCP ou outro método." },
    { id: "c18-q07", cap: "cap18", topico: "wac-fit", tipo: "unica", fonte: "Gerada a partir do material",
      enunciado: "A empresa quer que o usuário veja um só SSID nas áreas A e B, mas com políticas de encaminhamento diferentes em cada área. Qual mapeamento SSID:VLAN usar?",
      opcoes: ["1:1", "1:N", "N:1", "N:M"], correta: [1],
      explicacao: "Um SSID e uma VLAN por área: 1:N." },
    { id: "c18-q08", cap: "cap18", topico: "fat-leader", tipo: "vf", fonte: "Gerada a partir do material",
      enunciado: "O Fat AP é recomendado para redes de empresas porque é barato e fácil de implantar.",
      correta: false,
      explicacao: "Falso. Sem controle centralizado, os Fat APs são difíceis de gerenciar; o material não os recomenda para empresas." },
    { id: "c18-q09", cap: "cap18", topico: "fat-leader", tipo: "multipla", fonte: "Gerada a partir do material",
      enunciado: "Sobre a rede leader AP, quais afirmações estão corretas?",
      opcoes: ["Um AP trabalha em modo Fat e gerencia os Fit APs", "O leader AP usa CAPWAP, como um WAC", "Suporta roaming", "O gerenciamento de Fit APs exige licença"], correta: [0, 1, 2],
      explicacao: "O gerenciamento de Fit APs pelo leader AP não é controlado por licença; ele só gerencia menos APs que um WAC." },
    { id: "c18-q10", cap: "cap18", topico: "fat-leader", tipo: "lacuna", fonte: "Gerada a partir do material",
      enunciado: "O modo de rede leader AP recomendado, com gateway independente e encaminhamento direto, é o modo ______.",
      correta: ["bridge", "ponte"],
      explicacao: "No modo bridge o leader fica menos carregado e gerencia mais Fit APs; no modo gateway ele pode virar gargalo." },
//@en:questoes
    // Chapter 18
    { id: "c18-q01", cap: "cap18", topico: "wac-fit", tipo: "multipla", fonte: "Material quiz",
      enunciado: "Which of the following are advantages of WAC + Fit AP networking compared with Fat AP networking?",
      opcoes: ["Easier configuration and deployment in multi-AP scenarios", "Centralized batch upgrade for APs", "Higher security", "Support for roaming features"], correta: [0, 1, 2, 3],
      explicacao: "The material's answer is ABCD: the WAC configures and upgrades all APs, centralizes security and enables roaming." },
    { id: "c18-q02", cap: "cap18", topico: "conceitos", tipo: "unica", fonte: "Generated from the material",
      enunciado: "Which identifier corresponds to the VAP's MAC address?",
      opcoes: ["SSID", "ESSID", "BSSID", "VLAN ID"], correta: [2],
      explicacao: "The BSSID is the VAP's MAC and uniquely identifies each BSS. The SSID (or ESSID) is the network name." },
    { id: "c18-q03", cap: "cap18", topico: "conceitos", tipo: "vf", fonte: "Generated from the material",
      enunciado: "Two BSSs on different APs using the same SSID belong to the same ESS.",
      correta: true,
      explicacao: "True. An ESS is made of several BSSs with the same SSID, which gives users the feeling of a single WLAN." },
    { id: "c18-q04", cap: "cap18", topico: "wac-fit", tipo: "lacuna", fonte: "Generated from the material",
      enunciado: "CAPWAP control packets use UDP port ______.",
      correta: ["5246"],
      explicacao: "Control on 5246 and data on 5247, both over UDP." },
    { id: "c18-q05", cap: "cap18", topico: "wac-fit", tipo: "unica", fonte: "Generated from the material",
      enunciado: "In which networking mode must all AP data traffic go through the WAC, which also acts as the aggregation switch?",
      opcoes: ["Off-path", "In-path", "Leader AP", "Fat AP in bridge mode"], correta: [1],
      explicacao: "In in-path mode the WAC is on the path and processes both data and management; that is why it can become a bottleneck." },
    { id: "c18-q06", cap: "cap18", topico: "wac-fit", tipo: "unica", fonte: "Generated from the material",
      enunciado: "On a large campus, with APs in several buildings and the WAC in the central equipment room, which WAC–AP networking is recommended?",
      opcoes: ["Layer 2", "Layer 3", "Fat AP", "None, leader AP is used"], correta: [1],
      explicacao: "The material recommends Layer 3 networking for large WLANs; WAC and APs are on different networks and the APs find the WAC through DHCP or another method." },
    { id: "c18-q07", cap: "cap18", topico: "wac-fit", tipo: "unica", fonte: "Generated from the material",
      enunciado: "The company wants users to see a single SSID in areas A and B, but with different forwarding policies in each area. Which SSID:VLAN mapping should be used?",
      opcoes: ["1:1", "1:N", "N:1", "N:M"], correta: [1],
      explicacao: "One SSID and one VLAN per area: 1:N." },
    { id: "c18-q08", cap: "cap18", topico: "fat-leader", tipo: "vf", fonte: "Generated from the material",
      enunciado: "Fat AP is recommended for enterprise networks because it is cheap and easy to deploy.",
      correta: false,
      explicacao: "False. Without centralized control, Fat APs are hard to manage; the material does not recommend them for enterprises." },
    { id: "c18-q09", cap: "cap18", topico: "fat-leader", tipo: "multipla", fonte: "Generated from the material",
      enunciado: "About leader AP networking, which statements are correct?",
      opcoes: ["One AP works in Fat mode and manages the Fit APs", "The leader AP uses CAPWAP, like a WAC", "It supports roaming", "Managing Fit APs requires a license"], correta: [0, 1, 2],
      explicacao: "Fit AP management by the leader AP is not license-controlled; it just manages fewer APs than a WAC." },
    { id: "c18-q10", cap: "cap18", topico: "fat-leader", tipo: "lacuna", fonte: "Generated from the material",
      enunciado: "The recommended leader AP mode, with an independent gateway and direct forwarding, is ______ mode.",
      correta: ["bridge"],
      explicacao: "In bridge mode the leader is less loaded and manages more Fit APs; in gateway mode it can become a bottleneck." },
//@pt:glossario
    { termo: "SSID", nome: "Service Set Identifier", definicao: "Nome que identifica a WLAN; um por VAP.", cap: "cap18" },
    { termo: "VAP", nome: "Virtual Access Point", definicao: "AP virtual criado no AP físico; vários VAPs permitem multi-SSID.", cap: "cap18" },
    { termo: "BSS / BSSID", nome: "Basic Service Set / BSS Identifier", definicao: "BSS: área de um VAP com seus STAs. BSSID: MAC do VAP, único por BSS.", cap: "cap18" },
    { termo: "ESS / ESSID", nome: "Extended Service Set / ESS Identifier", definicao: "Vários BSSs com o mesmo SSID (o ESSID), permitindo cobertura contínua e roaming.", cap: "cap18" },
    { termo: "CAPWAP", nome: "Control And Provisioning of Wireless Access Points", definicao: "Protocolo da IETF sobre UDP (5246 controle, 5247 dados) para o WAC gerenciar os Fit APs.", cap: "cap18" },
    { termo: "Leader AP", nome: "Leader AP", definicao: "AP em modo Fat que gerencia Fit APs por CAPWAP, sem WAC; para micro e pequenas empresas.", cap: "cap18" },
    { termo: "STA", nome: "Station", definicao: "Terminal sem fio (celular, notebook) que se associa a um SSID.", cap: "cap18" },
//@en:glossario
    { termo: "SSID", nome: "Service Set Identifier", definicao: "The name that identifies the WLAN; one per VAP.", cap: "cap18" },
    { termo: "VAP", nome: "Virtual Access Point", definicao: "A virtual AP created on the physical AP; several VAPs allow multi-SSID.", cap: "cap18" },
    { termo: "BSS / BSSID", nome: "Basic Service Set / BSS Identifier", definicao: "BSS: the area of a VAP with its STAs. BSSID: the VAP's MAC, unique per BSS.", cap: "cap18" },
    { termo: "ESS / ESSID", nome: "Extended Service Set / ESS Identifier", definicao: "Several BSSs with the same SSID (the ESSID), allowing continuous coverage and roaming.", cap: "cap18" },
    { termo: "CAPWAP", nome: "Control And Provisioning of Wireless Access Points", definicao: "IETF protocol over UDP (5246 control, 5247 data) for the WAC to manage Fit APs.", cap: "cap18" },
    { termo: "Leader AP", nome: "Leader AP", definicao: "An AP in Fat mode that manages Fit APs through CAPWAP, with no WAC; for micro and small enterprises.", cap: "cap18" },
    { termo: "STA", nome: "Station", definicao: "Wireless terminal (phone, laptop) that associates with an SSID.", cap: "cap18" },
//@pt:comparacoes
    { titulo: "WAC + Fit AP x Fat AP x Leader AP", cap: "cap18", cabecalho: ["", "WAC + Fit AP", "Fat AP", "Leader AP"], linhas: [
      ["Gerência", "Centralizada no WAC (CAPWAP)", "Cada AP sozinho", "Leader AP gerencia Fit APs (CAPWAP)"],
      ["Custo", "Maior", "Baixo", "Baixo (sem WAC)"],
      ["Roaming", "Sim", "Não", "Sim"],
      ["Cenário", "Empresas médias e grandes", "Casas e lojas pequenas", "Micro e pequenas empresas"]
    ]},
//@en:comparacoes
    { titulo: "WAC + Fit AP vs. Fat AP vs. Leader AP", cap: "cap18", cabecalho: ["", "WAC + Fit AP", "Fat AP", "Leader AP"], linhas: [
      ["Management", "Centralized on the WAC (CAPWAP)", "Each AP on its own", "Leader AP manages Fit APs (CAPWAP)"],
      ["Cost", "Higher", "Low", "Low (no WAC)"],
      ["Roaming", "Yes", "No", "Yes"],
      ["Scenario", "Medium and large enterprises", "Homes and small stores", "Micro and small enterprises"]
    ]},
