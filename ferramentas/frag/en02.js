//@en:capitulos
    /* ============================== CHAPTER 2 ============================== */
    {
      id: "cap02",
      numero: 2,
      titulo: "Network reference models",
      fonte: "HCIA-Datacom V2.0, course “Network Reference Models”",
      introducao: "Why and how data is transmitted in layers: the OSI, TCP/IP and equivalent TCP/IP models, the protocols of each layer, transmission media and encapsulation.",
      topicos: [
        {
          id: "protocolos-padroes",
          titulo: "Applications, data and standards organizations",
          blocos: [
            { tipo: "texto", html: "Applications generate information, and <strong>data</strong> is the carrier of that information. Computers only understand 0 and 1, so information is converted into data according to defined rules, and later converted back into something people can understand." },
            { tipo: "texto", html: "A <strong>network protocol</strong> is a set of rules that devices follow to communicate. There are <strong>open</strong> protocols, defined by standards organizations, and <strong>proprietary</strong> protocols, defined by vendors." },
            { tipo: "tabela", titulo: "Standards organizations", cabecalho: ["Organization", "Role"], linhas: [
              ["IETF (Internet Engineering Task Force)", "Volunteer organization that develops Internet protocols, especially the TCP/IP stack, and publishes them as RFCs"],
              ["IEEE (Institute of Electrical and Electronics Engineers)", "About 30% of the world's standards in electronics and computing; created IEEE 802.3 (Ethernet) and IEEE 802.11 (Wi-Fi)"],
              ["ISO (International Organization for Standardization)", "Defined the OSI reference model (ISO/IEC 7498-1)"]
            ]},
            { tipo: "alerta", html: "The material expands RFC as “Requirement for Comments”. The usual name is <strong>Request for Comments</strong>. For the exam, what matters is that RFCs are the publications of Internet standards and protocols." }
          ]
        },
        {
          id: "osi",
          titulo: "OSI reference model",
          blocos: [
            { tipo: "texto", html: "Proposed by ISO in the 1980s, the <strong>OSI-RM</strong> has <strong>7 layers</strong>. Layering lets protocols be developed independently, reduces dependencies between them and makes learning easier." },
            { tipo: "tabela", titulo: "The 7 layers (top to bottom)", cabecalho: ["No.", "Layer", "Function"], linhas: [
              ["7", "Application", "Provides network service interfaces to applications; closest to the user"],
              ["6", "Presentation", "Converts the data format (encoding) so the other system can understand it"],
              ["5", "Session", "Establishes, manages and terminates communication sessions"],
              ["4", "Transport", "End-to-end transmission, reliable or efficient; controls speed and order"],
              ["3", "Network", "Logical addressing and path selection"],
              ["2", "Data link", "Builds frames and transmits them reliably within the same LAN; detects errors"],
              ["1", "Physical", "Transmits the bitstream over the physical medium; defines electrical levels, rates, pins"]
            ]},
            { tipo: "prova", itens: [
              "Order and function of each OSI layer.",
              "Advantages of a layered model: clear functions and boundaries (easier development and troubleshooting), encourages standardization, and compatibility between hardware and software."
            ]}
          ]
        },
        {
          id: "tcpip",
          titulo: "TCP/IP model and equivalent TCP/IP model",
          blocos: [
            { tipo: "texto", html: "Because OSI is complex and TCP and IP became popular, the <strong>TCP/IP model</strong> became the Internet standard. It grew out of ARPANET and was refined by the IETF; it is <strong>practice-oriented</strong>, abstracted from the RFCs (RFC 793 defined TCP, RFC 791 defined IP; RFC 1122 and 1123 defined the 4-layer model)." },
            { tipo: "tabela", titulo: "Model comparison", cabecalho: ["TCP/IP (4 layers)", "Equivalent TCP/IP (5 layers)", "OSI (7 layers)"], linhas: [
              ["Application", "Application", "Application, Presentation, Session"],
              ["Transport", "Transport", "Transport"],
              ["Internet", "Network", "Network"],
              ["Network access (network interface)", "Data link and Physical", "Data link and Physical"]
            ]},
            { tipo: "lista", itens: [
              "The <strong>equivalent model</strong> is not official: it is a teaching model that splits the network interface layer into physical and data link. <strong>This course uses this model.</strong>",
              "Network engineers focus on layers 1 to 4; IT engineers focus on layer 5 (application).",
              "TCP/IP is also called the TCP/IP stack, TCP/IP suite or TCP/IP protocol model."
            ]},
            { tipo: "prova", itens: [
              "The TCP/IP Internet layer corresponds to the Network layer.",
              "The equivalent model has 5 layers and separates physical and data link."
            ]}
          ]
        },
        {
          id: "pdu",
          titulo: "Protocols and PDU of each layer",
          blocos: [
            { tipo: "tabela", titulo: "Layers, PDUs and protocols", cabecalho: ["Layer", "PDU", "Common protocols"], linhas: [
              ["Application", "Data", "Telnet, FTP, TFTP, SNMP, HTTP, SMTP, DNS, DHCP"],
              ["Transport", "Segment", "TCP, UDP"],
              ["Network", "Packet", "IP (IPv4, IPv6), ICMP, IGMP"],
              ["Data link", "Frame", "Ethernet, PPP, PPPoE"],
              ["Physical", "Bitstream", "Media: twisted pair, optical fiber, electromagnetic waves"]
            ]},
            { tipo: "definicoes", itens: [
              ["Telnet", "Remote login to a terminal."],
              ["FTP / TFTP", "File transfer. TFTP is a simple alternative to FTP, with no verification and no complex interaction."],
              ["SNMP", "Lets you view and change management information of network elements remotely."],
              ["HTTP / SMTP", "Access to web pages / e-mail transfer."],
              ["DNS", "Translates domain names into IP addresses."],
              ["DHCP", "A server provides configuration parameters, including the IP address, to clients that request them."],
              ["ICMP", "Control messages over IP used to diagnose problems."],
              ["IGMP", "Manages host membership in multicast groups."],
              ["PPPoE", "Carries PPP over Ethernet; used in home broadband with dial-up."]
            ]},
            { tipo: "tabela", titulo: "Application layer ports (according to the material)", cabecalho: ["Protocol", "Port", "Service"], linhas: [
              ["HTTP", "80 (TCP)", "Web browsing"],
              ["SMTP", "25 (TCP)", "E-mail"],
              ["Telnet", "23 (TCP)", "Remote management"],
              ["FTP", "20 and 21 (TCP)", "File sharing"],
              ["DNS", "53 (UDP)", "Maps names to IPs"]
            ]},
            { tipo: "prova", itens: [
              "Name of the PDU at each layer: data, segment, packet, frame, bitstream.",
              "Match each protocol to its layer and each service to its port."
            ]}
          ]
        },
        {
          id: "aplicacao",
          titulo: "Application layer: DNS and HTTP",
          blocos: [
            { tipo: "texto", html: "The application layer provides interfaces for programs to use the network, and its protocols define which transport protocol and port to use. DNS and HTTP are typical <strong>client/server (C/S)</strong> applications." },
            { tipo: "definicoes", itens: [
              ["DNS client", "Any device that needs to reach a domain name and asks for the matching IP."],
              ["DNS server", "Keeps the database of name → IP mappings and answers queries."],
              ["HTTP client", "The web browser or another program."],
              ["HTTP server", "The web server, which finds the file from the URL and returns it."],
              ["URL", "Uniquely identifies a resource on the Internet. E.g. <code>http://www.huawei.com</code> (protocol + domain)."]
            ]},
            { tipo: "lista", ordenada: true, itens: [
              "The user types the address in the browser.",
              "The client gets the domain's IP through <strong>DNS resolution</strong>.",
              "The browser sends an <strong>HTTP request</strong> to the server's IP.",
              "The server returns the page in the <strong>HTTP response</strong>."
            ]}
          ]
        },
        {
          id: "transporte",
          titulo: "Transport layer: TCP and UDP",
          blocos: [
            { tipo: "texto", html: "The transport layer receives data from the application, adds its header and sets up an <strong>end-to-end (port-to-port)</strong> connection. The PDU is the <strong>segment</strong>. TCP and UDP use source and destination ports to identify the sending and receiving applications." },
            { tipo: "tabela", titulo: "TCP vs. UDP", cabecalho: ["", "TCP", "UDP"], linhas: [
              ["Defined in", "RFC 793", "RFC 768"],
              ["Connection", "Connection-oriented: connects first, disconnects afterwards", "Connectionless: sends right away"],
              ["Reliability", "No loss, no duplication, no errors and in order", "Best-effort, no guarantee"],
              ["Overhead and latency", "Higher", "Very low"],
              ["Typical use", "Web browsing, file transfer, e-mail", "Video calls, online games, DNS queries"]
            ]},
            { tipo: "prova", itens: [
              "Choose TCP or UDP from the scenario: integrity (TCP) or low latency tolerating loss (UDP)."
            ]}
          ]
        },
        {
          id: "rede",
          titulo: "Network layer",
          blocos: [
            { tipo: "texto", html: "Also called the Internet layer, it carries packets from the source host to the destination host. Functions: <strong>give devices logical addresses</strong> and <strong>route/forward</strong> packets. Protocols: IPv4, IPv6, ICMP, IGMP. IP provides a <strong>connectionless, unreliable</strong> service." },
            { tipo: "texto", html: "An IPv4 address has <strong>32 bits</strong> and is written in <strong>dotted decimal notation</strong> (four bytes in decimal separated by dots, e.g. 192.168.1.1)." },
            { tipo: "lista", ordenada: true, itens: [
              "The network layer adds the IP header with the source and destination IPs (like the envelope of a letter).",
              "Each router reads the destination IP, looks it up in its <strong>routing table</strong> (the “map”) and forwards according to the matching entry.",
              "The destination host decides whether to accept the packet based on the destination IP."
            ]},
            { tipo: "texto", html: "Routing protocols such as <strong>OSPF</strong> and BGP help build routing tables; <strong>ICMP</strong> controls and diagnoses the network." }
          ]
        },
        {
          id: "enlace",
          titulo: "Data link layer: Ethernet, MAC and PPP",
          blocos: [
            { tipo: "texto", html: "It sits between the network and physical layers and provides communication within the segment. Functions: <strong>framing, physical addressing and error detection</strong>. PDU: <strong>frame</strong>. Protocols: <strong>Ethernet</strong> (the most used in LANs) and <strong>PPP</strong> (the most used in WANs)." },
            { tipo: "tabela", titulo: "Evolution of Ethernet", cabecalho: ["Period", "Milestone"], linhas: [
              ["1973", "Metcalfe proposes Ethernet, inspired by ALOHAnet; core protocol: CSMA/CD"],
              ["1982–1983", "The DIX consortium releases the 10 Mbit/s standard; IEEE standardizes it as IEEE 802.3"],
              ["1990s", "Hubs and switches move Ethernet from bus to star"],
              ["21st century", "Most used LAN technology; with 10GE it reaches MANs"]
            ]},
            { tipo: "tabela", titulo: "Standards and rates", cabecalho: ["Standard", "Rate"], linhas: [
              ["IEEE 802.3", "10 Mbit/s"], ["IEEE 802.3u", "100 Mbit/s"], ["IEEE 802.3z/ab", "1000 Mbit/s"], ["IEEE 802.3ae", "10000 Mbit/s"]
            ]},
            { tipo: "definicoes", itens: [
              ["Ethernet", "Broadcast multi-access data link protocol. It defines the frame format and access control (data link) and the media, signals and interfaces (physical)."],
              ["MAC address", "Data link address (also called Ethernet, physical or hardware address), burned into the NIC by the vendor: <strong>48 bits (6 bytes)</strong>, 12 hexadecimal digits. E.g. 48-A4-72-1C-8F-4F."],
              ["MAC table", "Kept by switches to forward frames based on the MAC address."],
              ["CSMA/CD", "Collision detection and avoidance mechanism on the shared medium of the original Ethernet."]
            ]},
            { tipo: "texto", html: "<strong>PPP (Point-to-Point Protocol)</strong>: WAN data link protocol used to encapsulate and transmit data point to point over full-duplex links, for example between the branch router and the headquarters router." },
            { tipo: "lista", titulo: "Advantages of PPP", itens: [
              "Supports synchronous and asynchronous links.",
              "Extensible: becomes PPPoE when it must run over Ethernet.",
              "<strong>LCP</strong> negotiates link parameters; <strong>NCP</strong> negotiates network parameters.",
              "<strong>CHAP</strong> and <strong>PAP</strong> authentication.",
              "No retransmission, which lowers cost and speeds up transmission."
            ]},
            { tipo: "lista", titulo: "PPP link establishment", ordenada: true, itens: [
              "<strong>Dead → Establish:</strong> LCP negotiation (working mode SP or MP, MRU, authentication mode, magic number). On success, LCP becomes Opened.",
              "<strong>Authenticate (optional):</strong> CHAP or PAP. Failure leads to Terminate; with no authentication configured, it goes straight to Network.",
              "<strong>Network:</strong> NCP negotiation, such as IPCP, which negotiates IP addresses. After that, packets can flow.",
              "<strong>Terminate → Dead:</strong> due to a physical link failure, authentication failure, timeout or closure by the administrator."
            ]},
            { tipo: "prova", itens: [
              "Order of the PPP phases and what LCP, NCP and IPCP negotiate.",
              "MAC address size: 48 bits, 12 hexadecimal digits."
            ]}
          ]
        },
        {
          id: "fisica",
          titulo: "Physical layer and transmission media",
          blocos: [
            { tipo: "texto", html: "It converts digital signals into electrical, optical or electromagnetic signals, depending on the medium, and standardizes cables, pins, voltages and interfaces. PDU: <strong>bitstream</strong>." },
            { tipo: "definicoes", itens: [
              ["Twisted pair", "The “network cable”. Cat 5, Cat 5e and Cat 6 use the <strong>RJ45</strong> connector and reach at most <strong>100 m</strong>."],
              ["STP vs. UTP", "STP is shielded: less radiation and interference, higher rate, but more expensive and harder to install. UTP is cheap, light, flexible and the most used."],
              ["Single-mode fiber", "A single mode: wide bandwidth and large capacity, for <strong>long distances</strong>."],
              ["Multimode fiber", "Several modes, with modal dispersion: lower capacity, for <strong>short distances</strong>."],
              ["Optical module", "Converts electrical signals into optical signals and vice versa."],
              ["Hybrid cable", "Fiber and copper wires in the same cable: data over the fiber and power (PoE) over the copper. Version 1.0 uses one electrical and one optical port; 2.0 uses a single hybrid port."],
              ["Electromagnetic waves", "Wireless medium: the router modulates the data and the terminal's wireless NIC demodulates it."]
            ]},
            { tipo: "prova", itens: [
              "Single-mode for long distance; multimode for short distance.",
              "Maximum distance of twisted pair with RJ45: 100 m."
            ]}
          ]
        },
        {
          id: "encapsulamento",
          titulo: "Encapsulation and decapsulation",
          blocos: [
            { tipo: "lista", titulo: "Example: opening a website in the browser", ordenada: true, itens: [
              "The browser uses <strong>HTTP</strong> to encapsulate the application data.",
              "HTTP uses <strong>TCP</strong> for reliable transmission.",
              "TCP adds its header (with source and destination ports): the PDU becomes a <strong>segment</strong>.",
              "IPv4 adds the IP header: it becomes a <strong>packet</strong>.",
              "Ethernet adds the Ethernet header and the <strong>FCS</strong> trailer: it becomes a <strong>frame</strong>.",
              "The physical layer converts it into electrical, optical or wireless signals."
            ]},
            { tipo: "texto", html: "In the intermediate network, in general, a <strong>Layer 2</strong> device (switch) decapsulates only the Layer 2 header and performs <strong>switching</strong>; a <strong>Layer 3</strong> device (router) decapsulates up to the Layer 3 header and performs <strong>routing</strong>. At the destination, data is decapsulated layer by layer until it reaches the application." },
            { tipo: "prova", itens: [
              "Sequence of PDUs when sending: data → segment → packet → frame → bits.",
              "FCS is the trailer of the Ethernet frame."
            ]}
          ]
        }
      ]
    },
