//@pt:capitulos
    /* ============================== CAPÍTULO 23 ============================== */
    {
      id: "cap23",
      numero: 23,
      titulo: "Solução típica de rede de campus",
      fonte: "HCIA-Datacom V2.0, curso “Typical Campus Networking Solution”",
      introducao: "O que é uma rede de campus, suas camadas e zonas, portes (pequena, média e grande), protocolos por camada, o ciclo de vida do projeto e o exemplo completo de planejamento de um campus pequeno (topologia, VLANs, IPs, rotas, WLAN, confiabilidade, segurança e O&M), implantação, operação e otimização.",
      topicos: [
        {
          id: "conceito",
          titulo: "Rede de campus: definição, camadas e zonas",
          blocos: [
            { tipo: "texto", html: "Uma <strong>rede de campus</strong> é uma LAN que liga pessoas e coisas dentro de uma área definida, normalmente administrada por <strong>uma única entidade</strong> (com várias entidades, cada parte é um campus). Vai de um SOHO a universidades e shoppings, chegando a alguns km²; acima disso já é MAN e usa tecnologias de MAN/WAN. Tecnologias típicas: Ethernet (IEEE 802.3) e Wi-Fi (IEEE 802.11)." },
            { tipo: "tabela", titulo: "Camadas e zonas", cabecalho: ["Camada / zona", "Função"], linhas: [
              ["Acesso", "Borda do campus; liga os usuários finais"],
              ["Agregação", "Camada do meio: agrega/comuta dados e oferece funções como roteamento e segurança"],
              ["Núcleo", "Backbone: liga as partes do campus (DC, gerência, saída)"],
              ["Saída (egress)", "Fronteira com a rede externa; firewalls, IPS e anti-DDoS"],
              ["Data center", "Servidores e aplicações para usuários internos e externos"],
              ["Gerência", "Controlador SDN, WAC, eLog (servidor de logs)"]
            ]},
            { tipo: "tabela", titulo: "Princípios de projeto", cabecalho: ["Hierárquico", "Modular"], linhas: [
              ["Gerência e localização de falhas mais simples (cada camada tem função clara)", "Isolamento: um problema fica restrito ao módulo"],
              ["Escalabilidade previsível (cada camada cresce sozinha)", "Políticas (segurança, ACL, rotas) aplicadas nas fronteiras dos módulos"],
              ["Tráfego acesso → agregação → núcleo → destino, controlado na agregação e no núcleo", "Cada módulo evolui no seu ritmo"]
            ]},
            { tipo: "prova", itens: [
              "Projeto hierárquico e modular.",
              "Zona de saída concentra firewall, IPS e anti-DDoS."
            ]}
          ]
        },
        {
          id: "porte",
          titulo: "Portes de campus e protocolos",
          blocos: [
            { tipo: "tabela", titulo: "Pequena, média e grande", cabecalho: ["", "Pequena", "Média", "Grande"], linhas: [
              ["Usuários finais", "&lt; 200", "200 a 2000", "&gt; 2000"],
              ["Elementos de rede (NEs)", "&lt; 25", "25 a 100", "&gt; 100"],
              ["Estrutura", "Um site, sem hierarquia", "Modular por função, em geral 3 camadas (núcleo, agregação, acesso); a mais usada", "Vários prédios ou campi ligados por WAN; muitas camadas e módulos; VPN para quem viaja"],
              ["Exemplo do material", "Cafeteria de uma rede", "Empresa de comércio exterior", "Grande empresa"]
            ]},
            { tipo: "tabela", titulo: "Protocolos por camada", cabecalho: ["Camada / zona", "Protocolos e tecnologias"], linhas: [
              ["Saída", "NAT, OSPF, rotas estáticas..."],
              ["Gerência e O&amp;M", "SSH, SNMP, NETCONF"],
              ["Núcleo", "OSPF, rotas estáticas, ACL, AAA..."],
              ["Agregação", "Agregação de links, spanning tree, OSPF, rotas estáticas, DHCP..."],
              ["Acesso", "Agregação de links, spanning tree, VLAN..."]
            ]},
            { tipo: "prova", itens: [
              "Limites: pequena &lt; 200 usuários e &lt; 25 NEs; grande &gt; 2000 usuários e &gt; 100 NEs."
            ]}
          ]
        },
        {
          id: "ciclo",
          titulo: "Ciclo de vida do projeto",
          blocos: [
            { tipo: "tabela", titulo: "As quatro fases", cabecalho: ["Fase", "Atividades"], linhas: [
              ["1. Planejamento e projeto", "Escolha de modelos, topologia física e lógica, tecnologias e protocolos"],
              ["2. Implantação e implementação", "Instalação, comissionamento, comissionamento conjunto, cutover"],
              ["3. O&amp;M", "Manutenção de rotina, gerência centralizada e monitoramento, troubleshooting"],
              ["4. Otimização", "Mais segurança, backup de software e configuração, upgrade, melhor experiência do usuário"]
            ]},
            { tipo: "lista", titulo: "Requisitos do exemplo (empresa com cerca de 200 funcionários)", itens: [
              "Atender aos serviços atuais.",
              "Topologia simples e fácil de manter.",
              "Rede cabeada para funcionários e Wi-Fi para visitantes.",
              "Gerência de tráfego simples.",
              "Algum nível de segurança."
            ]},
            { tipo: "prova", itens: [
              "Ciclo (quiz): planejamento e projeto → implantação e implementação → O&amp;M → otimização."
            ]}
          ]
        },
        {
          id: "planejamento",
          titulo: "Planejamento de um campus pequeno",
          blocos: [
            { tipo: "texto", html: "O projeto cobre <strong>solução de rede</strong> (arquitetura e topologia física), <strong>projeto da rede</strong> (serviços básicos, WLAN, confiabilidade e proteção contra loop), <strong>segurança</strong> (saída, intranet, gerência) e <strong>O&amp;M</strong>. Campus pequeno ou filial: uma camada (acesso) ou duas (núcleo + acesso); médio ou grande: três camadas." },
            { tipo: "lista", titulo: "Topologia escolhida (duas camadas + zona de saída)", itens: [
              "<strong>R1</strong> (NetEngine AR): saída para a Internet, com segurança do tráfego.",
              "<strong>Core-S1</strong> (CloudEngine S): núcleo e gateway de serviços com e sem fio.",
              "<strong>Acc-S1 a Acc-S4</strong> (CloudEngine S): acesso de 100 Mbit/s para PCs, impressoras e visitantes.",
              "<strong>WAC1 + AP1</strong> (AirEngine): WLAN em WAC + Fit AP.",
              "Nomes de dispositivos padronizados, fáceis de lembrar e escaláveis (Acc = access)."
            ]},
            { tipo: "tabela", titulo: "VLANs", cabecalho: ["Tipo", "Faixa", "VLAN", "Uso"], linhas: [
              ["Gerência", "2 a 9", "2", "Gerência dos switches de camada 2"],
              ["Gerência", "2 a 9", "3", "Gerência da WLAN (CAPWAP)"],
              ["Interconexão", "10 a 99", "10", "Core-S1 ↔ R1"],
              ["Interconexão", "10 a 99", "11", "Core-S1 ↔ WAC1"],
              ["Serviço", "100 a 199", "100", "Visitantes (VLAN de serviço da WLAN)"],
              ["Serviço", "100 a 199", "101", "P&amp;D"],
              ["Serviço", "100 a 199", "102", "Marketing"],
              ["Serviço", "100 a 199", "103", "Administrativo"]
            ]},
            { tipo: "alerta", html: "A tabela de VLANs do material ficou desalinhada: a linha dos visitantes aparece sem número e a VLAN 100 parece ser do P&amp;D (101 marketing, 102 administrativo). Já o plano de IP (192.168.100.0/24 = visitantes, 101 = P&amp;D, 102 = marketing, 103 = administrativo) e o plano da WLAN (VLAN de serviço 100) indicam <strong>VLAN 100 = visitantes</strong>. A tabela acima segue os planos de IP e de WLAN." },
            { tipo: "tabela", titulo: "Endereços IP", cabecalho: ["Rede", "Gateway", "Uso", "Atribuição"], linhas: [
              ["192.168.2.0/24", "192.168.2.254", "Gerência dos switches de camada 2", "Estática"],
              ["192.168.3.0/24", "192.168.3.254", "Gerência da WLAN (Fit APs)", "DHCP (Core-S1)"],
              ["192.168.10.0/30", "—", "Interconexão Core-S1 ↔ R1", "Estática"],
              ["192.168.11.0/30", "—", "Interconexão Core-S1 ↔ WAC1; IP do WAC1 é a origem do CAPWAP", "Estática"],
              ["1.2.3.1/30 (R1) e 1.2.3.2/30", "—", "IP público dado pela operadora", "Estática"],
              ["192.168.100–103.0/24", ".254", "Visitantes, P&amp;D, marketing e administrativo", "DHCP (Core-S1); IPs fixos para servidores e impressoras"]
            ]},
            { tipo: "lista", titulo: "Boas práticas de endereçamento", itens: [
              "Gateways com o mesmo último octeto (.254 ou .1).",
              "Redes de serviço bem separadas, contíguas e agregáveis; máscara /24 recomendada.",
              "Interconexão com máscara /30, e o núcleo com o menor endereço de host.",
              "Switches de camada 2 usam o IP da VLANIF de gerência, todos na mesma rede.",
              "IP estático para servidores e terminais especiais (relógio de ponto, servidor de impressão, câmeras); DHCP para PCs e telefones IP; WAN estática, por DHCP ou PPPoE (vem da operadora)."
            ]},
            { tipo: "lista", titulo: "Rotas, WLAN e confiabilidade", itens: [
              "Dentro do campus: <strong>OSPF área 0</strong> entre Core-S1, WAC1 e R1. Na saída: <strong>rota padrão estática</strong> em R1.",
              "WLAN em <strong>camada 3 off-path</strong> com <strong>encaminhamento direto</strong>; Core-S1 é o DHCP de APs e STAs.",
              "Plano da WLAN: gerência VLAN 3 (192.168.3.0/24), serviço VLAN 100 (192.168.100.0/24), origem do WAC VLANIF 11, domínio default (CN), SSID/segurança/VAP WLAN-Guest (WPA-WPA2+PSK+AES, senha WLAN@Guest123), grupo ap-group1.",
              "Também é preciso planejar cobertura (interferência entre APs vizinhos), capacidade (número de APs) e instalação dos APs.",
              "Confiabilidade: <strong>Eth-Trunk</strong> entre switches de acesso e o nível de cima; stack/CSS não é usado neste exemplo.",
              "Proteção contra loop por erro de cabeamento: <strong>spanning tree</strong>, com Core-S1 como <strong>ponte raiz</strong>."
            ]},
            { tipo: "alerta", html: "Outra divergência do material: o plano de IP põe a interconexão Core-S1 ↔ WAC1 em <strong>192.168.11.0/30</strong>, mas o plano da WLAN escreve a origem do WAC como <strong>VLANIF 11, 192.168.11.2/24</strong>. Pela regra de interconexão do próprio material, use /30. O texto de confiabilidade também fala em “switches de agregação”, embora o exemplo tenha só duas camadas (o nível de cima do acesso é o Core-S1)." },
            { tipo: "tabela", titulo: "Segurança", cabecalho: ["Área", "Medida"], linhas: [
              ["Saída", "Departamentos se falam, mas não vão à Internet; visitantes vão à Internet, mas não à rede interna: política de tráfego para isolar e NAT para controlar a saída"],
              ["Intranet", "<strong>DHCP snooping</strong> nos switches de acesso contra roteadores domésticos com DHCP ligados por funcionários"],
              ["Gerência", "ACL para limitar login por Telnet ou web; <strong>SNMPv3</strong> para gerência centralizada"]
            ]},
            { tipo: "texto", html: "<strong>O&amp;M</strong>: com acesso ao IP do dispositivo, gerência por Telnet, SSH ou web; com muitos dispositivos, software de gerência baseado em SNMP; para O&amp;M inteligente, o iMaster NCE (SNMP, NETCONF, telemetria)." },
            { tipo: "prova", itens: [
              "Função do IP de gerência (quiz): permitir que o administrador gerencie os dispositivos.",
              "DHCP snooping evita servidores DHCP não autorizados."
            ]}
          ]
        },
        {
          id: "implantacao",
          titulo: "Implantação, comissionamento, O&M e otimização",
          blocos: [
            { tipo: "lista", titulo: "Processo de implantação", ordenada: true, itens: [
              "Formulação da solução.",
              "Instalação dos dispositivos.",
              "Comissionamento da rede.",
              "Cutover.",
              "Treinamento de passagem para a manutenção.",
              "Aceitação do projeto."
            ]},
            { tipo: "tabela", titulo: "Solução de configuração", cabecalho: ["Item", "O que configurar"], linhas: [
              ["Confiabilidade", "Eth-Trunk se houver links redundantes, com descrição nas interfaces"],
              ["Proteção contra loop", "STP em todos os switches, núcleo como ponte raiz"],
              ["VLAN", "Atribuição por interface"],
              ["IP", "Terminais e APs por DHCP; dispositivos com IP estático"],
              ["Rotas", "OSPF em Core-S1, WAC1 e R1"],
              ["WLAN", "Conforme o plano da WLAN"],
              ["Monitoramento de tráfego", "ACL avançada negando tráfego da rede X para a Y e permitindo o resto, aplicada por traffic policy na interface"],
              ["NAT na saída", "Política de NAT que só deixa a rede X ir para a Internet, com NAT habilitado na interface de saída"],
              ["DHCP", "DHCP snooping em todos os switches de acesso, uplinks como interfaces confiáveis"],
              ["Gerência", "ACL básica permitindo só o IP do administrador"],
              ["O&amp;M", "Gerência remota por STelnet com autenticação AAA"]
            ]},
            { tipo: "tabela", titulo: "Comissionamento", cabecalho: ["Teste", "O que verificar"], linhas: [
              ["Conectividade", "Links, camada 2 e camada 3"],
              ["Confiabilidade", "Proteção contra loop, troca de caminho, hot standby"],
              ["Desempenho de serviço", "Tráfego de serviço e controle de acesso"]
            ]},
            { tipo: "lista", itens: [
              "<strong>O&amp;M</strong>: manutenção de rotina (ambiente, informações, desempenho, erros, perdas, alarmes), gerência de configuração (mudanças padronizadas, backup, upgrade) e troubleshooting em ciclo fechado com análise de causa raiz.",
              "<strong>Otimização</strong>: desempenho (banda, atraso, jitter, perdas), ajuste de recursos (expansão de banda, balanceamento, QoS por prioridade) e experiência do usuário (detecção proativa, prioridade para VIPs).",
              "A tendência é usar plataformas de gerência, scripts de automação e ferramentas de análise inteligente e IA."
            ]},
            { tipo: "prova", itens: [
              "Três testes do comissionamento: conectividade, confiabilidade e desempenho de serviço.",
              "STP com o núcleo como raiz; DHCP snooping com uplinks confiáveis."
            ]}
          ]
        }
      ]
    },
