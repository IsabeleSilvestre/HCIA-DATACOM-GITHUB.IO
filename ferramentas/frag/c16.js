//@pt:capitulos
    /* ============================== CAPÍTULO 16 ============================== */
    {
      id: "cap16",
      numero: 16,
      titulo: "Fundamentos de redes de data center",
      fonte: "HCIA-Datacom V2.0, curso “Data Center Network Basics”",
      introducao: "O que é um data center (DC) e como evoluiu, a rede de data center (DCN) nos cenários de computação de uso geral (spine-leaf, M-LAG, VXLAN) e de computação inteligente (dragonfly, rede sem perdas com PFC, ECN e RDMA) e a arquitetura dual-track. Este capítulo não traz comandos CLI.",
      topicos: [
        {
          id: "dc",
          titulo: "O que é um data center",
          blocos: [
            { tipo: "texto", html: "Um <strong>DC</strong> é o local onde a empresa processa e guarda grandes volumes de dados: prédio, sistemas de computação, comunicação e armazenamento, conexões de dados, controle de ambiente, monitoramento e segurança. Para a empresa, é como um “PC ampliado” que calcula, armazena e encaminha os dados." },
            { tipo: "definicoes", itens: [
              ["Sistema de computação", "Muitos servidores; é o “coração” do DC."],
              ["Sistema de armazenamento", "Dispositivos de storage que guardam os dados."],
              ["DCN", "Rede de data center (switches, firewalls...) que liga computação e armazenamento; toda troca entre eles passa por ela."],
              ["DCI", "Data Center Interconnect: interligação entre dois DCs."],
              ["SAN", "Storage Area Network: rede dedicada e rápida entre servidores e storage centralizado."],
              ["Spine / Leaf", "Spine: switch de backbone do DC, encaminhamento IP rápido. Leaf: switch de acesso que liga servidores e dispositivos à DCN."],
              ["FW / LB", "Firewall e balanceador de carga."]
            ]},
            { tipo: "tabela", titulo: "Camadas de um DC", cabecalho: ["Camada", "Conteúdo"], linhas: [
              ["L0", "Obras civis e instalações auxiliares (prédios das salas de equipamentos)"],
              ["L1", "Infraestrutura: energia, refrigeração, combate a incêndio"],
              ["L2", "Hardware: servidores, storage e rede"],
              ["L3", "Plataforma: virtualização, nuvem, big data, banco de dados, SO"],
              ["L4", "Aplicações de serviço dos setores (finanças, governo, e-commerce...)"]
            ]},
            { tipo: "texto", html: "O curso trata do DC a partir da camada <strong>L2</strong>." },
            { tipo: "prova", itens: [
              "Três partes do hardware: computação, armazenamento e DCN.",
              "Spine ≈ núcleo, leaf ≈ acesso."
            ]}
          ]
        },
        {
          id: "evolucao",
          titulo: "Evolução dos data centers",
          blocos: [
            { tipo: "tabela", titulo: "Do supercomputador à nuvem", cabecalho: ["Época", "Fase", "Escala"], linhas: [
              ["Anos 1940", "Origem: sala de equipamentos do supercomputador (ENIAC: 30 toneladas, 170 m²)", "1 servidor"],
              ["Anos 1960", "Protótipo: server farm, servidores juntos sem rede nem gestão", "Vários servidores"],
              ["Anos 1990", "Estreia do DC: arquitetura cliente/servidor, servidores em sala separada com cabeamento", "Centenas"],
              ["Anos 2010", "Boom: nuvem e IA, DCs de até 300 mil servidores", "Dezenas de milhares ou mais"]
            ]},
            { tipo: "lista", titulo: "De um centro para vários (confiabilidade)", ordenada: true, itens: [
              "DC único.",
              "DC principal + recuperação de desastre (DR) remota.",
              "Dois locais, três DCs: ativo-ativo na mesma cidade (40–200 km) + DR em outra cidade (&gt; 200 km).",
              "Vários locais e DCs: sistemas centrais em ativo/standby e o resto em all-active, com nuvem pública e privada."
            ]},
            { tipo: "lista", titulo: "De máquina física para nuvem", ordenada: true, itens: [
              "<strong>Máquinas físicas</strong>: rede configurada à mão.",
              "<strong>VMs</strong>: controladores de computação/armazenamento e de rede separados; a rede já se configura em parte sozinha.",
              "<strong>Nuvem privada</strong>: a plataforma integra computação, armazenamento e rede e entrega configurações via controlador.",
              "<strong>Nuvem pública</strong>: serviços prontos para uso (computação, storage, aplicações em nuvem)."
            ]},
            { tipo: "definicoes", itens: [
              ["Virtualização", "Várias VMs num servidor físico: melhor uso dos recursos e implantação rápida. Pode ser de computação, armazenamento ou rede."],
              ["Nuvem pública / privada", "Pública: recursos do provedor compartilhados pela Internet. Privada: dedicada a uma organização, local ou hospedada."],
              ["SaaS", "Software as a Service: as aplicações em nuvem comuns."]
            ]}
          ]
        },
        {
          id: "geral",
          titulo: "Computação de uso geral e a evolução da DCN",
          blocos: [
            { tipo: "tabela", titulo: "Dois cenários de DC", cabecalho: ["", "Uso geral", "Inteligente"], linhas: [
              ["Núcleo", "CPU (poucos núcleos muito fortes)", "GPU e chips aceleradores (muitos núcleos)"],
              ["Tarefas", "Diversas e com lógica complexa; prioriza flexibilidade", "Massivas, simples e repetitivas em paralelo; prioriza throughput"],
              ["Exemplos", "Servidores web, bancos de dados corporativos", "Treinamento e inferência de IA, computação científica"]
            ]},
            { tipo: "tabela", titulo: "Três versões da DCN de uso geral", cabecalho: ["Versão", "Tecnologia", "Características"], linhas: [
              ["DCN 1.0", "STP + VRRP", "Confiabilidade básica; STP bloqueia portas e reduz o uso dos links; tráfego leste-oeste de camada 3 por caminho não ótimo"],
              ["DCN 2.0", "M-LAG", "Servidor ligado por agregação entre dispositivos; todos os links balanceiam carga; escala limitada"],
              ["DCN 3.0 (atual)", "Spine-leaf + VXLAN", "Balanceamento em todos os links, 4 ou mais spines, caminho ótimo para leste-oeste"]
            ]},
            { tipo: "texto", html: "O TRILL foi uma tecnologia de transição de camada 2, pouco usada por ser difícil de implantar. No uso geral, um pedido do cliente gera dezenas de chamadas entre servidores: tráfego <strong>leste-oeste</strong> intenso e sensível à latência (microssegundos)." },
            { tipo: "tabela", titulo: "Requisitos da computação de uso geral", cabecalho: ["Requisito", "Solução"], linhas: [
              ["Escalabilidade elástica", "Arquitetura spine-leaf"],
              ["Banda agregada alta e alta disponibilidade", "M-LAG"],
              ["Isolamento de usuários (VLAN tem só 12 bits, 4096 IDs)", "VXLAN (VNI de 24 bits, ~16 milhões)"],
              ["Ampliar a migração de VMs (VM só migra dentro da VLAN)", "VXLAN (camada 2 grande)"],
              ["Configuração automática da rede", "VXLAN + EVPN e controlador SDN"]
            ]},
            { tipo: "prova", itens: [
              "DCN 1.0 = STP + VRRP; 2.0 = M-LAG; 3.0 = spine-leaf + VXLAN.",
              "Isolar muitos tenants: VXLAN."
            ]}
          ]
        },
        {
          id: "tecnologias",
          titulo: "Spine-leaf, M-LAG e VXLAN",
          blocos: [
            { tipo: "definicoes", itens: [
              ["Spine-leaf", "Cada leaf liga-se a <strong>todos</strong> os spines (full-mesh entre níveis), sem links leste-oeste no mesmo nível. Lembra um switch modular: leaf ≈ LPU, spine ≈ SFU. O número de spines (4 ou mais) depende das portas de uplink das leafs; pode crescer para três níveis."],
              ["M-LAG", "Agregação de links (Eth-Trunk) <strong>entre dispositivos</strong>: o servidor “acha” que está ligado a um só equipamento. Leva a confiabilidade do nível de placa ao nível de dispositivo, com mais banda e backup. Recomendado para servidores e firewalls."],
              ["VXLAN", "Túnel que isola usuários pelo <strong>VNI</strong> (24 bits, até ~16 milhões) e cria uma <strong>camada 2 grande</strong> sobre qualquer rede IP com rotas, permitindo migrar VMs entre locais."],
              ["VTEP", "VXLAN Tunnel Endpoint: encapsula e desencapsula os pacotes VXLAN."],
              ["EVPN", "Plano de controle que cria túneis VXLAN e descobre VTEPs automaticamente e anuncia informações de hosts, evitando a inundação do VXLAN estático."],
              ["SDN", "Separa plano de controle e de dados; um controlador central entrega as configurações e se integra à nuvem."],
              ["Overlay / underlay", "Underlay: a rede IP física. Overlay: redes virtuais VXLAN sobre ela, uma por usuário (VNI); os serviços rodam no overlay."]
            ]},
            { tipo: "prova", itens: [
              "VLAN ID 12 bits x VNI 24 bits.",
              "No spine-leaf não há links entre nós do mesmo nível.",
              "VXLAN + EVPN = túneis e descoberta de VTEP automáticos."
            ]}
          ]
        },
        {
          id: "inteligente",
          titulo: "Computação inteligente e rede sem perdas",
          blocos: [
            { tipo: "texto", html: "Como o poder das GPUs cresce menos que a demanda da IA, usam-se <strong>clusters de IA</strong>. O treinamento gera rajadas e <strong>incast</strong> (muitos para um, ex.: workers enviando ao servidor de parâmetros), causando perda, congestionamento e desequilíbrio, o que aumenta o tempo de conclusão dos fluxos (FCT). O padrão de tráfego é <strong>all-to-all</strong>: ao fim de cada iteração todas as GPUs sincronizam, e a GPU mais lenta segura todas (barreira de sincronização)." },
            { tipo: "definicoes", itens: [
              ["Dragonfly", "Alternativa ao spine-leaf: grupos com full-mesh entre grupos e dentro do grupo, diâmetro de rede de 2–3 saltos, menor custo e latência. Para clusters de dezenas a centenas de milhares de nós; o spine-leaf serve até alguns milhares."],
              ["Banda por porta", "Treino de IA exige 400 Gbit/s ou até 800 Gbit/s por porta."],
              ["PFC", "Priority-based Flow Control: quando o buffer de uma fila de prioridade do receptor passa do limiar, ele envia um quadro PFC e o transmissor <strong>para</strong>; abaixo do limiar de parada, envia o quadro de fim de PFC e o envio volta."],
              ["ECN", "Explicit Congestion Notification: o dispositivo congestionado <strong>marca</strong> os pacotes; o servidor que os recebe envia <strong>CNPs</strong> ao cliente, que <strong>reduz a taxa</strong>. Fim a fim, evita descartes."],
              ["RDMA", "Remote Direct Memory Access: a NIC lê/grava direto na memória remota, sem passar pelo kernel; reduz latência e uso de CPU."],
              ["RoCE", "RDMA over Converged Ethernet: RDMA sobre Ethernet padrão (NIC com suporte); o <strong>RoCEv2</strong> é o mais usado."]
            ]},
            { tipo: "alerta", html: "Ponto de prova: <strong>só aumentar a banda não cria uma rede sem perdas</strong>. O material diz que isso é economicamente insustentável e que a solução eficaz é gerenciar o tráfego com técnicas sem perdas, sendo <strong>PFC e ECN</strong> as duas mais fundamentais." },
            { tipo: "texto", html: "Redes de serviço costumam ser TCP/IP com perdas; redes de HPC e de treino de IA são fechadas e sem perdas, com spine-leaf de dois ou três níveis conforme a escala." },
            { tipo: "prova", itens: [
              "Três requisitos: banda máxima por porta, rede sem perdas e latência ultrabaixa (RDMA).",
              "PFC age entre dois nós (para o envio); ECN é fim a fim (reduz a taxa).",
              "Dragonfly para clusters ultragrandes."
            ]}
          ]
        },
        {
          id: "dual-track",
          titulo: "Arquitetura dual-track",
          blocos: [
            { tipo: "texto", html: "Nos DCs futuros, clusters de uso geral e de computação inteligente compartilham a infraestrutura (energia, refrigeração), mas têm <strong>planos de rede separados</strong>: isso é a <strong>arquitetura dual-track</strong>. A plataforma de serviço manda cada tarefa para o seu pool de recursos: coexistência física com isolamento lógico." },
            { tipo: "lista", itens: [
              "A rede de uso geral é como as “artérias” da cidade (continuidade de serviço); a inteligente é uma “pista de corrida” dedicada (desempenho máximo).",
              "As duas são <strong>complementares</strong>, não substitutas.",
              "O agendamento unificado de recursos reduz custos de construção e O&amp;M."
            ]},
            { tipo: "prova", itens: [
              "Dual-track: infraestrutura comum, redes separadas."
            ]}
          ]
        }
      ]
    },