//@en:flashcards
    // Chapter 2
    { id: "c02-f01", cap: "cap02", topico: "protocolos-padroes", frente: "Who publishes RFCs?", verso: "The IETF, responsible for Internet protocols (TCP/IP stack)." },
    { id: "c02-f02", cap: "cap02", topico: "protocolos-padroes", frente: "Which organization defined the OSI model?", verso: "ISO (ISO/IEC 7498-1)." },
    { id: "c02-f03", cap: "cap02", topico: "protocolos-padroes", frente: "Which organization created IEEE 802.3 and 802.11?", verso: "IEEE. 802.3 = Ethernet; 802.11 = Wi-Fi." },
    { id: "c02-f04", cap: "cap02", topico: "osi", frente: "The 7 OSI layers, top to bottom?", verso: "Application, Presentation, Session, Transport, Network, Data link, Physical." },
    { id: "c02-f05", cap: "cap02", topico: "osi", frente: "Which OSI layer handles logical addressing and path selection?", verso: "The Network layer (3)." },
    { id: "c02-f06", cap: "cap02", topico: "tcpip", frente: "The 4 layers of the TCP/IP model?", verso: "Application, Transport, Internet and Network interface (network access)." },
    { id: "c02-f07", cap: "cap02", topico: "tcpip", frente: "What does the equivalent TCP/IP model change?", verso: "It splits the network interface layer into Data link and Physical, giving 5 layers. It is the model used in the course." },
    { id: "c02-f08", cap: "cap02", topico: "pdu", frente: "PDU of each layer, top to bottom?", verso: "Application: data. Transport: segment. Network: packet. Data link: frame. Physical: bitstream." },
    { id: "c02-f09", cap: "cap02", topico: "pdu", frente: "Ports of HTTP, SMTP, Telnet, FTP and DNS according to the material?", verso: "HTTP 80 (TCP), SMTP 25 (TCP), Telnet 23 (TCP), FTP 20 and 21 (TCP), DNS 53 (UDP)." },
    { id: "c02-f10", cap: "cap02", topico: "pdu", frente: "What are ICMP and IGMP for?", verso: "ICMP: control and diagnostic messages over IP. IGMP: manages multicast group membership." },
    { id: "c02-f11", cap: "cap02", topico: "transporte", frente: "What does TCP guarantee?", verso: "No loss, no duplication, no errors and in-order delivery, with a connection set up first (RFC 793)." },
    { id: "c02-f12", cap: "cap02", topico: "transporte", frente: "When should you use UDP?", verso: "When low latency matters and a little loss is acceptable: video calls, online games, DNS queries (RFC 768)." },
    { id: "c02-f13", cap: "cap02", topico: "rede", frente: "Size and notation of an IPv4 address?", verso: "32 bits, in dotted decimal notation (e.g. 192.168.1.1)." },
    { id: "c02-f14", cap: "cap02", topico: "enlace", frente: "Size and format of a MAC address?", verso: "48 bits (6 bytes), 12 hexadecimal digits. E.g. 48-A4-72-1C-8F-4F." },
    { id: "c02-f15", cap: "cap02", topico: "enlace", frente: "Phases of PPP link establishment?", verso: "Dead → Establish (LCP) → Authenticate (optional, CHAP/PAP) → Network (NCP, e.g. IPCP) → Terminate → Dead." },
    { id: "c02-f16", cap: "cap02", topico: "enlace", frente: "What does IPCP negotiate in PPP?", verso: "Mainly the IP addresses of both ends. It is an NCP negotiation." },
    { id: "c02-f17", cap: "cap02", topico: "fisica", frente: "Single-mode vs. multimode fiber?", verso: "Single-mode: one mode, large capacity, long distance. Multimode: several modes, modal dispersion, short distance." },
    { id: "c02-f18", cap: "cap02", topico: "fisica", frente: "Maximum distance of Cat 5/5e/6 twisted pair with RJ45?", verso: "100 meters." },
    { id: "c02-f19", cap: "cap02", topico: "encapsulamento", frente: "Up to which header do a switch and a router decapsulate?", verso: "Switch (Layer 2): only the Layer 2 header (switching). Router (Layer 3): up to the Layer 3 header (routing)." },