//@en:capitulos
    /* ============================== CHAPTER 23 ============================== */
    {
      id: "cap23",
      numero: 23,
      titulo: "Typical campus networking solution",
      fonte: "HCIA-Datacom V2.0, course “Typical Campus Networking Solution”",
      introducao: "What a campus network is, its layers and zones, sizes (small, midsize and large), protocols per layer, the project lifecycle and the complete planning example of a small campus (topology, VLANs, IPs, routes, WLAN, reliability, security and O&M), deployment, operation and optimization.",
      topicos: [
        {
          id: "conceito",
          titulo: "Campus network: definition, layers and zones",
          blocos: [
            { tipo: "texto", html: "A <strong>campus network</strong> is a LAN that connects people and things within a defined area, usually managed by <strong>a single entity</strong> (with several entities, each part is a campus). It ranges from a SOHO to universities and shopping centers, up to a few km²; beyond that it is a MAN and uses MAN/WAN technologies. Typical technologies: Ethernet (IEEE 802.3) and Wi-Fi (IEEE 802.11)." },
            { tipo: "tabela", titulo: "Layers and zones", cabecalho: ["Layer / zone", "Function"], linhas: [
              ["Access", "Edge of the campus; connects end users"],
              ["Aggregation", "Middle layer: aggregates/switches data and provides functions such as routing and security"],
              ["Core", "Backbone: connects the parts of the campus (DC, management, egress)"],
              ["Egress", "Border with the external network; firewalls, IPS and anti-DDoS"],
              ["Data center", "Servers and applications for internal and external users"],
              ["Network management", "SDN controller, WAC, eLog (log server)"]
            ]},
            { tipo: "tabela", titulo: "Design principles", cabecalho: ["Hierarchical", "Modular"], linhas: [
              ["Simpler management and fault locating (each layer has a clear function)", "Isolation: a problem stays inside its module"],
              ["Predictable scalability (each layer grows on its own)", "Policies (security, ACL, routing) applied at module boundaries"],
              ["Traffic access → aggregation → core → destination, controlled at aggregation and core", "Each module evolves at its own pace"]
            ]},
            { tipo: "prova", itens: [
              "Hierarchical and modular design.",
              "The egress zone holds firewall, IPS and anti-DDoS."
            ]}
          ]
        },
        {
          id: "porte",
          titulo: "Campus sizes and protocols",
          blocos: [
            { tipo: "tabela", titulo: "Small, midsize and large", cabecalho: ["", "Small", "Midsize", "Large"], linhas: [
              ["End users", "&lt; 200", "200 to 2000", "&gt; 2000"],
              ["Network elements (NEs)", "&lt; 25", "25 to 100", "&gt; 100"],
              ["Structure", "One site, no hierarchy", "Modular by function, usually 3 tiers (core, aggregation, access); the most widely used", "Several buildings or campuses linked by WAN; many layers and modules; VPN for traveling staff"],
              ["The material's example", "A chain coffee shop", "A foreign trade company", "A large enterprise"]
            ]},
            { tipo: "tabela", titulo: "Protocols per layer", cabecalho: ["Layer / zone", "Protocols and technologies"], linhas: [
              ["Egress", "NAT, OSPF, static routes..."],
              ["Management and O&amp;M", "SSH, SNMP, NETCONF"],
              ["Core", "OSPF, static routes, ACL, AAA..."],
              ["Aggregation", "Link aggregation, spanning tree, OSPF, static routes, DHCP..."],
              ["Access", "Link aggregation, spanning tree, VLAN..."]
            ]},
            { tipo: "prova", itens: [
              "Thresholds: small &lt; 200 users and &lt; 25 NEs; large &gt; 2000 users and &gt; 100 NEs."
            ]}
          ]
        },
        {
          id: "ciclo",
          titulo: "Project lifecycle",
          blocos: [
            { tipo: "tabela", titulo: "The four phases", cabecalho: ["Phase", "Activities"], linhas: [
              ["1. Planning and design", "Model selection, physical and logical topology, technologies and protocols"],
              ["2. Deployment and implementation", "Installation, commissioning, joint commissioning, cutover"],
              ["3. O&amp;M", "Routine maintenance, centralized management and monitoring, troubleshooting"],
              ["4. Optimization", "More security, software and configuration backup, upgrades, better user experience"]
            ]},
            { tipo: "lista", titulo: "Requirements of the example (company with about 200 employees)", itens: [
              "Meet the current services.",
              "Simple, easy-to-maintain topology.",
              "Wired access for employees and Wi-Fi for guests.",
              "Simple traffic management.",
              "Some level of security."
            ]},
            { tipo: "prova", itens: [
              "Lifecycle (quiz): planning and design → deployment and implementation → O&amp;M → optimization."
            ]}
          ]
        },
        {
          id: "planejamento",
          titulo: "Planning a small campus",
          blocos: [
            { tipo: "texto", html: "The design covers the <strong>networking solution</strong> (architecture and physical topology), <strong>network design</strong> (basic services, WLAN, reliability and loop protection), <strong>security</strong> (egress, intranet, management) and <strong>O&amp;M</strong>. Small campus or branch: one tier (access) or two (core + access); midsize or large: three tiers." },
            { tipo: "lista", titulo: "Chosen topology (two tiers + egress zone)", itens: [
              "<strong>R1</strong> (NetEngine AR): Internet egress, with traffic security.",
              "<strong>Core-S1</strong> (CloudEngine S): core and gateway for wired and wireless services.",
              "<strong>Acc-S1 to Acc-S4</strong> (CloudEngine S): 100 Mbit/s access for PCs, printers and guests.",
              "<strong>WAC1 + AP1</strong> (AirEngine): WLAN with WAC + Fit AP.",
              "Standardized, easy-to-remember and scalable device names (Acc = access)."
            ]},
            { tipo: "tabela", titulo: "VLANs", cabecalho: ["Type", "Range", "VLAN", "Use"], linhas: [
              ["Management", "2 to 9", "2", "Management of Layer 2 switches"],
              ["Management", "2 to 9", "3", "WLAN management (CAPWAP)"],
              ["Interconnection", "10 to 99", "10", "Core-S1 ↔ R1"],
              ["Interconnection", "10 to 99", "11", "Core-S1 ↔ WAC1"],
              ["Service", "100 to 199", "100", "Guests (WLAN service VLAN)"],
              ["Service", "100 to 199", "101", "R&amp;D"],
              ["Service", "100 to 199", "102", "Marketing"],
              ["Service", "100 to 199", "103", "Administration"]
            ]},
            { tipo: "alerta", html: "The material's VLAN table came out misaligned: the guest row appears with no number and VLAN 100 seems to belong to R&amp;D (101 marketing, 102 administration). However, the IP plan (192.168.100.0/24 = guests, 101 = R&amp;D, 102 = marketing, 103 = administration) and the WLAN plan (service VLAN 100) point to <strong>VLAN 100 = guests</strong>. The table above follows the IP and WLAN plans." },
            { tipo: "tabela", titulo: "IP addresses", cabecalho: ["Network", "Gateway", "Use", "Assignment"], linhas: [
              ["192.168.2.0/24", "192.168.2.254", "Management of Layer 2 switches", "Static"],
              ["192.168.3.0/24", "192.168.3.254", "WLAN management (Fit APs)", "DHCP (Core-S1)"],
              ["192.168.10.0/30", "—", "Core-S1 ↔ R1 interconnection", "Static"],
              ["192.168.11.0/30", "—", "Core-S1 ↔ WAC1 interconnection; WAC1's IP is the CAPWAP source", "Static"],
              ["1.2.3.1/30 (R1) and 1.2.3.2/30", "—", "Public IP from the carrier", "Static"],
              ["192.168.100–103.0/24", ".254", "Guests, R&amp;D, marketing and administration", "DHCP (Core-S1); fixed IPs for servers and printers"]
            ]},
            { tipo: "lista", titulo: "Addressing best practices", itens: [
              "Gateways with the same last octet (.254 or .1).",
              "Service networks clearly separated, contiguous and summarizable; /24 mask recommended.",
              "Interconnection with a /30 mask, with the core taking the lower host address.",
              "Layer 2 switches use the management VLANIF IP, all on the same network.",
              "Static IPs for servers and special terminals (punch clocks, print servers, cameras); DHCP for PCs and IP phones; WAN static, via DHCP or PPPoE (from the carrier)."
            ]},
            { tipo: "lista", titulo: "Routes, WLAN and reliability", itens: [
              "Inside the campus: <strong>OSPF area 0</strong> between Core-S1, WAC1 and R1. At the egress: a <strong>static default route</strong> on R1.",
              "WLAN in <strong>Layer 3 off-path</strong> networking with <strong>direct forwarding</strong>; Core-S1 is the DHCP server for APs and STAs.",
              "WLAN plan: management VLAN 3 (192.168.3.0/24), service VLAN 100 (192.168.100.0/24), WAC source VLANIF 11, domain default (CN), SSID/security/VAP WLAN-Guest (WPA-WPA2+PSK+AES, password WLAN@Guest123), group ap-group1.",
              "Coverage (interference between neighboring APs), capacity (number of APs) and AP installation must also be planned.",
              "Reliability: <strong>Eth-Trunk</strong> between access switches and the tier above; stacking/CSS is not used in this example.",
              "Loop protection against miswiring: <strong>spanning tree</strong>, with Core-S1 as the <strong>root bridge</strong>."
            ]},
            { tipo: "alerta", html: "Another discrepancy in the material: the IP plan puts the Core-S1 ↔ WAC1 interconnection on <strong>192.168.11.0/30</strong>, but the WLAN plan writes the WAC source as <strong>VLANIF 11, 192.168.11.2/24</strong>. Following the material's own interconnection rule, use /30. The reliability text also mentions “aggregation switches”, although the example has only two tiers (the tier above access is Core-S1)." },
            { tipo: "tabela", titulo: "Security", cabecalho: ["Area", "Measure"], linhas: [
              ["Egress", "Departments talk to each other but do not go to the Internet; guests go to the Internet but not to the internal network: a traffic policy to isolate and NAT to control egress"],
              ["Intranet", "<strong>DHCP snooping</strong> on access switches against home routers with DHCP plugged in by employees"],
              ["Management", "ACL to limit Telnet or web login; <strong>SNMPv3</strong> for centralized management"]
            ]},
            { tipo: "texto", html: "<strong>O&amp;M</strong>: with access to the device IP, management through Telnet, SSH or web; with many devices, SNMP-based management software; for intelligent O&amp;M, iMaster NCE (SNMP, NETCONF, telemetry)." },
            { tipo: "prova", itens: [
              "Function of the management IP (quiz): to let the administrator manage the devices.",
              "DHCP snooping prevents unauthorized DHCP servers."
            ]}
          ]
        },
        {
          id: "implantacao",
          titulo: "Deployment, commissioning, O&M and optimization",
          blocos: [
            { tipo: "lista", titulo: "Deployment process", ordenada: true, itens: [
              "Solution formulation.",
              "Device installation.",
              "Network commissioning.",
              "Cutover.",
              "Transfer-to-maintenance training.",
              "Project acceptance."
            ]},
            { tipo: "tabela", titulo: "Configuration solution", cabecalho: ["Item", "What to configure"], linhas: [
              ["Reliability", "Eth-Trunk if there are redundant links, with interface descriptions"],
              ["Loop protection", "STP on all switches, core as the root bridge"],
              ["VLAN", "Interface-based assignment"],
              ["IP", "Terminals and APs via DHCP; devices with static IPs"],
              ["Routes", "OSPF on Core-S1, WAC1 and R1"],
              ["WLAN", "According to the WLAN plan"],
              ["Traffic monitoring", "Advanced ACL denying traffic from network X to Y and permitting the rest, applied with a traffic policy on the interface"],
              ["Egress NAT", "NAT policy that only lets network X reach the Internet, with NAT enabled on the outbound interface"],
              ["DHCP", "DHCP snooping on all access switches, uplinks as trusted interfaces"],
              ["Management", "Basic ACL permitting only the administrator's IP"],
              ["O&amp;M", "Remote management through STelnet with AAA authentication"]
            ]},
            { tipo: "tabela", titulo: "Commissioning", cabecalho: ["Test", "What to check"], linhas: [
              ["Connectivity", "Links, Layer 2 and Layer 3"],
              ["Reliability", "Loop protection, path switchover, hot standby"],
              ["Service performance", "Service traffic and access control"]
            ]},
            { tipo: "lista", itens: [
              "<strong>O&amp;M</strong>: routine maintenance (environment, information, performance, errors, loss, alarms), configuration management (standardized changes, backup, upgrades) and closed-loop troubleshooting with root cause analysis.",
              "<strong>Optimization</strong>: performance (bandwidth, delay, jitter, loss), resource adjustment (bandwidth expansion, load balancing, priority-based QoS) and user experience (proactive detection, priority for VIPs).",
              "The trend is to use management platforms, automation scripts and intelligent analysis and AI tools."
            ]},
            { tipo: "prova", itens: [
              "Three commissioning tests: connectivity, reliability and service performance.",
              "STP with the core as root; DHCP snooping with trusted uplinks."
            ]}
          ]
        }
      ]
    },