//@en:capitulos
    /* ============================== CHAPTER 16 ============================== */
    {
      id: "cap16",
      numero: 16,
      titulo: "Data center network basics",
      fonte: "HCIA-Datacom V2.0, course “Data Center Network Basics”",
      introducao: "What a data center (DC) is and how it evolved, the data center network (DCN) in general-purpose computing (spine-leaf, M-LAG, VXLAN) and intelligent computing scenarios (dragonfly, lossless network with PFC, ECN and RDMA), and the dual-track architecture. This chapter has no CLI commands.",
      topicos: [
        {
          id: "dc",
          titulo: "What a data center is",
          blocos: [
            { tipo: "texto", html: "A <strong>DC</strong> is where an enterprise processes and stores large volumes of data: building, computing, communication and storage systems, data connections, environmental control, monitoring and security. For the enterprise, it is like an “expanded PC” that computes, stores and forwards data." },
            { tipo: "definicoes", itens: [
              ["Computing system", "Many servers; the “heart” of the DC."],
              ["Storage system", "Storage devices that keep the data."],
              ["DCN", "Data center network (switches, firewalls...) that connects computing and storage; every exchange between them goes through it."],
              ["DCI", "Data Center Interconnect: interconnection between two DCs."],
              ["SAN", "Storage Area Network: a fast dedicated network between servers and centralized storage."],
              ["Spine / Leaf", "Spine: DC backbone switch, fast IP forwarding. Leaf: access switch that connects servers and devices to the DCN."],
              ["FW / LB", "Firewall and load balancer."]
            ]},
            { tipo: "tabela", titulo: "Layers of a DC", cabecalho: ["Layer", "Content"], linhas: [
              ["L0", "Civil works and auxiliary facilities (equipment room buildings)"],
              ["L1", "Infrastructure: power, cooling, fire protection"],
              ["L2", "Hardware: servers, storage and network"],
              ["L3", "Platform: virtualization, cloud, big data, database, OS"],
              ["L4", "Industry service applications (finance, government, e-commerce...)"]
            ]},
            { tipo: "texto", html: "The course covers the DC from layer <strong>L2</strong> up." },
            { tipo: "prova", itens: [
              "Three hardware parts: computing, storage and DCN.",
              "Spine ≈ core, leaf ≈ access."
            ]}
          ]
        },
        {
          id: "evolucao",
          titulo: "Evolution of data centers",
          blocos: [
            { tipo: "tabela", titulo: "From supercomputer to cloud", cabecalho: ["Period", "Phase", "Scale"], linhas: [
              ["1940s", "Origin: the supercomputer's equipment room (ENIAC: 30 tons, 170 m²)", "1 server"],
              ["1960s", "Prototype: server farm, servers together with no network or management", "Several servers"],
              ["1990s", "DC debut: client/server architecture, servers in a separate room with cabling", "Hundreds"],
              ["2010s", "Boom: cloud and AI, DCs of up to 300,000 servers", "Tens of thousands or more"]
            ]},
            { tipo: "lista", titulo: "From one center to many (reliability)", ordenada: true, itens: [
              "Single DC.",
              "Primary DC + remote disaster recovery (DR).",
              "Two sites, three DCs: active-active in the same city (40–200 km) + DR in another city (&gt; 200 km).",
              "Multiple sites and DCs: core systems in active/standby and the rest all-active, with public and private cloud."
            ]},
            { tipo: "lista", titulo: "From physical machines to cloud", ordenada: true, itens: [
              "<strong>Physical machines</strong>: network configured by hand.",
              "<strong>VMs</strong>: separate computing/storage and network controllers; the network partly configures itself.",
              "<strong>Private cloud</strong>: the platform integrates computing, storage and network and delivers configurations through the controller.",
              "<strong>Public cloud</strong>: ready-to-use services (computing, storage, cloud applications)."
            ]},
            { tipo: "definicoes", itens: [
              ["Virtualization", "Several VMs on one physical server: better resource use and fast deployment. It can be computing, storage or network virtualization."],
              ["Public / private cloud", "Public: the provider's resources shared over the Internet. Private: dedicated to one organization, on-premises or hosted."],
              ["SaaS", "Software as a Service: the common cloud applications."]
            ]}
          ]
        },
        {
          id: "geral",
          titulo: "General-purpose computing and DCN evolution",
          blocos: [
            { tipo: "tabela", titulo: "Two DC scenarios", cabecalho: ["", "General-purpose", "Intelligent"], linhas: [
              ["Core", "CPU (few, very strong cores)", "GPU and accelerator chips (many cores)"],
              ["Tasks", "Varied, with complex logic; prioritizes flexibility", "Massive, simple, repetitive and parallel; prioritizes throughput"],
              ["Examples", "Web servers, enterprise databases", "AI training and inference, scientific computing"]
            ]},
            { tipo: "tabela", titulo: "Three versions of the general-purpose DCN", cabecalho: ["Version", "Technology", "Characteristics"], linhas: [
              ["DCN 1.0", "STP + VRRP", "Basic reliability; STP blocks ports and lowers link utilization; east-west Layer 3 traffic over a non-optimal path"],
              ["DCN 2.0", "M-LAG", "Servers connected by cross-device link bundling; all links load-balance; limited scale"],
              ["DCN 3.0 (current)", "Spine-leaf + VXLAN", "Load balancing on all links, 4 or more spines, optimal path for east-west traffic"]
            ]},
            { tipo: "texto", html: "TRILL was a Layer 2 transition technology, seldom used because it is hard to deploy. In general-purpose computing, one client request triggers dozens of calls between servers: intense, latency-sensitive <strong>east-west</strong> traffic (microseconds)." },
            { tipo: "tabela", titulo: "General-purpose computing requirements", cabecalho: ["Requirement", "Solution"], linhas: [
              ["Elastic scalability", "Spine-leaf architecture"],
              ["High aggregate bandwidth and high availability", "M-LAG"],
              ["User isolation (VLAN has only 12 bits, 4096 IDs)", "VXLAN (24-bit VNI, ~16 million)"],
              ["Wider VM migration (a VM only migrates within its VLAN)", "VXLAN (large Layer 2)"],
              ["Automatic network configuration", "VXLAN + EVPN and an SDN controller"]
            ]},
            { tipo: "prova", itens: [
              "DCN 1.0 = STP + VRRP; 2.0 = M-LAG; 3.0 = spine-leaf + VXLAN.",
              "Isolating many tenants: VXLAN."
            ]}
          ]
        },
        {
          id: "tecnologias",
          titulo: "Spine-leaf, M-LAG and VXLAN",
          blocos: [
            { tipo: "definicoes", itens: [
              ["Spine-leaf", "Each leaf connects to <strong>all</strong> spines (full-mesh between levels), with no east-west links at the same level. It resembles a modular switch: leaf ≈ LPU, spine ≈ SFU. The number of spines (4 or more) depends on the leafs' uplink ports; it can grow to three levels."],
              ["M-LAG", "Link aggregation (Eth-Trunk) <strong>across devices</strong>: the server “thinks” it is connected to a single device. It raises reliability from board level to device level, with more bandwidth and backup. Recommended for servers and firewalls."],
              ["VXLAN", "A tunnel that isolates users by <strong>VNI</strong> (24 bits, up to ~16 million) and builds a <strong>large Layer 2</strong> over any routed IP network, allowing VMs to migrate between sites."],
              ["VTEP", "VXLAN Tunnel Endpoint: encapsulates and decapsulates VXLAN packets."],
              ["EVPN", "Control plane that creates VXLAN tunnels and discovers VTEPs automatically and advertises host information, avoiding the flooding of static VXLAN."],
              ["SDN", "Separates the control and data planes; a central controller delivers configurations and integrates with the cloud."],
              ["Overlay / underlay", "Underlay: the physical IP network. Overlay: VXLAN virtual networks on top of it, one per user (VNI); services run on the overlay."]
            ]},
            { tipo: "prova", itens: [
              "VLAN ID 12 bits vs. VNI 24 bits.",
              "In spine-leaf there are no links between nodes at the same level.",
              "VXLAN + EVPN = automatic tunnels and VTEP discovery."
            ]}
          ]
        },
        {
          id: "inteligente",
          titulo: "Intelligent computing and lossless networks",
          blocos: [
            { tipo: "texto", html: "Because GPU power grows more slowly than AI demand, <strong>AI clusters</strong> are used. Training creates bursts and <strong>incast</strong> (many-to-one, e.g. workers sending to the parameter server), causing loss, congestion and imbalance, which increases the flow completion time (FCT). The traffic pattern is <strong>all-to-all</strong>: at the end of each iteration all GPUs synchronize, and the slowest GPU holds up all of them (synchronization barrier)." },
            { tipo: "definicoes", itens: [
              ["Dragonfly", "Alternative to spine-leaf: groups with full-mesh between groups and within a group, network diameter of 2–3 hops, lower cost and latency. For clusters of tens to hundreds of thousands of nodes; spine-leaf suits up to a few thousand."],
              ["Bandwidth per port", "AI training needs 400 Gbit/s or even 800 Gbit/s per port."],
              ["PFC", "Priority-based Flow Control: when the buffer of a priority queue at the receiver passes the threshold, it sends a PFC frame and the sender <strong>stops</strong>; below the stop threshold, it sends the PFC-stop frame and sending resumes."],
              ["ECN", "Explicit Congestion Notification: the congested device <strong>marks</strong> the packets; the server that receives them sends <strong>CNPs</strong> to the client, which <strong>lowers its rate</strong>. End to end, it avoids drops."],
              ["RDMA", "Remote Direct Memory Access: the NIC reads/writes directly into remote memory, bypassing the kernel; reduces latency and CPU use."],
              ["RoCE", "RDMA over Converged Ethernet: RDMA over standard Ethernet (NIC with support); <strong>RoCEv2</strong> is the most used."]
            ]},
            { tipo: "alerta", html: "Exam point: <strong>simply adding bandwidth does not create a lossless network</strong>. The material says this is economically unsustainable and that the effective solution is to manage traffic with lossless technologies, <strong>PFC and ECN</strong> being the two most fundamental." },
            { tipo: "texto", html: "Service networks are usually lossy TCP/IP networks; HPC and AI training networks are closed and lossless, with two- or three-level spine-leaf depending on scale." },
            { tipo: "prova", itens: [
              "Three requirements: top bandwidth per port, lossless network and ultra-low latency (RDMA).",
              "PFC acts between two nodes (stops sending); ECN is end to end (lowers the rate).",
              "Dragonfly for ultra-large clusters."
            ]}
          ]
        },
        {
          id: "dual-track",
          titulo: "Dual-track architecture",
          blocos: [
            { tipo: "texto", html: "In future DCs, general-purpose and intelligent computing clusters share the infrastructure (power, cooling) but have <strong>separate network planes</strong>: this is the <strong>dual-track architecture</strong>. The service platform sends each task to its own resource pool: physical coexistence with logical isolation." },
            { tipo: "lista", itens: [
              "The general-purpose network is like a city's “arteries” (service continuity); the intelligent one is a dedicated “racetrack” (maximum performance).",
              "The two are <strong>complementary</strong>, not substitutes.",
              "Unified resource scheduling reduces construction and O&amp;M costs."
            ]},
            { tipo: "prova", itens: [
              "Dual-track: shared infrastructure, separate networks."
            ]}
          ]
        }
      ]
    },
