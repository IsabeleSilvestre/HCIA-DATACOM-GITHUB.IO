//@en:capitulos
    /* ============================== CHAPTER 1 ============================== */
    {
      id: "cap01",
      numero: 1,
      titulo: "Data communication network basics",
      fonte: "HCIA-Datacom V2.0, course “Data Communication Network Basics”",
      introducao: "Concepts of communication and of the data communication (datacom) network, topologies, network types, devices and their roles, how information is transmitted, and the role of the network engineer.",
      topicos: [
        {
          id: "comunicacao",
          titulo: "Communication and the data communication network",
          blocos: [
            { tipo: "texto", html: "<strong>Communication</strong> is the transfer and exchange of information between two or more points through some medium. In this course, communication means transmitting information over a <strong>data communication network</strong> (datacom network)." },
            { tipo: "definicoes", itens: [
              ["Source", "The device that sends the information, such as the user's computer or mobile phone."],
              ["Channel", "The medium the information travels through: physical (cable, optical fiber) or wireless (radio waves)."],
              ["Destination", "The device that receives the information."],
              ["Information", "The content being transmitted: voice, text, images, data."],
              ["Communication protocol", "Rules agreed between the parties (encoding, standard) so the information is encoded, transmitted and decoded correctly."]
            ]},
            { tipo: "lista", titulo: "Evolution of communication technologies", itens: [
              "<strong>Ancient times:</strong> visual and sound signals (beacon fires, drums) and postal mail. Little information, short distance or very slow.",
              "<strong>Electrical era:</strong> telegraph (1830s), telephone (1870s), radio (1890s).",
              "<strong>Information era:</strong> ARPANET and adoption of TCP/IP (1960s to 1990s); mobile communication: 1G analog voice, 2G digital voice and SMS, 3G mobile Internet, 4G mobile broadband, 5G very high speed, ultra-low latency and massive connectivity.",
              "<strong>Internet of Everything (IoE):</strong> 5G-A/5.5G, 6G expected around 2030, integration of IoT and AI."
            ]},
            { tipo: "texto", html: "<strong>Network communication</strong> is the exchange of information between terminals over a data network. Two computers connected by a single cable already form the simplest network. The <strong>Internet</strong> is the largest computer network in the world; its predecessor, ARPANET, appeared in 1969." },
            { tipo: "texto", html: "A datacom network is made up of routers, switches, firewalls, wireless access controllers (<strong>WACs</strong>), access points (<strong>APs</strong>), PCs, network printers, servers and so on. Its basic function is to <strong>implement data communication</strong>." },
            { tipo: "prova", itens: [
              "The three elements of a communication system: source, channel and destination.",
              "Sending an e-mail and transferring files over a network cable are network communication; drum signals and carrier pigeons are not."
            ]}
          ]
        },
        {
          id: "topologia",
          titulo: "Network topologies",
          blocos: [
            { tipo: "texto", html: "A <strong>network topology</strong> is the way devices are interconnected by transmission media. A topology diagram describes the <strong>physical or logical</strong> structure of the network and is essential in network engineering." },
            { tipo: "tabela", titulo: "Topology types", cabecalho: ["Topology", "What it looks like", "Advantage", "Disadvantage"], linhas: [
              ["Bus", "All nodes attached to one bus (e.g. coaxial cable)", "Easy to install, few cables; one node failing usually does not bring the network down", "A bus failure takes everything down; every node receives what one node sends (insecure)"],
              ["Star", "All nodes attached to a central node", "Easy to add nodes; traffic goes through the center, which makes monitoring easy", "If the central node fails, the network goes down"],
              ["Ring", "Nodes connected in a closed ring", "Fewer cables", "Adding a node requires opening the ring"],
              ["Tree", "Hierarchical star", "Connects several stars quickly, easy to expand", "The higher the failed node, the bigger the impact"],
              ["Full-mesh", "Every node connected to every other node", "High reliability and efficiency", "Many ports and cables; expensive and hard to scale"],
              ["Partial-mesh", "Only the key nodes interconnected", "Cheaper than full-mesh", "Less reliable than full-mesh"]
            ]},
            { tipo: "texto", html: "Real networks usually <strong>combine</strong> topologies to balance cost, performance and reliability." },
            { tipo: "prova", itens: [
              "Match each topology with its advantage and disadvantage, especially star (single point of failure at the center) and full-mesh (expensive, most reliable).",
              "A tree is a hierarchical star."
            ]}
          ]
        },
        {
          id: "tipos",
          titulo: "Network types: LAN, MAN, WAN, enterprise and carrier",
          blocos: [
            { tipo: "texto", html: "Networks are classified in two main ways: by <strong>geographic coverage</strong> (LAN, MAN, WAN) and by <strong>operating entity</strong> (enterprise network, carrier network)." },
            { tipo: "tabela", titulo: "By geographic coverage", cabecalho: ["", "LAN", "MAN", "WAN"], linhas: [
              ["Coverage", "Up to a few kilometers (home, building, campus)", "University campus or city", "Tens to thousands of km, across cities or countries"],
              ["Role", "Connect nearby terminals", "Connect hosts, databases and LANs in the same city", "Connect distant LANs or MANs"],
              ["Technologies", "Ethernet, Wi-Fi", "Similar to LAN: Ethernet (10/100 Gbit/s), WiMAX", "PPP, MPLS, SRv6"],
              ["Examples", "Office, Internet café, home", "Broadband MAN, education MAN, government network", "Internet"]
            ]},
            { tipo: "tabela", titulo: "By operating entity", cabecalho: ["", "Enterprise network", "Carrier network"], linhas: [
              ["What it is", "Private network built and maintained by an organization (company, government, school)", "Public infrastructure of a telecom provider that sells services to customers"],
              ["Technologies", "Ethernet (VLAN, VPN), Wi-Fi, firewall", "BGP, MPLS, 5G core"],
              ["Examples", "Campus networks, data center networks, private backbone (WAN)", "Internet backbone, 4G/5G mobile networks, private lines (MPLS VPN, SD-WAN)"]
            ]},
            { tipo: "alerta", html: "In this course, unless stated otherwise, “network” means an <strong>enterprise network</strong>." },
            { tipo: "prova", itens: [
              "Classify LAN, MAN and WAN by coverage and by technology (PPP, MPLS and SRv6 are WAN technologies).",
              "Know the two classification criteria: geographic coverage and operating entity."
            ]}
          ]
        },
        {
          id: "dispositivos",
          titulo: "Network devices and their functions",
          blocos: [
            { tipo: "definicoes", itens: [
              ["Switch", "The central device of a datacom network: forwards <strong>frames</strong> inside the LAN by looking at the <strong>destination MAC address</strong>. It can be fixed (access layer) or modular (campus core); campus or data center switch."],
              ["Router", "Forwards <strong>packets</strong>, choosing the path by the <strong>destination IP address</strong>. Types: backbone, metropolitan and access (campus egress to the WAN/Internet). Functions: maintain a routing table, discover routes and select paths, forward data, WAN access, NAT and security."],
              ["Firewall", "Security device usually installed at the <strong>network egress</strong>, isolating the internal network from the external one. It isolates networks of different security levels, performs access control, authenticates users, and provides remote access, encryption, VPN and NAT."],
              ["WLAN", "Wireless local area network. Wi-Fi is the WLAN technology based on the <strong>IEEE 802.11</strong> standard."],
              ["WAC", "Wireless access controller. It sits at the aggregation or core layer and manages the APs."]
            ]},
            { tipo: "tabela", titulo: "AP working modes", cabecalho: ["Mode", "How it works", "Suited to"], linhas: [
              ["Fat AP", "Works on its own, configured individually, basic functions, low cost", "Home use"],
              ["Fit AP", "Needs a WAC, which manages and configures all the APs", "Medium and large enterprises"],
              ["Cloud AP", "Managed by a cloud platform, plug-and-play", "Small and medium enterprises"]
            ]},
            { tipo: "texto", html: "In a typical campus, the equipment room holds the egress devices (router and firewall) and the core devices (core switch and WAC). On each floor, an <strong>access switch</strong> connects the APs and the wired terminals. Modern devices combine functions: a switch can route and a router can have security and wireless functions." },
            { tipo: "prova", itens: [
              "A switch decides by destination MAC; a router decides by destination IP.",
              "Difference between Fat AP, Fit AP (needs a WAC) and Cloud AP (needs a cloud platform)."
            ]}
          ]
        },
        {
          id: "composicao",
          titulo: "Device composition: modular and fixed",
          blocos: [
            { tipo: "texto", html: "Switches, routers and firewalls share a similar structure and are divided into <strong>modular</strong> and <strong>fixed</strong> devices. The material uses the modular CloudEngine S12700H-8 and the fixed CloudEngine S5755-H24T4Y2CZ as examples." },
            { tipo: "tabela", titulo: "Boards in a modular device", cabecalho: ["Board", "Mandatory?", "Function"], linhas: [
              ["MPU (Main Processing Unit)", "Yes", "Controls, manages and monitors the system"],
              ["SFU (Switch Fabric Unit)", "Yes", "System control, monitoring and data exchange"],
              ["LPU (Line Processing Unit)", "No", "Processes packets and manages traffic"],
              ["SPU (Service Processing Unit)", "No", "Processing of value-added services"],
              ["CMU (Central Management Unit)", "No", "Monitors the environment; lets you set a temperature threshold"]
            ]},
            { tipo: "lista", itens: [
              "Modular devices usually sit at the <strong>core</strong> and are highly reliable. LPUs communicate with each other <strong>through the SFUs</strong>.",
              "Fixed devices have their modules integrated in a single chassis and a fixed number of ports; they sit at the <strong>access layer</strong> or in small networks. E.g. the S series uses a chassis, power modules, fans and the SCU (Switch Control Unit).",
              "On the S5755-H24T4Y2CZ: 24 × 10/100/1000BASE-T ports, 4 × GE/10GE/25GE SFP28 ports, 2 × 40GE/100GE QSFP28 ports, a console port, a USB port and an ETH management port.",
              "<strong>PNP</strong> button: holding it for at least 6 seconds restores the factory settings and restarts the device; just pressing it restarts the device (services are interrupted)."
            ]},
            { tipo: "prova", itens: [
              "MPU and SFU are mandatory; LPU, SPU and CMU are optional.",
              "Communication between LPUs goes through the SFU."
            ]}
          ]
        },
        {
          id: "processo",
          titulo: "Data communication process",
          blocos: [
            { tipo: "texto", html: "The material compares data transmission to sending a parcel: the sender packs it and labels it with the addresses, the parcel goes through sorting centers and reaches the recipient." },
            { tipo: "lista", ordenada: true, itens: [
              "<strong>Sender:</strong> the application encapsulates the data, adding a header and trailer with the source and destination addresses.",
              "<strong>Gateway:</strong> receives the packet, decapsulates it, reads the destination, encapsulates it again and sends it to the right router.",
              "<strong>Intermediate routers:</strong> decapsulate and encapsulate repeatedly, carrying the packet across the backbone to the destination network.",
              "<strong>Recipient:</strong> the gateway of the destination network delivers it to the right computer, which checks the packet and passes the data to the application."
            ]},
            { tipo: "tabela", titulo: "Common terms", cabecalho: ["Term", "Meaning"], linhas: [
              ["Payload", "The information you actually want to transmit"],
              ["Packet", "Unit of data exchanged on the network; structure “header + payload + trailer”"],
              ["Header", "Information added before the payload"],
              ["Trailer", "Information added after the payload (many packets have none)"],
              ["Encapsulation", "Adding a header and trailer to the payload, forming a new packet"],
              ["Decapsulation", "Removing the header and trailer to get the payload"],
              ["Gateway", "A device that connects two different networks. The name comes from its position and function, not from a device type"],
              ["Terminal", "End device that sends or receives data: computer, server, mobile phone"]
            ]},
            { tipo: "prova", itens: [
              "Difference between encapsulation and decapsulation.",
              "Gateway is a role (position/function), not a device model."
            ]}
          ]
        },
        {
          id: "engenharia",
          titulo: "Network engineering and Huawei certification",
          blocos: [
            { tipo: "texto", html: "<strong>Network engineering</strong> is the set of activities for planning, designing, deploying, testing and troubleshooting networks, integrating hardware, software and technologies to meet customer needs cost-effectively. <strong>Routing and switching</strong> are the foundation." },
            { tipo: "texto", html: "A <strong>network engineer</strong> combines technical knowledge, professional skills (communication, presentation, problem solving) and professional attitude. The growth path goes from “what” (what routing and switching are), to “how” (configure and verify), to the internal mechanisms of protocols and packets." },
            { tipo: "tabela", titulo: "Huawei Datacom certification", cabecalho: ["Level", "Target"], linhas: [
              ["HCIA-Datacom (Associate)", "Engineers with basic datacom theory and deployment skills"],
              ["HCIP-Datacom (Professional)", "Senior engineers with advanced knowledge"],
              ["HCIE-Datacom (Expert)", "Experts in solutions that span several areas"]
            ]}
          ]
        }
      ]
    },