//@pt:flashcards
    // Capítulo 23
    { id: "c23-f01", cap: "cap23", topico: "conceito", frente: "O que é uma rede de campus?", verso: "Uma LAN que liga pessoas e coisas numa área definida, em geral administrada por uma única entidade." },
    { id: "c23-f02", cap: "cap23", topico: "conceito", frente: "Funções das camadas de acesso, agregação e núcleo?", verso: "Acesso: liga os usuários. Agregação: agrega/comuta e oferece roteamento e segurança. Núcleo: backbone que liga DC, gerência e saída." },
    { id: "c23-f03", cap: "cap23", topico: "conceito", frente: "O que fica na zona de saída do campus?", verso: "Dispositivos de segurança como firewall, IPS e anti-DDoS, na fronteira com a rede externa." },
    { id: "c23-f04", cap: "cap23", topico: "conceito", frente: "Duas abordagens de projeto do campus?", verso: "Hierárquica (camadas com funções claras) e modular (zonas funcionais isoladas)." },
    { id: "c23-f05", cap: "cap23", topico: "porte", frente: "Limites de campus pequeno, médio e grande?", verso: "Pequeno: < 200 usuários e < 25 NEs. Médio: 200–2000 usuários e 25–100 NEs. Grande: > 2000 usuários e > 100 NEs." },
    { id: "c23-f06", cap: "cap23", topico: "porte", frente: "Qual porte de campus é o mais usado?", verso: "O médio, em geral com três camadas (núcleo, agregação e acesso)." },
    { id: "c23-f07", cap: "cap23", topico: "ciclo", frente: "Quatro fases do ciclo de vida do campus?", verso: "Planejamento e projeto, implantação e implementação, O&M e otimização." },
    { id: "c23-f08", cap: "cap23", topico: "planejamento", frente: "Arquitetura indicada para campus pequeno ou filial?", verso: "Uma camada (acesso) ou duas (núcleo + acesso); três camadas para campi médios e grandes." },
    { id: "c23-f09", cap: "cap23", topico: "planejamento", frente: "Três tipos de VLAN no planejamento do campus?", verso: "Gerência, interconexão e serviço." },
    { id: "c23-f10", cap: "cap23", topico: "planejamento", frente: "Máscaras recomendadas para serviço e interconexão?", verso: "Serviço: /24. Interconexão: /30 (o núcleo com o menor endereço de host)." },
    { id: "c23-f11", cap: "cap23", topico: "planejamento", frente: "Função do IP de gerência?", verso: "Permitir que o administrador gerencie os dispositivos; em switches de camada 2, é o IP da VLANIF de gerência." },
    { id: "c23-f12", cap: "cap23", topico: "planejamento", frente: "Roteamento no exemplo do campus pequeno?", verso: "OSPF área 0 entre Core-S1, WAC1 e R1, e rota padrão estática na saída (R1)." },
    { id: "c23-f13", cap: "cap23", topico: "planejamento", frente: "Modo de rede e encaminhamento da WLAN no exemplo?", verso: "Camada 3 off-path com encaminhamento direto; Core-S1 é o DHCP de APs e STAs." },
    { id: "c23-f14", cap: "cap23", topico: "planejamento", frente: "Como evitar loops por erro de cabeamento sem links redundantes?", verso: "Habilitar spanning tree e configurar o switch de núcleo como ponte raiz." },
    { id: "c23-f15", cap: "cap23", topico: "planejamento", frente: "Para que o DHCP snooping nos switches de acesso?", verso: "Bloquear servidores DHCP não autorizados (ex.: roteadores domésticos ligados por funcionários); uplinks ficam como interfaces confiáveis." },
    { id: "c23-f16", cap: "cap23", topico: "implantacao", frente: "Três testes do comissionamento?", verso: "Conectividade, confiabilidade e desempenho de serviço." },
    { id: "c23-f17", cap: "cap23", topico: "implantacao", frente: "Como fica a gerência remota no exemplo de configuração?", verso: "STelnet com autenticação AAA e ACL básica permitindo só o IP do administrador." },