//@pt:flashcards
    // Capítulo 16
    { id: "c16-f01", cap: "cap16", topico: "dc", frente: "Três partes do hardware de um DC?", verso: "Sistema de computação (servidores), sistema de armazenamento e DCN (rede que os interliga)." },
    { id: "c16-f02", cap: "cap16", topico: "dc", frente: "O que são DCI e SAN?", verso: "DCI: interligação entre dois DCs. SAN: rede dedicada e rápida entre servidores e storage centralizado." },
    { id: "c16-f03", cap: "cap16", topico: "dc", frente: "Spine e leaf correspondem a quê no campus?", verso: "Spine ≈ switch de núcleo (backbone); leaf ≈ switch de acesso." },
    { id: "c16-f04", cap: "cap16", topico: "dc", frente: "As cinco camadas L0 a L4 de um DC?", verso: "L0 obras civis, L1 infraestrutura (energia, refrigeração), L2 hardware, L3 plataforma (virtualização, nuvem), L4 aplicações." },
    { id: "c16-f05", cap: "cap16", topico: "evolucao", frente: "Quatro fases da implantação de serviços no DC?", verso: "Máquinas físicas → VMs → nuvem privada → nuvem pública." },
    { id: "c16-f06", cap: "cap16", topico: "geral", frente: "CPU x GPU nos cenários de DC?", verso: "CPU: poucos núcleos fortes, tarefas variadas e complexas (uso geral). GPU: milhares de núcleos, tarefas simples em paralelo (computação inteligente)." },
    { id: "c16-f07", cap: "cap16", topico: "geral", frente: "Tecnologias das DCN 1.0, 2.0 e 3.0?", verso: "1.0: STP + VRRP. 2.0: M-LAG. 3.0 (atual): spine-leaf + VXLAN." },
    { id: "c16-f08", cap: "cap16", topico: "geral", frente: "Tipo de tráfego típico na computação de uso geral?", verso: "Leste-oeste intenso entre servidores, sensível à latência." },
    { id: "c16-f09", cap: "cap16", topico: "tecnologias", frente: "Características do spine-leaf?", verso: "Cada leaf liga-se a todos os spines; não há links no mesmo nível; 4 ou mais spines; pode ter três níveis." },
    { id: "c16-f10", cap: "cap16", topico: "tecnologias", frente: "O que é M-LAG?", verso: "Agregação de links entre dispositivos: o servidor vê um só equipamento; dá mais banda e alta disponibilidade." },
    { id: "c16-f11", cap: "cap16", topico: "tecnologias", frente: "Tamanho do VNI do VXLAN e quantos usuários suporta?", verso: "24 bits, cerca de 16 milhões (a VLAN tem 12 bits)." },
    { id: "c16-f12", cap: "cap16", topico: "tecnologias", frente: "Para que o EVPN é combinado ao VXLAN?", verso: "Para criar túneis e descobrir VTEPs automaticamente e anunciar hosts, evitando a inundação do VXLAN estático." },
    { id: "c16-f13", cap: "cap16", topico: "tecnologias", frente: "Overlay x underlay?", verso: "Underlay: rede IP física. Overlay: redes virtuais VXLAN sobre ela, uma por usuário; os serviços rodam no overlay." },
    { id: "c16-f14", cap: "cap16", topico: "inteligente", frente: "O que é incast?", verso: "Comunicação muitos-para-um (ex.: workers enviando ao servidor de parâmetros), que causa congestionamento." },
    { id: "c16-f15", cap: "cap16", topico: "inteligente", frente: "Vantagem da arquitetura dragonfly?", verso: "Diâmetro de 2–3 saltos, menor custo e latência; para clusters ultragrandes (dezenas a centenas de milhares de nós)." },
    { id: "c16-f16", cap: "cap16", topico: "inteligente", frente: "Como o PFC funciona?", verso: "Se o buffer de uma fila do receptor passa do limiar, ele envia quadro PFC e o transmissor para; abaixo do limiar de parada, manda retomar." },
    { id: "c16-f17", cap: "cap16", topico: "inteligente", frente: "Como o ECN funciona?", verso: "O dispositivo congestionado marca os pacotes; o servidor envia CNPs ao cliente, que reduz a taxa de envio." },
    { id: "c16-f18", cap: "cap16", topico: "inteligente", frente: "O que é RDMA e RoCEv2?", verso: "RDMA: acesso direto à memória remota pela NIC, sem kernel. RoCEv2: o RDMA sobre Ethernet mais usado." },
    { id: "c16-f19", cap: "cap16", topico: "dual-track", frente: "O que é a arquitetura dual-track?", verso: "Clusters de uso geral e inteligentes com infraestrutura comum, mas planos de rede separados." },