//@en:flashcards
    // Chapter 1
    { id: "c01-f01", cap: "cap01", topico: "comunicacao", frente: "What are the three elements of a communication system?", verso: "Source (sender), channel (transmission medium) and destination (receiver)." },
    { id: "c01-f02", cap: "cap01", topico: "comunicacao", frente: "What is network communication?", verso: "The transmission of information between terminals over a data communication network." },
    { id: "c01-f03", cap: "cap01", topico: "comunicacao", frente: "What is the basic function of a datacom network?", verso: "To implement data communication." },
    { id: "c01-f04", cap: "cap01", topico: "comunicacao", frente: "What was the predecessor of the Internet and when did it appear?", verso: "ARPANET, in 1969." },
    { id: "c01-f05", cap: "cap01", topico: "topologia", frente: "Star topology: advantage and disadvantage?", verso: "Advantage: easy to add nodes and to monitor (everything goes through the center). Disadvantage: if the central node fails, the whole network stops." },
    { id: "c01-f06", cap: "cap01", topico: "topologia", frente: "Full-mesh topology: advantage and disadvantage?", verso: "Advantage: high reliability and efficiency. Disadvantage: many ports and cables, expensive and hard to scale." },
    { id: "c01-f07", cap: "cap01", topico: "topologia", frente: "What is a tree topology?", verso: "A hierarchical star: it connects several stars and makes expansion easy; a failure of a high node has a bigger impact." },
    { id: "c01-f08", cap: "cap01", topico: "tipos", frente: "What are the two criteria for classifying networks?", verso: "Geographic coverage (LAN, MAN, WAN) and operating entity (enterprise network, carrier network)." },
    { id: "c01-f09", cap: "cap01", topico: "tipos", frente: "Typical WAN technologies according to the material?", verso: "PPP, MPLS and SRv6." },
    { id: "c01-f10", cap: "cap01", topico: "dispositivos", frente: "What does a switch use to forward frames?", verso: "The destination MAC address of the frame." },
    { id: "c01-f11", cap: "cap01", topico: "dispositivos", frente: "What does a router use to choose a packet's path?", verso: "The destination IP address of the packet." },
    { id: "c01-f12", cap: "cap01", topico: "dispositivos", frente: "Where is a firewall usually placed, and why?", verso: "At the network egress, isolating the internal network from the external one and controlling access between networks of different security levels." },
    { id: "c01-f13", cap: "cap01", topico: "dispositivos", frente: "Difference between Fat AP, Fit AP and Cloud AP?", verso: "Fat AP works on its own (home). Fit AP needs a WAC (medium and large enterprises). Cloud AP is managed by a cloud platform, plug-and-play (small and medium enterprises)." },
    { id: "c01-f14", cap: "cap01", topico: "dispositivos", frente: "Which standard is Wi-Fi based on?", verso: "IEEE 802.11." },
    { id: "c01-f15", cap: "cap01", topico: "composicao", frente: "Which boards are mandatory in a modular device?", verso: "MPU (control, management, monitoring) and SFU (control, monitoring and data exchange). LPU, SPU and CMU are optional." },
    { id: "c01-f16", cap: "cap01", topico: "composicao", frente: "How do LPUs communicate with each other in a modular device?", verso: "Through the SFUs." },
    { id: "c01-f17", cap: "cap01", topico: "processo", frente: "What is encapsulation?", verso: "Adding a header and trailer to the payload to form a new packet. Decapsulation is the reverse." },
    { id: "c01-f18", cap: "cap01", topico: "processo", frente: "What is a gateway?", verso: "A device that connects two different networks. The name comes from its position and function, not from a device type." },
