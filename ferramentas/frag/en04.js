//@en:capitulos
    /* ============================== CHAPTER 4 ============================== */
    {
      id: "cap04",
      numero: 4,
      titulo: "Ethernet switching basics",
      fonte: "HCIA-Datacom V2.0, course “Ethernet Switching Basics”",
      introducao: "Ethernet, collision and broadcast domains, the Ethernet frame format, MAC addresses and their types, and how a switch learns addresses and forwards frames.",
      topicos: [
        {
          id: "dominios",
          titulo: "Ethernet, collision domain and broadcast domain",
          blocos: [
            { tipo: "texto", html: "Ethernet is a broadcast network based on <strong>CSMA/CD</strong>. Hubs are physical-layer devices and do not stop collisions from spreading. <strong>Switches</strong> are Layer 2 devices, they <strong>isolate collision domains</strong> but <strong>do not limit broadcasts</strong>." },
            { tipo: "definicoes", itens: [
              ["Collision domain", "The set of nodes attached to the same shared medium, competing for the same bandwidth. On a switch, <strong>each port is a separate collision domain</strong>."],
              ["Broadcast domain", "The reach of a Layer 2 broadcast. All nodes attached to the ports of a switch are <strong>in the same broadcast domain</strong>; the switch sends the broadcast out of every port except the inbound one."],
              ["Broadcast MAC", "FF-FF-FF-FF-FF-FF (all bits set to 1)."],
              ["NIC", "Network interface card: connects the device to the network. Each interface (port) corresponds to a NIC."]
            ]},
            { tipo: "lista", titulo: "CSMA/CD", itens: [
              "Listen before sending: if the line is idle, send; if busy, wait.",
              "Listen while sending: on detecting a collision, stop immediately.",
              "Send jamming pulses to warn the others.",
              "Retransmit after a random delay."
            ]},
            { tipo: "prova", itens: [
              "Switch: one collision domain per port, a single broadcast domain.",
              "CSMA/CD in short: listen before, listen while sending, stop on collision, retransmit after a random delay."
            ]}
          ]
        },
        {
          id: "quadro",
          titulo: "Ethernet frame format",
          blocos: [
            { tipo: "texto", html: "There are two standards: <strong>Ethernet II</strong> (the de facto standard, the most common, also called Ethernet V2) and <strong>IEEE 802.3</strong> (LLC and SNAP variants)." },
            { tipo: "tabela", titulo: "Ethernet II frame", cabecalho: ["Field", "Size", "Function"], linhas: [
              ["DMAC", "6 bytes", "Destination MAC"],
              ["SMAC", "6 bytes", "Source MAC"],
              ["Type", "2 bytes", "Upper-layer protocol: <strong>0x0800 = IPv4</strong>, <strong>0x0806 = ARP</strong>"],
              ["Data", "46–1500 bytes", "Payload"],
              ["FCS", "4 bytes", "Error check (trailer)"]
            ]},
            { tipo: "lista", itens: [
              "Total frame: <strong>64 to 1518 bytes</strong>.",
              "The 64-byte minimum comes from the maximum distance and CSMA/CD: it ensures a collision is noticed. The data must be at least 46 bytes (14 bytes of header + 4 of FCS make 64); smaller data is padded.",
              "The 1518-byte maximum balances efficiency and delay; it corresponds to a 1500-byte IP packet, the origin of the <strong>MTU</strong>.",
              "802.3 LLC replaces Type with Length and adds DSAP, SSAP and Ctrl (DSAP/SSAP = 0x06 for IP). 802.3 SNAP adds OUI (3 bytes) and Type."
            ]},
            { tipo: "prova", itens: [
              "Sizes: MACs 6 bytes each, Type 2, FCS 4, frame 64–1518, MTU 1500.",
              "Type 0x0800 (IPv4) and 0x0806 (ARP)."
            ]}
          ]
        },
        {
          id: "mac",
          titulo: "MAC address",
          blocos: [
            { tipo: "texto", html: "A MAC address uniquely identifies a NIC (IEEE 802 standard). It has <strong>48 bits</strong>, written in hexadecimal: 00-1E-10-DD-DD-02 or 001E-10DD-DD02. The <strong>first 24 bits are the OUI</strong>, assigned by IEEE to the vendor; the next 24 are assigned by the vendor." },
            { tipo: "tabela", titulo: "MAC address types", cabecalho: ["Type", "How to identify it", "Example", "Note"], linhas: [
              ["Unicast", "Least significant bit of the 1st byte = 0", "00-1E-10-DD-DD-02", "Identifies a single node; can be source or destination"],
              ["Multicast", "Least significant bit of the 1st byte = 1 (except broadcast)", "01-80-C2-00-00-01", "A group of nodes; <strong>can only be a destination</strong>"],
              ["Broadcast", "All bits set to 1", "FF-FF-FF-FF-FF-FF", "All nodes; a special multicast"]
            ]},
            { tipo: "tabela", titulo: "IP vs. MAC", cabecalho: ["", "IP address", "MAC address"], linhas: [
              ["Unique?", "Yes", "Yes"],
              ["Changes?", "Can change", "Does not change"],
              ["Assigned by", "Network topology", "Vendor"],
              ["Use", "Communication between different segments", "Communication within the same segment"]
            ]},
            { tipo: "texto", html: "Having two levels of address gives flexibility: if a NIC fails, it can be replaced without changing the IP; if a host moves to another network, it gets a new IP without changing the NIC. Two terminals with the same MAC on the same Layer 2 network cause a communication failure." },
            { tipo: "prova", itens: [
              "Tell unicast from multicast by the last bit of the first byte.",
              "OUI = 24 bits assigned by IEEE.",
              "Multicast is never a source address."
            ]}
          ]
        },
        {
          id: "tipos-quadro",
          titulo: "Unicast, broadcast and multicast frames",
          blocos: [
            { tipo: "definicoes", itens: [
              ["Unicast", "From one source to a single destination; the DMAC is unicast."],
              ["Broadcast", "To all hosts; DMAC = FF-FF-FF-FF-FF-FF. It creates a lot of traffic and lowers performance; used when everyone needs the same information."],
              ["Multicast", "“Selective broadcast”: only hosts listening to that multicast address process it. Used when a group needs the same information without affecting the others."]
            ]}
          ]
        },
        {
          id: "switch",
          titulo: "How a switch works and the MAC table",
          blocos: [
            { tipo: "texto", html: "A Layer 2 switch forwards frames by MAC address. When it receives a frame, it <strong>learns the source MAC</strong> (associating it with the inbound port), <strong>looks up the destination MAC</strong> in the MAC table and forwards it out of the matching port." },
            { tipo: "texto", html: "The <strong>MAC table</strong> records MAC, port, VLAN, type and age. Dynamic entries have a lifetime (<strong>aging time</strong>): if they are not refreshed, they are deleted; if they are, the timer restarts. On Huawei S series switches the default is <strong>300 seconds</strong>." },
            { tipo: "tabela", titulo: "The three behaviors", cabecalho: ["Action", "When it happens", "What it does"], linhas: [
              ["Flooding", "Unknown unicast (destination not in the table), broadcast or multicast", "Sends out of every port except the inbound one"],
              ["Forwarding", "Known unicast and the table port is different from the inbound port", "Sends only out of the table port"],
              ["Discarding", "Known unicast and the table port is the inbound port itself", "Discards the frame"]
            ]},
            { tipo: "prova", itens: [
              "A MAC table entry is created from the <strong>source MAC</strong>.",
              "Unknown unicast is <strong>flooded</strong>, not discarded.",
              "Broadcast and multicast need no table lookup: they are flooded."
            ]}
          ]
        },
        {
          id: "arp",
          titulo: "ARP and address learning",
          blocos: [
            { tipo: "texto", html: "<strong>ARP</strong> (RFC 826) finds the MAC address from a known IP. Functions: resolve IP to MAC, keep those mappings in the ARP cache and detect duplicate IPs on the segment. It sits between the network and data link layers, but is usually classified as a <strong>data link</strong> protocol." },
            { tipo: "lista", ordenada: true, itens: [
              "At first, the switch's MAC table and host 1's ARP cache are empty.",
              "Host 1 sends a <strong>broadcast ARP request</strong>: frame DMAC = FFFF-FFFF-FFFF; inside ARP, destination IP = host 2's IP and destination MAC = all 0s.",
              "The switch learns MAC 1 → inbound port and floods the broadcast.",
              "Everyone receives it, but only host 2 processes it and answers with a <strong>unicast ARP reply</strong> (DMAC = MAC 1).",
              "The switch learns MAC 2 → host 2's port and forwards the reply; host 1 stores IP 2 → MAC 2 in its ARP cache.",
              "From then on, the switch forwards directly using the MAC table."
            ]},
            { tipo: "lista", itens: [
              "ARP cache entries expire after a while.",
              "If the destination is on another network, the host looks up the <strong>gateway's</strong> MAC and sends to it."
            ]},
            { tipo: "prova", itens: [
              "ARP request is broadcast; ARP reply is unicast.",
              "In the ARP request, the destination MAC inside ARP is all 0s."
            ]}
          ]
        }
      ]
    },