//@en:flashcards
    // Chapter 16
    { id: "c16-f01", cap: "cap16", topico: "dc", frente: "Three hardware parts of a DC?", verso: "Computing system (servers), storage system and DCN (the network that connects them)." },
    { id: "c16-f02", cap: "cap16", topico: "dc", frente: "What are DCI and SAN?", verso: "DCI: interconnection between two DCs. SAN: fast dedicated network between servers and centralized storage." },
    { id: "c16-f03", cap: "cap16", topico: "dc", frente: "What do spine and leaf correspond to on a campus?", verso: "Spine ≈ core (backbone) switch; leaf ≈ access switch." },
    { id: "c16-f04", cap: "cap16", topico: "dc", frente: "The five layers L0 to L4 of a DC?", verso: "L0 civil works, L1 infrastructure (power, cooling), L2 hardware, L3 platform (virtualization, cloud), L4 applications." },
    { id: "c16-f05", cap: "cap16", topico: "evolucao", frente: "Four phases of service deployment in a DC?", verso: "Physical machines → VMs → private cloud → public cloud." },
    { id: "c16-f06", cap: "cap16", topico: "geral", frente: "CPU vs. GPU in DC scenarios?", verso: "CPU: few strong cores, varied and complex tasks (general-purpose). GPU: thousands of cores, simple parallel tasks (intelligent computing)." },
    { id: "c16-f07", cap: "cap16", topico: "geral", frente: "Technologies of DCN 1.0, 2.0 and 3.0?", verso: "1.0: STP + VRRP. 2.0: M-LAG. 3.0 (current): spine-leaf + VXLAN." },
    { id: "c16-f08", cap: "cap16", topico: "geral", frente: "Typical traffic type in general-purpose computing?", verso: "Intense, latency-sensitive east-west traffic between servers." },
    { id: "c16-f09", cap: "cap16", topico: "tecnologias", frente: "Characteristics of spine-leaf?", verso: "Each leaf connects to all spines; no links at the same level; 4 or more spines; it can have three levels." },
    { id: "c16-f10", cap: "cap16", topico: "tecnologias", frente: "What is M-LAG?", verso: "Link aggregation across devices: the server sees a single device; it gives more bandwidth and high availability." },
    { id: "c16-f11", cap: "cap16", topico: "tecnologias", frente: "Size of the VXLAN VNI and how many users it supports?", verso: "24 bits, about 16 million (a VLAN has 12 bits)." },
    { id: "c16-f12", cap: "cap16", topico: "tecnologias", frente: "Why is EVPN combined with VXLAN?", verso: "To create tunnels and discover VTEPs automatically and advertise hosts, avoiding the flooding of static VXLAN." },
    { id: "c16-f13", cap: "cap16", topico: "tecnologias", frente: "Overlay vs. underlay?", verso: "Underlay: the physical IP network. Overlay: VXLAN virtual networks on top of it, one per user; services run on the overlay." },
    { id: "c16-f14", cap: "cap16", topico: "inteligente", frente: "What is incast?", verso: "Many-to-one communication (e.g. workers sending to the parameter server), which causes congestion." },
    { id: "c16-f15", cap: "cap16", topico: "inteligente", frente: "Advantage of the dragonfly architecture?", verso: "Diameter of 2–3 hops, lower cost and latency; for ultra-large clusters (tens to hundreds of thousands of nodes)." },
    { id: "c16-f16", cap: "cap16", topico: "inteligente", frente: "How does PFC work?", verso: "If a receiver queue's buffer passes the threshold, it sends a PFC frame and the sender stops; below the stop threshold, it tells it to resume." },
    { id: "c16-f17", cap: "cap16", topico: "inteligente", frente: "How does ECN work?", verso: "The congested device marks packets; the server sends CNPs to the client, which lowers its sending rate." },
    { id: "c16-f18", cap: "cap16", topico: "inteligente", frente: "What are RDMA and RoCEv2?", verso: "RDMA: direct access to remote memory by the NIC, bypassing the kernel. RoCEv2: the most used RDMA over Ethernet." },
    { id: "c16-f19", cap: "cap16", topico: "dual-track", frente: "What is the dual-track architecture?", verso: "General-purpose and intelligent clusters with shared infrastructure but separate network planes." },