//@en:questoes
    // Chapter 1
    { id: "c01-q01", cap: "cap01", topico: "comunicacao", tipo: "multipla", fonte: "Material quiz",
      enunciado: "Which of the following types of communication are network communication?",
      opcoes: ["Drum signals", "Carrier pigeon", "Sending an e-mail", "Transferring files over a network cable"], correta: [2, 3],
      explicacao: "Network communication is the transmission of information between terminals over a data communication network. E-mail and file transfer over a cable use a data network; drums and carrier pigeons do not." },
    { id: "c01-q02", cap: "cap01", topico: "comunicacao", tipo: "unica", fonte: "Generated from the material",
      enunciado: "In a communication system, the medium the information travels through, such as cable, fiber or radio waves, is called the:",
      opcoes: ["Source", "Channel", "Destination", "Protocol"], correta: [1],
      explicacao: "The three elements are source, channel and destination. The channel is the transmission medium, physical or wireless." },
    { id: "c01-q03", cap: "cap01", topico: "topologia", tipo: "unica", fonte: "Generated from the material",
      enunciado: "In which topology does the failure of a single central node bring down communication for the whole network?",
      opcoes: ["Full-mesh", "Star", "Partial-mesh", "Ring"], correta: [1],
      explicacao: "In a star, all nodes connect to a central node; if it fails, the whole network is affected." },
    { id: "c01-q04", cap: "cap01", topico: "topologia", tipo: "vf", fonte: "Generated from the material",
      enunciado: "The full-mesh topology is the cheapest and the easiest to scale.",
      correta: false,
      explicacao: "False. Full-mesh is highly reliable but needs many ports and cables: it is expensive and hard to scale. Partial-mesh is the cheaper option." },
    { id: "c01-q05", cap: "cap01", topico: "tipos", tipo: "multipla", fonte: "Generated from the material",
      enunciado: "According to the material, which technologies are used in WANs?",
      opcoes: ["PPP", "MPLS", "SRv6", "Wi-Fi"], correta: [0, 1, 2],
      explicacao: "The material lists PPP, MPLS and SRv6 for WANs. Wi-Fi appears as a LAN technology, together with Ethernet." },
    { id: "c01-q06", cap: "cap01", topico: "dispositivos", tipo: "unica", fonte: "Generated from the material",
      enunciado: "Which device forwards frames inside the LAN by looking at the destination MAC address?",
      opcoes: ["Router", "Firewall", "Switch", "WAC"], correta: [2],
      explicacao: "A switch forwards frames in the LAN by destination MAC. A router chooses the path by destination IP." },
    { id: "c01-q07", cap: "cap01", topico: "dispositivos", tipo: "unica", fonte: "Generated from the material",
      enunciado: "Which AP mode requires a WAC to be managed and configured?",
      opcoes: ["Fat AP", "Fit AP", "Cloud AP", "None, they all work on their own"], correta: [1],
      explicacao: "A Fit AP is managed centrally by the WAC. A Fat AP works on its own and a Cloud AP depends on a cloud platform." },
    { id: "c01-q08", cap: "cap01", topico: "composicao", tipo: "multipla", fonte: "Generated from the material",
      enunciado: "Which boards are mandatory in a modular device such as the CloudEngine S12700H-8?",
      opcoes: ["MPU", "SFU", "LPU", "CMU"], correta: [0, 1],
      explicacao: "MPU and SFU are mandatory components. LPU, SPU and CMU are optional." },
    { id: "c01-q09", cap: "cap01", topico: "processo", tipo: "vf", fonte: "Generated from the material",
      enunciado: "“Gateway” is the name of a specific network device model.",
      correta: false,
      explicacao: "False. Gateway is a name given by the device's position and function (connecting different networks), not a specific device type." },
    { id: "c01-q10", cap: "cap01", topico: "processo", tipo: "lacuna", fonte: "Generated from the material",
      enunciado: "The process of adding a header and trailer to the payload to form a new packet is called ______.",
      correta: ["encapsulation", "encapsulating"],
      explicacao: "Encapsulation adds a header and trailer; the reverse process, which removes them, is decapsulation." },