//@en:questoes
    // Chapter 2
    { id: "c02-q01", cap: "cap02", topico: "osi", tipo: "multipla", fonte: "Material quiz (adapted)",
      enunciado: "What are the advantages of a layered network model?",
      opcoes: ["Clear division of functions, which makes development and troubleshooting easier", "It encourages industry standardization", "It improves compatibility between hardware and software of different networks", "It removes the need for protocols"], correta: [0, 1, 2],
      explicacao: "The material lists the first three advantages. Layers do not remove protocols: each layer has its own." },
    { id: "c02-q02", cap: "cap02", topico: "pdu", tipo: "unica", fonte: "Material quiz (adapted)",
      enunciado: "Which option correctly matches a layer with its protocols?",
      opcoes: ["Transport: IP and ICMP", "Network: TCP and UDP", "Data link: Ethernet and PPP", "Application: Ethernet and DNS"], correta: [2],
      explicacao: "According to the material: application = HTTP, DNS, FTP, Telnet; transport = TCP, UDP; network = IP, ICMP; data link = Ethernet, PPP." },
    { id: "c02-q03", cap: "cap02", topico: "tcpip", tipo: "unica", fonte: "Generated from the material",
      enunciado: "In the 4-layer TCP/IP model, which layer corresponds to the OSI Network layer?",
      opcoes: ["Network interface", "Internet", "Transport", "Application"], correta: [1],
      explicacao: "The TCP/IP layers are Application, Transport, Internet and Network interface. Internet is equivalent to the Network layer." },
    { id: "c02-q04", cap: "cap02", topico: "tcpip", tipo: "vf", fonte: "Generated from the material",
      enunciado: "The equivalent TCP/IP model is an official model defined by ISO.",
      correta: false,
      explicacao: "False. It is a teaching model with no official definition, which splits the network interface layer into physical and data link. ISO defined OSI." },
    { id: "c02-q05", cap: "cap02", topico: "pdu", tipo: "lacuna", fonte: "Generated from the material",
      enunciado: "At the transport layer, the PDU is called a ______.",
      correta: ["segment"],
      explicacao: "PDUs by layer: data (application), segment (transport), packet (network), frame (data link), bitstream (physical)." },
    { id: "c02-q06", cap: "cap02", topico: "pdu", tipo: "unica", fonte: "Generated from the material",
      enunciado: "According to the material, which protocol and port does DNS use?",
      opcoes: ["TCP 23", "UDP 53", "TCP 25", "UDP 69"], correta: [1],
      explicacao: "The material lists DNS on port 53 (UDP). TCP 23 is Telnet and TCP 25 is SMTP." },
    { id: "c02-q07", cap: "cap02", topico: "transporte", tipo: "unica", fonte: "Generated from the material",
      enunciado: "An online game needs low latency and tolerates a little packet loss. Which transport protocol fits best?",
      opcoes: ["TCP", "UDP", "PPP", "ICMP"], correta: [1],
      explicacao: "UDP sets up no connection, has very low overhead and latency and suits video calls, games and DNS queries." },
    { id: "c02-q08", cap: "cap02", topico: "enlace", tipo: "unica", fonte: "Generated from the material",
      enunciado: "During PPP establishment, which phase uses NCP (for example, IPCP) to negotiate network parameters?",
      opcoes: ["Establish", "Authenticate", "Network", "Terminate"], correta: [2],
      explicacao: "Establish uses LCP; Authenticate uses CHAP or PAP (optional); Network uses NCP, such as IPCP, which negotiates the IP addresses." },
    { id: "c02-q09", cap: "cap02", topico: "enlace", tipo: "multipla", fonte: "Generated from the material",
      enunciado: "Which authentication protocols does PPP offer?",
      opcoes: ["CHAP", "PAP", "LCP", "IPCP"], correta: [0, 1],
      explicacao: "CHAP and PAP are the authentication protocols. LCP negotiates the link and IPCP (an NCP) negotiates IP addresses." },
    { id: "c02-q10", cap: "cap02", topico: "fisica", tipo: "unica", fonte: "Generated from the material",
      enunciado: "Which fiber type is suited to long distances?",
      opcoes: ["Multimode", "Single-mode", "STP twisted pair", "Hybrid cable 1.0"], correta: [1],
      explicacao: "Single-mode fiber transmits in a single mode, with wide bandwidth and capacity, ideal for long distances. Multimode is for short distances." },
    { id: "c02-q11", cap: "cap02", topico: "encapsulamento", tipo: "vf", fonte: "Generated from the material",
      enunciado: "In general, a switch decapsulates only the Layer 2 header of the frame to perform switching.",
      correta: true,
      explicacao: "True. A switch (Layer 2) handles only the Layer 2 header; a router (Layer 3) decapsulates up to the Layer 3 header to route." },