//@pt:questoes
    // Capítulo 16
    { id: "c16-q01", cap: "cap16", topico: "tecnologias", tipo: "unica", fonte: "Quiz do material",
      enunciado: "No cenário de computação de uso geral do data center, qual tecnologia é usada para isolar vários tenants?",
      opcoes: ["VXLAN", "M-LAG", "RDMA", "PFC"], correta: [0],
      explicacao: "O VXLAN isola usuários pelo VNI de 24 bits (até ~16 milhões). M-LAG dá banda e disponibilidade; RDMA e PFC são da computação inteligente." },
    { id: "c16-q02", cap: "cap16", topico: "inteligente", tipo: "vf", fonte: "Quiz do material",
      enunciado: "Na rede de computação inteligente do data center, quando há congestionamento, basta aumentar continuamente a banda da rede para obter uma rede sem perdas.",
      correta: false,
      explicacao: "Falso. Aumentar a banda é economicamente insustentável; a solução é gerenciar o tráfego com técnicas sem perdas, como PFC e ECN." },
    { id: "c16-q03", cap: "cap16", topico: "geral", tipo: "unica", fonte: "Gerada a partir do material",
      enunciado: "Qual combinação define a DCN 3.0, a atual nos cenários de uso geral?",
      opcoes: ["STP + VRRP", "M-LAG", "Spine-leaf + VXLAN", "TRILL"], correta: [2],
      explicacao: "DCN 1.0 = STP + VRRP; DCN 2.0 = M-LAG; DCN 3.0 = spine-leaf + VXLAN. TRILL foi uma tecnologia de transição pouco usada." },
    { id: "c16-q04", cap: "cap16", topico: "tecnologias", tipo: "lacuna", fonte: "Gerada a partir do material",
      enunciado: "O identificador VNI do VXLAN tem ______ bits.",
      correta: ["24"],
      explicacao: "24 bits, cerca de 16 milhões de redes isoladas, contra os 12 bits do VLAN ID." },
    { id: "c16-q05", cap: "cap16", topico: "tecnologias", tipo: "vf", fonte: "Gerada a partir do material",
      enunciado: "Na arquitetura spine-leaf, as leafs também se ligam diretamente entre si para encurtar o caminho leste-oeste.",
      correta: false,
      explicacao: "Falso. Cada leaf se liga a todos os spines, e não há links entre nós do mesmo nível." },
    { id: "c16-q06", cap: "cap16", topico: "tecnologias", tipo: "unica", fonte: "Gerada a partir do material",
      enunciado: "Qual tecnologia faz o servidor enxergar dois switches leaf como um único dispositivo, somando banda e dando backup?",
      opcoes: ["VXLAN", "M-LAG", "EVPN", "ECN"], correta: [1],
      explicacao: "O M-LAG agrega links entre dispositivos; o servidor “acha” que está ligado a um só equipamento." },
    { id: "c16-q07", cap: "cap16", topico: "inteligente", tipo: "multipla", fonte: "Gerada a partir do material",
      enunciado: "Quais são requisitos da computação inteligente sobre a DCN, segundo o material?",
      opcoes: ["Banda máxima por porta (400/800 Gbit/s)", "Rede sem perdas", "Latência ultrabaixa (RDMA)", "Isolamento por VLAN de 12 bits"], correta: [0, 1, 2],
      explicacao: "Os três requisitos são banda por porta, rede sem perdas e latência ultrabaixa. O isolamento de tenants é tema do uso geral, e com VXLAN." },
    { id: "c16-q08", cap: "cap16", topico: "inteligente", tipo: "unica", fonte: "Gerada a partir do material",
      enunciado: "Qual mecanismo faz o dispositivo congestionado marcar os pacotes para que o destino envie CNPs e a origem reduza a taxa?",
      opcoes: ["PFC", "ECN", "RDMA", "M-LAG"], correta: [1],
      explicacao: "ECN é fim a fim: marcação → CNP → redução da taxa. O PFC age entre dois nós, pausando o envio." },
    { id: "c16-q09", cap: "cap16", topico: "inteligente", tipo: "unica", fonte: "Gerada a partir do material",
      enunciado: "Para clusters de IA com centenas de milhares de nós, qual arquitetura o material aponta como opção de menor diâmetro e custo?",
      opcoes: ["Spine-leaf de dois níveis", "Dragonfly", "Três camadas com STP", "M-LAG"], correta: [1],
      explicacao: "O dragonfly reduz o diâmetro para 2–3 saltos e controla o crescimento dos switches centrais; o spine-leaf atende até alguns milhares de nós." },
    { id: "c16-q10", cap: "cap16", topico: "dual-track", tipo: "lacuna", fonte: "Gerada a partir do material",
      enunciado: "A arquitetura em que clusters de uso geral e inteligentes compartilham infraestrutura, mas têm planos de rede separados, chama-se ______.",
      correta: ["dual-track", "dual track"],
      explicacao: "Dual-track: coexistência física com isolamento lógico; as duas redes são complementares." },