//@en:flashcards
    // Chapter 23
    { id: "c23-f01", cap: "cap23", topico: "conceito", frente: "What is a campus network?", verso: "A LAN that connects people and things within a defined area, usually managed by a single entity." },
    { id: "c23-f02", cap: "cap23", topico: "conceito", frente: "Functions of the access, aggregation and core layers?", verso: "Access: connects users. Aggregation: aggregates/switches and provides routing and security. Core: backbone connecting DC, management and egress." },
    { id: "c23-f03", cap: "cap23", topico: "conceito", frente: "What sits in the campus egress zone?", verso: "Security devices such as firewalls, IPS and anti-DDoS, at the border with the external network." },
    { id: "c23-f04", cap: "cap23", topico: "conceito", frente: "Two campus design approaches?", verso: "Hierarchical (layers with clear functions) and modular (isolated functional zones)." },
    { id: "c23-f05", cap: "cap23", topico: "porte", frente: "Thresholds for small, midsize and large campuses?", verso: "Small: < 200 users and < 25 NEs. Midsize: 200–2000 users and 25–100 NEs. Large: > 2000 users and > 100 NEs." },
    { id: "c23-f06", cap: "cap23", topico: "porte", frente: "Which campus size is the most widely used?", verso: "Midsize, usually with three tiers (core, aggregation and access)." },
    { id: "c23-f07", cap: "cap23", topico: "ciclo", frente: "Four phases of the campus lifecycle?", verso: "Planning and design, deployment and implementation, O&M and optimization." },
    { id: "c23-f08", cap: "cap23", topico: "planejamento", frente: "Recommended architecture for a small campus or branch?", verso: "One tier (access) or two (core + access); three tiers for midsize and large campuses." },
    { id: "c23-f09", cap: "cap23", topico: "planejamento", frente: "Three VLAN types in campus planning?", verso: "Management, interconnection and service." },
    { id: "c23-f10", cap: "cap23", topico: "planejamento", frente: "Recommended masks for service and interconnection?", verso: "Service: /24. Interconnection: /30 (the core takes the lower host address)." },
    { id: "c23-f11", cap: "cap23", topico: "planejamento", frente: "Function of the management IP?", verso: "To let the administrator manage the devices; on Layer 2 switches it is the management VLANIF's IP." },
    { id: "c23-f12", cap: "cap23", topico: "planejamento", frente: "Routing in the small campus example?", verso: "OSPF area 0 between Core-S1, WAC1 and R1, and a static default route at the egress (R1)." },
    { id: "c23-f13", cap: "cap23", topico: "planejamento", frente: "WLAN networking and forwarding mode in the example?", verso: "Layer 3 off-path with direct forwarding; Core-S1 is the DHCP server for APs and STAs." },
    { id: "c23-f14", cap: "cap23", topico: "planejamento", frente: "How do you prevent loops from miswiring without redundant links?", verso: "Enable spanning tree and configure the core switch as the root bridge." },
    { id: "c23-f15", cap: "cap23", topico: "planejamento", frente: "Why use DHCP snooping on access switches?", verso: "To block unauthorized DHCP servers (e.g. home routers plugged in by employees); uplinks are trusted interfaces." },
    { id: "c23-f16", cap: "cap23", topico: "implantacao", frente: "Three commissioning tests?", verso: "Connectivity, reliability and service performance." },
    { id: "c23-f17", cap: "cap23", topico: "implantacao", frente: "How is remote management set up in the configuration example?", verso: "STelnet with AAA authentication and a basic ACL permitting only the administrator's IP." },