//@en:flashcards
    // Chapter 4
    { id: "c04-f01", cap: "cap04", topico: "dominios", frente: "What does a switch isolate: collisions or broadcasts?", verso: "It isolates collision domains (one per port). It does not isolate broadcasts: all ports are in the same broadcast domain." },
    { id: "c04-f02", cap: "cap04", topico: "dominios", frente: "How does CSMA/CD work, in short?", verso: "Listen before sending, listen while sending, stop when a collision is detected and retransmit after a random delay." },
    { id: "c04-f03", cap: "cap04", topico: "dominios", frente: "At which layer does a hub work?", verso: "At the physical layer; it does not stop collisions from spreading." },
    { id: "c04-f04", cap: "cap04", topico: "quadro", frente: "Ethernet II frame fields and sizes?", verso: "DMAC 6, SMAC 6, Type 2, Data 46–1500, FCS 4 bytes." },
    { id: "c04-f05", cap: "cap04", topico: "quadro", frente: "Minimum and maximum Ethernet frame size?", verso: "64 to 1518 bytes. The maximum corresponds to a 1500-byte IP packet (MTU)." },
    { id: "c04-f06", cap: "cap04", topico: "quadro", frente: "Type values for IPv4 and ARP?", verso: "0x0800 = IPv4; 0x0806 = ARP." },
    { id: "c04-f07", cap: "cap04", topico: "quadro", frente: "Why is there a 64-byte minimum frame size?", verso: "Because of the maximum distance and CSMA/CD: it ensures a collision is detected before sending finishes." },
    { id: "c04-f08", cap: "cap04", topico: "mac", frente: "What is the OUI?", verso: "The first 24 bits of the MAC address, assigned by IEEE to the vendor. The remaining 24 are set by the vendor." },
    { id: "c04-f09", cap: "cap04", topico: "mac", frente: "How can you tell a MAC address is multicast?", verso: "The least significant bit of the first byte is 1 (e.g. 01-80-C2-00-00-01). If it is 0, it is unicast." },
    { id: "c04-f10", cap: "cap04", topico: "mac", frente: "Can a multicast MAC address be a source address?", verso: "No. It can only be a destination." },
    { id: "c04-f11", cap: "cap04", topico: "mac", frente: "IP vs. MAC: who assigns each one?", verso: "IP: assigned according to the network topology (can change). MAC: assigned by the vendor (does not change)." },
    { id: "c04-f12", cap: "cap04", topico: "switch", frente: "Which field does a switch use to create MAC table entries?", verso: "The source MAC of the received frame, associated with the inbound port." },
    { id: "c04-f13", cap: "cap04", topico: "switch", frente: "What does a switch do with an unknown unicast frame?", verso: "It floods it out of every port except the inbound one." },
    { id: "c04-f14", cap: "cap04", topico: "switch", frente: "When does a switch discard a known unicast frame?", verso: "When the port in the MAC table is the same port the frame came in on." },
    { id: "c04-f15", cap: "cap04", topico: "switch", frente: "Default MAC table aging time on Huawei S series switches?", verso: "300 seconds." },
    { id: "c04-f16", cap: "cap04", topico: "arp", frente: "Functions of ARP?", verso: "Resolve IP to MAC, keep the mappings in the ARP cache and detect duplicate IPs on the segment." },
    { id: "c04-f17", cap: "cap04", topico: "arp", frente: "ARP request and ARP reply: broadcast or unicast?", verso: "The request is broadcast (DMAC FFFF-FFFF-FFFF); the reply is unicast." },
    { id: "c04-f18", cap: "cap04", topico: "arp", frente: "If the destination is on another network, whose MAC does the host look up?", verso: "The gateway's, which then forwards the data to the destination." },