//@en:questoes
    // Chapter 16
    { id: "c16-q01", cap: "cap16", topico: "tecnologias", tipo: "unica", fonte: "Material quiz",
      enunciado: "In the data center general-purpose computing scenario, which technology is used to isolate multiple tenants?",
      opcoes: ["VXLAN", "M-LAG", "RDMA", "PFC"], correta: [0],
      explicacao: "VXLAN isolates users with the 24-bit VNI (up to ~16 million). M-LAG provides bandwidth and availability; RDMA and PFC belong to intelligent computing." },
    { id: "c16-q02", cap: "cap16", topico: "inteligente", tipo: "vf", fonte: "Material quiz",
      enunciado: "On the data center intelligent computing network, when congestion occurs, simply increasing network bandwidth continuously can achieve a lossless network.",
      correta: false,
      explicacao: "False. Adding bandwidth is economically unsustainable; the solution is to manage traffic with lossless technologies such as PFC and ECN." },
    { id: "c16-q03", cap: "cap16", topico: "geral", tipo: "unica", fonte: "Generated from the material",
      enunciado: "Which combination defines DCN 3.0, the current one in general-purpose scenarios?",
      opcoes: ["STP + VRRP", "M-LAG", "Spine-leaf + VXLAN", "TRILL"], correta: [2],
      explicacao: "DCN 1.0 = STP + VRRP; DCN 2.0 = M-LAG; DCN 3.0 = spine-leaf + VXLAN. TRILL was a seldom-used transition technology." },
    { id: "c16-q04", cap: "cap16", topico: "tecnologias", tipo: "lacuna", fonte: "Generated from the material",
      enunciado: "The VXLAN VNI identifier has ______ bits.",
      correta: ["24"],
      explicacao: "24 bits, about 16 million isolated networks, versus the 12 bits of the VLAN ID." },
    { id: "c16-q05", cap: "cap16", topico: "tecnologias", tipo: "vf", fonte: "Generated from the material",
      enunciado: "In the spine-leaf architecture, leafs also connect directly to each other to shorten the east-west path.",
      correta: false,
      explicacao: "False. Each leaf connects to all spines, and there are no links between nodes at the same level." },
    { id: "c16-q06", cap: "cap16", topico: "tecnologias", tipo: "unica", fonte: "Generated from the material",
      enunciado: "Which technology makes a server see two leaf switches as a single device, adding bandwidth and providing backup?",
      opcoes: ["VXLAN", "M-LAG", "EVPN", "ECN"], correta: [1],
      explicacao: "M-LAG aggregates links across devices; the server “thinks” it is connected to a single device." },
    { id: "c16-q07", cap: "cap16", topico: "inteligente", tipo: "multipla", fonte: "Generated from the material",
      enunciado: "Which are intelligent computing requirements on the DCN, according to the material?",
      opcoes: ["Top bandwidth per port (400/800 Gbit/s)", "Lossless network", "Ultra-low latency (RDMA)", "Isolation with 12-bit VLANs"], correta: [0, 1, 2],
      explicacao: "The three requirements are bandwidth per port, a lossless network and ultra-low latency. Tenant isolation is a general-purpose topic, and done with VXLAN." },
    { id: "c16-q08", cap: "cap16", topico: "inteligente", tipo: "unica", fonte: "Generated from the material",
      enunciado: "Which mechanism makes the congested device mark packets so the destination sends CNPs and the source lowers its rate?",
      opcoes: ["PFC", "ECN", "RDMA", "M-LAG"], correta: [1],
      explicacao: "ECN is end to end: marking → CNP → rate reduction. PFC acts between two nodes, pausing transmission." },
    { id: "c16-q09", cap: "cap16", topico: "inteligente", tipo: "unica", fonte: "Generated from the material",
      enunciado: "For AI clusters with hundreds of thousands of nodes, which architecture does the material point to as the lower-diameter, lower-cost option?",
      opcoes: ["Two-level spine-leaf", "Dragonfly", "Three tiers with STP", "M-LAG"], correta: [1],
      explicacao: "Dragonfly cuts the diameter to 2–3 hops and controls the growth of core switches; spine-leaf serves up to a few thousand nodes." },
    { id: "c16-q10", cap: "cap16", topico: "dual-track", tipo: "lacuna", fonte: "Generated from the material",
      enunciado: "The architecture in which general-purpose and intelligent clusters share infrastructure but have separate network planes is called ______.",
      correta: ["dual-track", "dual track"],
      explicacao: "Dual-track: physical coexistence with logical isolation; the two networks are complementary." },