//@pt:questoes
    // Capítulo 23
    { id: "c23-q01", cap: "cap23", topico: "ciclo", tipo: "unica", fonte: "Quiz do material (adaptada)",
      enunciado: "Qual é o ciclo de vida de uma rede de campus, na ordem?",
      opcoes: ["Implantação → planejamento → otimização → O&amp;M", "Planejamento e projeto → implantação e implementação → O&amp;M → otimização", "O&amp;M → planejamento → implantação → otimização", "Planejamento → otimização → implantação → O&amp;M"], correta: [1],
      explicacao: "Resposta do material: planejamento e projeto, implantação e implementação, O&amp;M de rede e otimização de rede." },
    { id: "c23-q02", cap: "cap23", topico: "planejamento", tipo: "unica", fonte: "Quiz do material (adaptada)",
      enunciado: "Qual é a função do endereço IP de gerência?",
      opcoes: ["Ser o gateway dos usuários", "Permitir que o administrador de rede gerencie os dispositivos", "Ligar o campus à Internet", "Servir de pool DHCP"], correta: [1],
      explicacao: "Resposta do material: o IP de gerência é usado pelo administrador para gerenciar os dispositivos." },
    { id: "c23-q03", cap: "cap23", topico: "porte", tipo: "unica", fonte: "Gerada a partir do material",
      enunciado: "Uma rede com cerca de 800 usuários e 60 elementos de rede é classificada como:",
      opcoes: ["Campus pequeno", "Campus médio", "Campus grande", "MAN"], correta: [1],
      explicacao: "Médio: 200 a 2000 usuários e 25 a 100 NEs." },
    { id: "c23-q04", cap: "cap23", topico: "conceito", tipo: "multipla", fonte: "Gerada a partir do material",
      enunciado: "Quais dispositivos o material cita na zona de saída do campus?",
      opcoes: ["Firewall", "IPS", "Anti-DDoS", "eLog"], correta: [0, 1, 2],
      explicacao: "O eLog (servidor de logs) fica na zona de gerência, junto com o controlador SDN e o WAC." },
    { id: "c23-q05", cap: "cap23", topico: "conceito", tipo: "vf", fonte: "Gerada a partir do material",
      enunciado: "No projeto modular, um problema num módulo (por exemplo, ataque ao data center) tende a ficar restrito àquele módulo.",
      correta: true,
      explicacao: "Verdadeiro. O isolamento de funções é um dos princípios do projeto modular." },
    { id: "c23-q06", cap: "cap23", topico: "planejamento", tipo: "lacuna", fonte: "Gerada a partir do material",
      enunciado: "Para endereços de interconexão entre dispositivos, o material recomenda máscara de ______ bits.",
      correta: ["30", "/30"],
      explicacao: "/30 para interconexão; /24 para redes de serviço." },
    { id: "c23-q07", cap: "cap23", topico: "planejamento", tipo: "unica", fonte: "Gerada a partir do material",
      enunciado: "No exemplo, funcionários poderiam ligar roteadores domésticos com DHCP e causar conflito de IP. Qual medida o material recomenda?",
      opcoes: ["SNMPv3", "DHCP snooping nos switches de acesso", "NAT na saída", "Eth-Trunk"], correta: [1],
      explicacao: "DHCP snooping nos switches de acesso, com os uplinks como interfaces confiáveis." },
    { id: "c23-q08", cap: "cap23", topico: "planejamento", tipo: "unica", fonte: "Gerada a partir do material",
      enunciado: "Qual roteamento o exemplo do campus pequeno usa dentro do campus e na saída?",
      opcoes: ["RIP dentro e BGP na saída", "OSPF área 0 dentro e rota padrão estática na saída", "Só rotas estáticas", "OSPF multiárea e NAT Server"], correta: [1],
      explicacao: "OSPF área 0 entre Core-S1, WAC1 e R1, e rota padrão estática no roteador de saída." },
    { id: "c23-q09", cap: "cap23", topico: "planejamento", tipo: "vf", fonte: "Gerada a partir do material",
      enunciado: "No exemplo, a WLAN usa rede de camada 3 off-path com encaminhamento direto.",
      correta: true,
      explicacao: "Verdadeiro, com Core-S1 como servidor DHCP de APs e STAs." },
    { id: "c23-q10", cap: "cap23", topico: "implantacao", tipo: "multipla", fonte: "Gerada a partir do material",
      enunciado: "Quais testes fazem parte do comissionamento do campus pequeno?",
      opcoes: ["Conectividade", "Confiabilidade", "Desempenho de serviço", "Licenciamento"], correta: [0, 1, 2],
      explicacao: "Os três testes são conectividade (links, L2, L3), confiabilidade (loop, troca de caminho, hot standby) e desempenho de serviço." },