//@en:questoes
    // Chapter 4
    { id: "c04-q01", cap: "cap04", topico: "switch", tipo: "unica", fonte: "Material quiz",
      enunciado: "Based on which field of received frames does an Ethernet switch create a MAC table entry?",
      opcoes: ["Source MAC", "Destination MAC", "Source IP", "Destination IP"], correta: [0],
      explicacao: "The switch learns the frame's source MAC and associates it with the inbound port. The destination MAC is used to look up the table." },
    { id: "c04-q02", cap: "cap04", topico: "switch", tipo: "vf", fonte: "Material quiz",
      enunciado: "An 8-port switch receives a unicast frame whose destination MAC is not in the MAC table. In this case, the switch discards the frame.",
      correta: false,
      explicacao: "False. An unknown unicast frame is flooded out of every port except the inbound one." },
    { id: "c04-q03", cap: "cap04", topico: "dominios", tipo: "unica", fonte: "Generated from the material",
      enunciado: "A switch has 4 hosts attached, each on its own port. How many broadcast domains are there (no VLANs)?",
      opcoes: ["1", "2", "4", "5"], correta: [0],
      explicacao: "The switch isolates collision domains (one per port), but all ports are in the same broadcast domain." },
    { id: "c04-q04", cap: "cap04", topico: "quadro", tipo: "unica", fonte: "Generated from the material",
      enunciado: "In an Ethernet II frame, a Type field of 0x0806 indicates which protocol?",
      opcoes: ["IPv4", "ARP", "IPv6", "LLC"], correta: [1],
      explicacao: "0x0800 indicates IPv4 and 0x0806 indicates ARP." },
    { id: "c04-q05", cap: "cap04", topico: "quadro", tipo: "unica", fonte: "Generated from the material",
      enunciado: "What is the allowed total size of an Ethernet frame?",
      opcoes: ["46 to 1500 bytes", "64 to 1518 bytes", "64 to 1500 bytes", "18 to 1518 bytes"], correta: [1],
      explicacao: "The frame ranges from 64 to 1518 bytes. 46 to 1500 bytes is the size of the data field; 1500 is the MTU." },
    { id: "c04-q06", cap: "cap04", topico: "mac", tipo: "unica", fonte: "Generated from the material",
      enunciado: "Which of these addresses is a multicast MAC?",
      opcoes: ["00-1E-10-DD-DD-02", "01-80-C2-00-00-01", "FF-FF-FF-FF-FF-FF", "48-A4-72-1C-8F-4F"], correta: [1],
      explicacao: "Multicast has the least significant bit of the first byte set to 1 (01 = 0000 0001), except broadcast (all 1s). 00 and 48 end in 0, so they are unicast." },
    { id: "c04-q07", cap: "cap04", topico: "mac", tipo: "lacuna", fonte: "Generated from the material",
      enunciado: "The first 24 bits of the MAC address, assigned by IEEE to the vendor, form the ______.",
      correta: ["OUI", "organizationally unique identifier"],
      explicacao: "The OUI (Organizationally Unique Identifier) has 24 bits and identifies the vendor. The next 24 bits are set by the vendor itself." },
    { id: "c04-q08", cap: "cap04", topico: "mac", tipo: "vf", fonte: "Generated from the material",
      enunciado: "A multicast MAC address can be used as a source address.",
      correta: false,
      explicacao: "False. A multicast MAC can only be a destination. A unicast MAC can be either source or destination." },
    { id: "c04-q09", cap: "cap04", topico: "switch", tipo: "unica", fonte: "Generated from the material",
      enunciado: "A switch receives a known unicast frame, and the MAC table points to the same port the frame came in on. What happens?",
      opcoes: ["It floods the frame", "It forwards out of the table port", "It discards the frame", "It sends an ARP request"], correta: [2],
      explicacao: "If the outbound port would be the inbound port itself, the switch discards the frame." },
    { id: "c04-q10", cap: "cap04", topico: "switch", tipo: "lacuna", fonte: "Generated from the material",
      enunciado: "The default aging time of dynamic MAC table entries on Huawei S series switches is ______ seconds.",
      correta: ["300"],
      explicacao: "The default given in the material is 300 seconds. If the entry is not refreshed within that time, it is deleted." },
    { id: "c04-q11", cap: "cap04", topico: "arp", tipo: "multipla", fonte: "Generated from the material",
      enunciado: "Which statements about ARP are correct?",
      opcoes: ["The ARP request is sent as a broadcast", "The ARP reply is sent as a unicast", "ARP resolves MAC to IP", "ARP can detect duplicate IPs on the segment"], correta: [0, 1, 3],
      explicacao: "ARP resolves IP to MAC (not the other way round). The request is broadcast, the reply is unicast, and ARP also detects duplicate IPs." },