//@pt:glossario
    { termo: "DCN", nome: "Data Center Network", definicao: "Rede do data center que liga computação e armazenamento; atual (DCN 3.0) em spine-leaf + VXLAN.", cap: "cap16" },
    { termo: "Spine-leaf", nome: "Arquitetura spine-leaf", definicao: "Cada leaf (acesso) se liga a todos os spines (backbone), sem links no mesmo nível; escalável.", cap: "cap16" },
    { termo: "M-LAG", nome: "Multichassis Link Aggregation Group", definicao: "Agregação de links entre dois dispositivos; o servidor vê um só equipamento.", cap: "cap16" },
    { termo: "VXLAN", nome: "Virtual Extensible LAN", definicao: "Túnel que cria uma camada 2 grande sobre IP e isola usuários pelo VNI de 24 bits.", cap: "cap16" },
    { termo: "VTEP", nome: "VXLAN Tunnel Endpoint", definicao: "Ponto que encapsula e desencapsula pacotes VXLAN.", cap: "cap16" },
    { termo: "EVPN", nome: "Ethernet Virtual Private Network", definicao: "Plano de controle do VXLAN: túneis e VTEPs automáticos e anúncio de hosts.", cap: "cap16" },
    { termo: "PFC", nome: "Priority-based Flow Control", definicao: "Pausa o envio de uma fila de prioridade quando o buffer do receptor passa do limiar.", cap: "cap16" },
    { termo: "ECN", nome: "Explicit Congestion Notification", definicao: "Marca pacotes em congestionamento; o destino envia CNPs e a origem reduz a taxa.", cap: "cap16" },
    { termo: "RDMA / RoCE", nome: "Remote Direct Memory Access / RDMA over Converged Ethernet", definicao: "Acesso direto à memória remota pela NIC, sem kernel; RoCEv2 é o mais usado sobre Ethernet.", cap: "cap16" },