//@en:questoes
    // Chapter 23
    { id: "c23-q01", cap: "cap23", topico: "ciclo", tipo: "unica", fonte: "Material quiz (adapted)",
      enunciado: "What is the lifecycle of a campus network, in order?",
      opcoes: ["Deployment → planning → optimization → O&amp;M", "Planning and design → deployment and implementation → O&amp;M → optimization", "O&amp;M → planning → deployment → optimization", "Planning → optimization → deployment → O&amp;M"], correta: [1],
      explicacao: "The material's answer: planning and design, deployment and implementation, network O&amp;M and network optimization." },
    { id: "c23-q02", cap: "cap23", topico: "planejamento", tipo: "unica", fonte: "Material quiz (adapted)",
      enunciado: "What is the function of a management IP address?",
      opcoes: ["To be the users' gateway", "To let the network administrator manage the devices", "To connect the campus to the Internet", "To serve as a DHCP pool"], correta: [1],
      explicacao: "The material's answer: the management IP is used by the administrator to manage devices." },
    { id: "c23-q03", cap: "cap23", topico: "porte", tipo: "unica", fonte: "Generated from the material",
      enunciado: "A network with about 800 users and 60 network elements is classified as a:",
      opcoes: ["Small campus", "Midsize campus", "Large campus", "MAN"], correta: [1],
      explicacao: "Midsize: 200 to 2000 users and 25 to 100 NEs." },
    { id: "c23-q04", cap: "cap23", topico: "conceito", tipo: "multipla", fonte: "Generated from the material",
      enunciado: "Which devices does the material place in the campus egress zone?",
      opcoes: ["Firewall", "IPS", "Anti-DDoS", "eLog"], correta: [0, 1, 2],
      explicacao: "The eLog (log server) is in the network management zone, with the SDN controller and the WAC." },
    { id: "c23-q05", cap: "cap23", topico: "conceito", tipo: "vf", fonte: "Generated from the material",
      enunciado: "With modular design, a problem in one module (for example, an attack on the data center) tends to stay confined to that module.",
      correta: true,
      explicacao: "True. Function isolation is one of the principles of modular design." },
    { id: "c23-q06", cap: "cap23", topico: "planejamento", tipo: "lacuna", fonte: "Generated from the material",
      enunciado: "For interconnection addresses between devices, the material recommends a ______-bit mask.",
      correta: ["30", "/30"],
      explicacao: "/30 for interconnection; /24 for service networks." },
    { id: "c23-q07", cap: "cap23", topico: "planejamento", tipo: "unica", fonte: "Generated from the material",
      enunciado: "In the example, employees could plug in home routers with DHCP and cause IP conflicts. Which measure does the material recommend?",
      opcoes: ["SNMPv3", "DHCP snooping on the access switches", "NAT at the egress", "Eth-Trunk"], correta: [1],
      explicacao: "DHCP snooping on the access switches, with the uplinks as trusted interfaces." },
    { id: "c23-q08", cap: "cap23", topico: "planejamento", tipo: "unica", fonte: "Generated from the material",
      enunciado: "Which routing does the small campus example use inside the campus and at the egress?",
      opcoes: ["RIP inside and BGP at the egress", "OSPF area 0 inside and a static default route at the egress", "Static routes only", "Multi-area OSPF and NAT Server"], correta: [1],
      explicacao: "OSPF area 0 between Core-S1, WAC1 and R1, and a static default route on the egress router." },
    { id: "c23-q09", cap: "cap23", topico: "planejamento", tipo: "vf", fonte: "Generated from the material",
      enunciado: "In the example, the WLAN uses Layer 3 off-path networking with direct forwarding.",
      correta: true,
      explicacao: "True, with Core-S1 as the DHCP server for APs and STAs." },
    { id: "c23-q10", cap: "cap23", topico: "implantacao", tipo: "multipla", fonte: "Generated from the material",
      enunciado: "Which tests are part of commissioning the small campus?",
      opcoes: ["Connectivity", "Reliability", "Service performance", "Licensing"], correta: [0, 1, 2],
      explicacao: "The three tests are connectivity (links, L2, L3), reliability (loop, path switchover, hot standby) and service performance." },