//@en:glossario
    { termo: "DCN", nome: "Data Center Network", definicao: "The data center network that connects computing and storage; today (DCN 3.0) spine-leaf + VXLAN.", cap: "cap16" },
    { termo: "Spine-leaf", nome: "Spine-leaf architecture", definicao: "Each leaf (access) connects to all spines (backbone), with no links at the same level; scalable.", cap: "cap16" },
    { termo: "M-LAG", nome: "Multichassis Link Aggregation Group", definicao: "Link aggregation across two devices; the server sees a single device.", cap: "cap16" },
    { termo: "VXLAN", nome: "Virtual Extensible LAN", definicao: "Tunnel that builds a large Layer 2 over IP and isolates users by the 24-bit VNI.", cap: "cap16" },
    { termo: "VTEP", nome: "VXLAN Tunnel Endpoint", definicao: "Point that encapsulates and decapsulates VXLAN packets.", cap: "cap16" },
    { termo: "EVPN", nome: "Ethernet Virtual Private Network", definicao: "VXLAN control plane: automatic tunnels and VTEPs and host advertisement.", cap: "cap16" },
    { termo: "PFC", nome: "Priority-based Flow Control", definicao: "Pauses a priority queue's sending when the receiver's buffer passes the threshold.", cap: "cap16" },
    { termo: "ECN", nome: "Explicit Congestion Notification", definicao: "Marks packets during congestion; the destination sends CNPs and the source lowers its rate.", cap: "cap16" },
    { termo: "RDMA / RoCE", nome: "Remote Direct Memory Access / RDMA over Converged Ethernet", definicao: "Direct access to remote memory by the NIC, bypassing the kernel; RoCEv2 is the most used over Ethernet.", cap: "cap16" },
//@pt:comparacoes
    { titulo: "Computação de uso geral x inteligente", cap: "cap16", cabecalho: ["", "Uso geral", "Inteligente"], linhas: [
      ["Processador", "CPU", "GPU e aceleradores"],
      ["Tráfego", "Leste-oeste, muitas chamadas pequenas", "All-to-all, rajadas e incast"],
      ["Arquitetura", "Spine-leaf", "Spine-leaf ou dragonfly"],
      ["Tecnologias", "M-LAG, VXLAN, EVPN, SDN", "PFC, ECN, RDMA/RoCEv2, portas 400/800GE"],
      ["Rede", "Com perdas (TCP/IP)", "Sem perdas"]
    ]},
    { titulo: "PFC x ECN", cap: "cap16", cabecalho: ["", "PFC", "ECN"], linhas: [
      ["Alcance", "Entre dois nós vizinhos", "Fim a fim"],
      ["Gatilho", "Buffer de uma fila de prioridade passa do limiar", "Buffer passa do limiar de ECN"],
      ["Ação", "Receptor manda quadro PFC e o transmissor para", "Pacotes marcados; destino envia CNP; origem reduz a taxa"]
    ]},
//@en:comparacoes
    { titulo: "General-purpose vs. intelligent computing", cap: "cap16", cabecalho: ["", "General-purpose", "Intelligent"], linhas: [
      ["Processor", "CPU", "GPU and accelerators"],
      ["Traffic", "East-west, many small calls", "All-to-all, bursts and incast"],
      ["Architecture", "Spine-leaf", "Spine-leaf or dragonfly"],
      ["Technologies", "M-LAG, VXLAN, EVPN, SDN", "PFC, ECN, RDMA/RoCEv2, 400/800GE ports"],
      ["Network", "Lossy (TCP/IP)", "Lossless"]
    ]},
    { titulo: "PFC vs. ECN", cap: "cap16", cabecalho: ["", "PFC", "ECN"], linhas: [
      ["Scope", "Between two neighbor nodes", "End to end"],
      ["Trigger", "A priority queue's buffer passes the threshold", "Buffer passes the ECN threshold"],
      ["Action", "Receiver sends a PFC frame and the sender stops", "Packets marked; destination sends CNP; source lowers its rate"]
    ]},