//@pt:glossario
    { termo: "Campus", nome: "Rede de campus", definicao: "LAN que liga pessoas e coisas numa área definida, com projeto hierárquico (acesso, agregação, núcleo) e modular (saída, DC, gerência).", cap: "cap23" },
    { termo: "DMZ", nome: "Demilitarized Zone", definicao: "Zona entre a rede interna e a externa onde ficam serviços expostos.", cap: "cap23" },
    { termo: "DHCP snooping", nome: "DHCP snooping", definicao: "Recurso dos switches de acesso que bloqueia servidores DHCP não autorizados; uplinks como interfaces confiáveis.", cap: "cap23" },
    { termo: "CSS", nome: "Cluster Switch System", definicao: "Tecnologia de confiabilidade em nível de dispositivo, citada junto com stacking (não usada no exemplo).", cap: "cap23" },
//@en:glossario
    { termo: "Campus", nome: "Campus network", definicao: "A LAN that connects people and things in a defined area, with hierarchical (access, aggregation, core) and modular (egress, DC, management) design.", cap: "cap23" },
    { termo: "DMZ", nome: "Demilitarized Zone", definicao: "Zone between the internal and external networks where exposed services sit.", cap: "cap23" },
    { termo: "DHCP snooping", nome: "DHCP snooping", definicao: "Access switch feature that blocks unauthorized DHCP servers; uplinks as trusted interfaces.", cap: "cap23" },
    { termo: "CSS", nome: "Cluster Switch System", definicao: "Device-level reliability technology, mentioned together with stacking (not used in the example).", cap: "cap23" },
//@pt:comparacoes
    { titulo: "Campus pequeno x médio x grande", cap: "cap23", cabecalho: ["", "Pequeno", "Médio", "Grande"], linhas: [
      ["Usuários", "&lt; 200", "200–2000", "&gt; 2000"],
      ["NEs", "&lt; 25", "25–100", "&gt; 100"],
      ["Arquitetura", "1 ou 2 camadas, um site", "3 camadas, modular", "Vários prédios/campi, WAN e VPN"]
    ]},
    { titulo: "Tipos de VLAN no campus", cap: "cap23", cabecalho: ["Tipo", "Uso", "Faixa no exemplo"], linhas: [
      ["Gerência", "Switches de camada 2 e CAPWAP dos APs", "2–9"],
      ["Interconexão", "VLANIFs entre o switch de camada 3 e roteador/WAC", "10–99"],
      ["Serviço", "Departamentos e visitantes", "100–199"]
    ]},
//@en:comparacoes
    { titulo: "Small vs. midsize vs. large campus", cap: "cap23", cabecalho: ["", "Small", "Midsize", "Large"], linhas: [
      ["Users", "&lt; 200", "200–2000", "&gt; 2000"],
      ["NEs", "&lt; 25", "25–100", "&gt; 100"],
      ["Architecture", "1 or 2 tiers, one site", "3 tiers, modular", "Several buildings/campuses, WAN and VPN"]
    ]},
    { titulo: "VLAN types on a campus", cap: "cap23", cabecalho: ["Type", "Use", "Range in the example"], linhas: [
      ["Management", "Layer 2 switches and AP CAPWAP", "2–9"],
      ["Interconnection", "VLANIFs between the Layer 3 switch and router/WAC", "10–99"],
      ["Service", "Departments and guests", "100–199"]
    ]},
