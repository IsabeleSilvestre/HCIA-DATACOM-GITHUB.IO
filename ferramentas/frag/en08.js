//@en:capitulos
    /* ============================== CHAPTER 8 ============================== */
    {
      id: "cap08",
      numero: 8,
      titulo: "IP addressing and configuration",
      fonte: "HCIA-Datacom V2.0, course “IP Address and Configuration”",
      introducao: "Network layer protocols, the IPv4 header, address classes and types, private and special addresses, subnetting (VLSM), ICMP (ping and tracert) and DHCP.",
      topicos: [
        {
          id: "cabecalho",
          titulo: "Network layer and the IPv4 header",
          blocos: [
            { tipo: "texto", html: "The network layer (IP layer) provides a <strong>connectionless</strong> service: each packet is sent independently. Besides IP, it includes ICMP and IGMP. IP provides logical addresses and routes packets; versions IPv4 and IPv6 (in the course, “IP” = IPv4)." },
            { tipo: "tabela", titulo: "IPv4 header fields", cabecalho: ["Field", "Size", "Function"], linhas: [
              ["Version", "4 bits", "4 = IPv4"],
              ["Header Length", "4 bits", "<strong>20 bytes</strong> without options; maximum 60 bytes"],
              ["Type of Service", "8 bits", "Type of service"],
              ["Total Length", "16 bits", "Total packet length"],
              ["Identification", "16 bits", "Used to reassemble fragments"],
              ["Flags", "3 bits", "Reserved (0), <strong>DF</strong> (1 = don't fragment), <strong>MF</strong> (1 = more fragments follow)"],
              ["Fragment Offset", "13 bits", "Position of the fragment in the original packet"],
              ["TTL", "8 bits", "Decreases by 1 at each router; at 0 the packet is discarded"],
              ["Protocol", "8 bits", "<strong>1 = ICMP, 2 = IGMP, 6 = TCP, 17 = UDP</strong>"],
              ["Header Checksum", "16 bits", "Header check"],
              ["Source / Destination IP", "32 bits each", "Source and destination addresses"],
              ["Options / Padding", "0 to 40 bytes", "Optional; padded with zeros"]
            ]},
            { tipo: "lista", itens: [
              "<strong>Fragmentation:</strong> if the packet exceeds the link's maximum size, it is split into fragments.",
              "<strong>TTL</strong> prevents endless Layer 3 loops; the device that discards the packet sends an ICMP error message to the source (this can be disabled).",
              "<strong>Protocol</strong> tells the destination which process should receive the data."
            ]},
            { tipo: "prova", itens: [
              "Protocol field values: 1 ICMP, 6 TCP, 17 UDP.",
              "Fixed 20-byte header; maximum 60."
            ]}
          ]
        },
        {
          id: "enderecos",
          titulo: "IPv4 address: structure, mask and classes",
          blocos: [
            { tipo: "texto", html: "An IP address identifies a node, or more precisely an <strong>interface</strong>: each interface that needs IP gets at least one. It has <strong>32 bits</strong> in dotted decimal (0.0.0.0 to 255.255.255.255), with a <strong>network part</strong> and a <strong>host part</strong>." },
            { tipo: "definicoes", itens: [
              ["Network (subnet) mask", "32 bits: ones followed by zeros. The 1s mark the network and the 0s the host. Length = number of 1s. E.g. 192.168.10.1 255.255.255.0 = 192.168.10.1/24."],
              ["Gateway", "The device that receives packets from the local segment and forwards them to other segments; it must know the route. Its address is the IP of the interface connected to the local segment."]
            ]},
            { tipo: "tabela", titulo: "Classes", cabecalho: ["Class", "Leading bits", "Range", "Default mask", "Use"], linhas: [
              ["A", "0", "0.0.0.0 – 127.255.255.255", "/8", "Unicast (hosts)"],
              ["B", "10", "128.0.0.0 – 191.255.255.255", "/16", "Unicast (hosts)"],
              ["C", "110", "192.0.0.0 – 223.255.255.255", "/24", "Unicast (hosts)"],
              ["D", "1110", "—", "—", "Multicast"],
              ["E", "1111", "—", "—", "Experimental"]
            ]},
            { tipo: "prova", itens: [
              "Only classes A, B and C can be assigned to hosts.",
              "Identify the class by the first octet (e.g. 201.222.5.64 is class C)."
            ]}
          ]
        },
        {
          id: "calculo",
          titulo: "Network, broadcast and usable addresses",
          blocos: [
            { tipo: "definicoes", itens: [
              ["Network address", "Host bits all set to <strong>0</strong>. Cannot be assigned."],
              ["Broadcast address", "Host bits all set to <strong>1</strong>. Cannot be assigned."],
              ["Usable addresses", "With n host bits: <strong>2ⁿ − 2</strong>."]
            ]},
            { tipo: "tabela", titulo: "Examples from the material", cabecalho: ["Address", "Network", "Broadcast", "Usable"], linhas: [
              ["172.16.10.1/16", "172.16.0.0", "172.16.255.255", "2¹⁶ − 2 = 65534 (172.16.0.1 to 172.16.255.254)"],
              ["10.128.20.10/8", "10.0.0.0", "10.255.255.255", "2²⁴ − 2 (10.0.0.1 to 10.255.255.254)"],
              ["192.168.10.0/24", "192.168.10.0", "192.168.10.255", "2⁸ − 2 = 254"]
            ]}
          ]
        },
        {
          id: "privados",
          titulo: "Public, private and special addresses",
          blocos: [
            { tipo: "texto", html: "<strong>Public</strong> addresses are assigned by <strong>IANA</strong> and are unique on the Internet. <strong>Private</strong> addresses are used only on internal networks, can be reused on different networks and reach the Internet through <strong>NAT</strong>." },
            { tipo: "tabela", titulo: "Private ranges", cabecalho: ["Class", "Range"], linhas: [
              ["A", "10.0.0.0 – 10.255.255.255"],
              ["B", "172.16.0.0 – 172.31.255.255"],
              ["C", "192.168.0.0 – 192.168.255.255"]
            ]},
            { tipo: "tabela", titulo: "Special addresses", cabecalho: ["Address", "Name", "Function"], linhas: [
              ["255.255.255.255", "Limited broadcast", "Destination: all hosts on the sender's segment; routers do not forward it"],
              ["0.0.0.0", "Any address", "Source of a host that has no IP yet (e.g. DHCP); 0.0.0.0/0 is the default route"],
              ["127.0.0.0/8", "Loopback", "Tests the device's own software; never leaves the device"],
              ["169.254.0.0/16", "Link-local", "Used temporarily when no IP is obtained through DHCP"]
            ]},
            { tipo: "texto", html: "In home access, translation happens twice: from the PC's IP to the home router's IP facing the ONU, and then to the ONU's public IP." },
            { tipo: "prova", itens: [
              "Memorize the three private ranges, especially 172.16–172.31.",
              "169.254.0.0/16 indicates a DHCP failure."
            ]}
          ]
        },
        {
          id: "subredes",
          titulo: "Subnetting (VLSM)",
          blocos: [
            { tipo: "texto", html: "Classful addressing is rigid and wastes addresses, and a large broadcast domain is risky. <strong>VLSM</strong> (variable length subnet mask) “borrows” bits from the host part to create subnets." },
            { tipo: "lista", titulo: "Example: 192.168.10.0/24 with 1 borrowed bit (/25)", itens: [
              "Mask 255.255.255.128; 2 subnets; 2⁷ = 128 IPs and 126 usable in each.",
              "Subnet 1: network 192.168.10.0, broadcast 192.168.10.127.",
              "Subnet 2: network 192.168.10.128, broadcast 192.168.10.255."
            ]},
            { tipo: "lista", titulo: "Step by step (example: 10 hosts in 192.168.1.0/24)", ordenada: true, itens: [
              "Host bits needed: 2ⁿ − 2 ≥ 10 → <strong>n = 4</strong>.",
              "Borrow the remaining bits: 8 − 4 = 4 subnet bits → mask /28 and 2⁴ = <strong>16 subnets</strong>.",
              "Networks: 192.168.1.0, .16, .32, .48 ... up to .240 (steps of 16).",
              "Plan the subnets with the most hosts first."
            ]},
            { tipo: "lista", titulo: "Planning best practices", itens: [
              "<strong>Hierarchy</strong> (top-down, by geography and service), <strong>contiguity</strong> (makes route summarization easier), <strong>scalability</strong> (reserve addresses) and <strong>efficiency</strong>.",
              "Example from the material: management/loopback addresses with <strong>/32</strong>, device interconnection with <strong>/30</strong>, terminals with <strong>/24</strong>."
            ]},
            { tipo: "prova", itens: [
              "For 40 hosts in 192.168.20.0/24: you need /26 (62 usable). 192.168.20.64/26 and 192.168.20.128/26 work; /27 (30 usable) and /29 do not.",
              "Calculate the network, broadcast and number of hosts of any subnet."
            ]}
          ]
        },
        {
          id: "icmp",
          titulo: "ICMP: ping and tracert",
          blocos: [
            { tipo: "texto", html: "<strong>ICMP</strong> carries error and control messages and helps with diagnostics. It travels inside IP with <strong>Protocol = 1</strong>. The format depends on the <strong>Type</strong> and <strong>Code</strong> fields." },
            { tipo: "tabela", titulo: "ICMP messages", cabecalho: ["Type", "Code", "Description"], linhas: [
              ["0", "0", "Echo Reply"],
              ["3", "0", "Network unreachable"],
              ["3", "1", "Host unreachable"],
              ["3", "2", "Protocol unreachable"],
              ["3", "3", "Port unreachable"],
              ["5", "0", "Redirect (for the network)"],
              ["8", "0", "Echo Request"]
            ]},
            { tipo: "definicoes", itens: [
              ["ping", "Uses Echo Request/Reply to test reachability and measure round-trip time."],
              ["tracert", "Discovers the path hop by hop using the <strong>TTL</strong>: sends with TTL 1, 2, 3...; each hop where the TTL reaches 0 returns a TTL-exceeded message. Helps find loss, delay and loops."]
            ]},
            { tipo: "prova", itens: [
              "Echo Request = Type 8; Echo Reply = Type 0; Destination Unreachable = Type 3.",
              "tracert relies on the TTL."
            ]}
          ]
        },
        {
          id: "dhcp",
          titulo: "DHCP",
          blocos: [
            { tipo: "texto", html: "Configuring IPs by hand leads to low utilization and a lot of work. <strong>DHCP</strong> (client/server) assigns addresses dynamically and centrally. It uses <strong>UDP</strong>: client on port <strong>68</strong>, server on <strong>67</strong>." },
            { tipo: "tabela", titulo: "DHCP messages", cabecalho: ["Message", "Sent by", "Purpose"], linhas: [
              ["DISCOVER", "Client", "Find a server (first access)"],
              ["OFFER", "Server", "Offer an IP and settings"],
              ["REQUEST", "Client", "Accept the offer, confirm after a restart or renew the lease"],
              ["ACK", "Server", "Confirm: the client starts using the IP"],
              ["NAK", "Server", "Refuse (e.g. lease record not found)"],
              ["DECLINE", "Client", "Report that the IP is in conflict"],
              ["RELEASE", "Client", "Release the IP"],
              ["INFORM", "Client", "Ask for other parameters (gateway, DNS) when it already has an IP"]
            ]},
            { tipo: "lista", titulo: "First IP address acquisition", ordenada: true, itens: [
              "<strong>DISCOVER</strong> as a broadcast (destination 255.255.255.255).",
              "Each server on the segment answers with an <strong>OFFER</strong> (if the client asks for a lease, it gets the shorter of the requested and configured values).",
              "The client normally accepts the <strong>first</strong> offer and sends a broadcast <strong>REQUEST</strong>.",
              "The server confirms with an <strong>ACK</strong>."
            ]},
            { tipo: "lista", titulo: "Lease renewal", itens: [
              "At <strong>50%</strong> of the lease: <strong>unicast</strong> REQUEST. ACK renews; NAK forces it to start over with DISCOVER.",
              "With no answer, at <strong>87.5%</strong>: <strong>broadcast</strong> REQUEST.",
              "If the lease expires with no answer: stop using the IP and send DISCOVER."
            ]},
            { tipo: "texto", html: "<strong>DHCP relay</strong>: when client and server are in different broadcast domains, the relay passes the messages on; between relay and server the communication is <strong>unicast</strong>." },
            { tipo: "codigo", titulo: "Configuration", codigo:
`[HUAWEI] dhcp enable
[HUAWEI-GE0/0/1] dhcp select interface
[HUAWEI-GE0/0/1] dhcp select global
[HUAWEI] ip pool pool1
[HUAWEI-ip-pool-pool1] network 192.168.1.0 mask 24
[HUAWEI-ip-pool-pool1] lease day 1
[HUAWEI-ip-pool-pool1] gateway-list 192.168.1.254
[HUAWEI-ip-pool-pool1] static-bind ip-address 192.168.1.10 mac-address 001e-10dd-dd01
[HUAWEI-GE0/0/1] dhcp select relay
[HUAWEI-GE0/0/1] dhcp relay server-ip 10.1.1.1` },
            { tipo: "codigo", titulo: "Example: R2 as server (interface pool), R1 as client", codigo:
`[R2] dhcp enable
[R2] interface GE 0/0/1
[R2-GE0/0/1] undo portswitch
[R2-GE0/0/1] ip address 192.168.1.254 24
[R2-GE0/0/1] dhcp select interface
[R1] dhcp enable
[R1] interface GE 0/0/1
[R1-GE0/0/1] undo portswitch
[R1-GE0/0/1] ip address dhcp-alloc
[R1] display ip interface GE 0/0/1` },
            { tipo: "lista", itens: [
              "<code>dhcp enable</code> is a prerequisite for both server and relay.",
              "<strong>Interface pool</strong>: on the same network as the interface, only for clients attached to it. <strong>Global pool</strong>: created in the system view, serves all interfaces; with a client on another network it needs a relay.",
              "Default lease: <strong>1 day</strong>."
            ]},
            { tipo: "prova", itens: [
              "Sequence DISCOVER → OFFER → REQUEST → ACK.",
              "When the client sends REQUEST: confirm the server, renew at 50% and at 87.5% (not to release, which is RELEASE).",
              "Ports 67 (server) and 68 (client)."
            ]}
          ]
        }
      ]
    },
//@en:flashcards
    // Chapter 8
    { id: "c08-f01", cap: "cap08", topico: "cabecalho", frente: "Size of the IPv4 header?", verso: "20 bytes fixed; up to 60 bytes with options." },
    { id: "c08-f02", cap: "cap08", topico: "cabecalho", frente: "Protocol field values for ICMP, IGMP, TCP and UDP?", verso: "1, 2, 6 and 17." },
    { id: "c08-f03", cap: "cap08", topico: "cabecalho", frente: "What is the TTL for?", verso: "It limits hops: decreases by 1 at each router and at 0 the packet is discarded (prevents loops)." },
    { id: "c08-f04", cap: "cap08", topico: "cabecalho", frente: "DF and MF bits?", verso: "DF = 1: don't fragment. MF = 1: more fragments follow (0 = last one)." },
    { id: "c08-f05", cap: "cap08", topico: "enderecos", frente: "Ranges of classes A, B and C and default masks?", verso: "A: 0–127 (/8). B: 128–191 (/16). C: 192–223 (/24)." },
    { id: "c08-f06", cap: "cap08", topico: "enderecos", frente: "What are classes D and E for?", verso: "D: multicast. E: experimental use. Only A, B and C go to hosts." },
    { id: "c08-f07", cap: "cap08", topico: "calculo", frente: "Formula for usable addresses?", verso: "2ⁿ − 2, with n = host bits (minus network and broadcast)." },
    { id: "c08-f08", cap: "cap08", topico: "privados", frente: "Private IP ranges?", verso: "10.0.0.0–10.255.255.255; 172.16.0.0–172.31.255.255; 192.168.0.0–192.168.255.255." },
    { id: "c08-f09", cap: "cap08", topico: "privados", frente: "What are 127.0.0.0/8 and 169.254.0.0/16?", verso: "Loopback (self-test of the device) and link-local (used when DHCP fails)." },
    { id: "c08-f10", cap: "cap08", topico: "privados", frente: "Who assigns public addresses?", verso: "IANA." },
    { id: "c08-f11", cap: "cap08", topico: "subredes", frente: "/25 in 192.168.10.0: subnets and hosts?", verso: "2 subnets (.0 and .128), 128 IPs and 126 usable each." },
    { id: "c08-f12", cap: "cap08", topico: "subredes", frente: "Suggested masks for management, interconnection and terminals?", verso: "/32 for management and loopback, /30 for interconnection between devices, /24 for terminals." },
    { id: "c08-f13", cap: "cap08", topico: "icmp", frente: "Type of Echo Request, Echo Reply and Destination Unreachable?", verso: "8, 0 and 3." },
    { id: "c08-f14", cap: "cap08", topico: "icmp", frente: "How does tracert work?", verso: "It sends packets with TTL 1, 2, 3...; each hop where the TTL reaches 0 returns a TTL-exceeded message, revealing the path." },
    { id: "c08-f15", cap: "cap08", topico: "dhcp", frente: "DHCP sequence for the first IP acquisition?", verso: "DISCOVER → OFFER → REQUEST → ACK." },
    { id: "c08-f16", cap: "cap08", topico: "dhcp", frente: "DHCP UDP ports?", verso: "Client 68, server 67." },
    { id: "c08-f17", cap: "cap08", topico: "dhcp", frente: "DHCP lease renewal?", verso: "50%: unicast REQUEST. 87.5%: broadcast REQUEST. Expired: DISCOVER." },
    { id: "c08-f18", cap: "cap08", topico: "dhcp", frente: "What is a DHCP relay for?", verso: "Passing DHCP messages on when client and server are in different broadcast domains; relay and server talk unicast." },
    { id: "c08-f19", cap: "cap08", topico: "dhcp", frente: "Interface pool vs. global pool?", verso: "Interface: same network as the interface, only its clients. Global: created in the system view, valid for all interfaces (with a relay if the client is on another network)." },
    { id: "c08-f20", cap: "cap08", topico: "dhcp", frente: "Default DHCP pool lease?", verso: "1 day." },
//@en:questoes
    // Chapter 8
    { id: "c08-q01", cap: "cap08", topico: "enderecos", tipo: "unica", fonte: "Material quiz",
      enunciado: "What is the class of address 201.222.5.64?",
      opcoes: ["Class A", "Class B", "Class C", "Class D"], correta: [2],
      explicacao: "Class C runs from 192 to 223 in the first octet." },
    { id: "c08-q02", cap: "cap08", topico: "subredes", tipo: "multipla", fonte: "Material quiz",
      enunciado: "A company has 192.168.20.0/24 and a department with 40 hosts. Which subnets can be allocated to it?",
      opcoes: ["192.168.20.64/26", "192.168.20.64/27", "192.168.20.128/26", "192.168.20.184/29"], correta: [0, 2],
      explicacao: "40 hosts need 6 host bits (2⁶ − 2 = 62), that is, /26. A /27 has only 30 usable addresses and a /29 only 6." },
    { id: "c08-q03", cap: "cap08", topico: "dhcp", tipo: "unica", fonte: "Material quiz",
      enunciado: "What is the correct sequence when a DHCP client gets an IP for the first time?",
      opcoes: ["DISCOVER - REQUEST - OFFER - ACK", "DISCOVER - OFFER - REQUEST - ACK", "REQUEST - DISCOVER - ACK - OFFER", "OFFER - DISCOVER - ACK - REQUEST"], correta: [1],
      explicacao: "The client discovers (DISCOVER), the server offers (OFFER), the client requests (REQUEST) and the server acknowledges (ACK)." },
    { id: "c08-q04", cap: "cap08", topico: "dhcp", tipo: "multipla", fonte: "Material quiz",
      enunciado: "In which situations does a DHCP client send a REQUEST message?",
      opcoes: ["To confirm the chosen server on the first IP acquisition", "To renew the lease when it reaches 50% of its validity", "To release the assigned IP", "To renew the lease when it reaches 87.5% of its validity"], correta: [0, 1, 3],
      explicacao: "To release the IP the client sends RELEASE, not REQUEST." },
    { id: "c08-q05", cap: "cap08", topico: "cabecalho", tipo: "unica", fonte: "Generated from the material",
      enunciado: "In the Protocol field of the IPv4 header, which value indicates UDP?",
      opcoes: ["1", "6", "17", "2"], correta: [2],
      explicacao: "1 = ICMP, 2 = IGMP, 6 = TCP, 17 = UDP." },
    { id: "c08-q06", cap: "cap08", topico: "cabecalho", tipo: "vf", fonte: "Generated from the material",
      enunciado: "The TTL is decremented by 1 at each router and, when it reaches 0, the packet is discarded.",
      correta: true,
      explicacao: "True. This prevents packets from circulating forever in a routing loop; the discarding device can notify the source with ICMP." },
    { id: "c08-q07", cap: "cap08", topico: "privados", tipo: "multipla", fonte: "Generated from the material",
      enunciado: "Which addresses are private?",
      opcoes: ["10.20.30.40", "172.32.1.1", "192.168.100.1", "172.20.5.5"], correta: [0, 2, 3],
      explicacao: "Private ranges: 10.0.0.0/8, 172.16.0.0 to 172.31.255.255 and 192.168.0.0/16. 172.32.1.1 is outside the private class B range." },
    { id: "c08-q08", cap: "cap08", topico: "privados", tipo: "unica", fonte: "Generated from the material",
      enunciado: "A PC set to DHCP did not find a server and ended up with 169.254.10.5. What type of address is this?",
      opcoes: ["Loopback", "Link-local", "Limited broadcast", "Private class B"], correta: [1],
      explicacao: "169.254.0.0/16 is link-local, used temporarily when the device cannot get an IP through DHCP." },
    { id: "c08-q09", cap: "cap08", topico: "calculo", tipo: "lacuna", fonte: "Generated from the material",
      enunciado: "What is the broadcast address of the network 172.16.10.1/16? ______",
      correta: ["172.16.255.255"],
      explicacao: "With /16, the last two octets are host bits. Setting them all to 1 gives 172.16.255.255. The network is 172.16.0.0." },
    { id: "c08-q10", cap: "cap08", topico: "subredes", tipo: "unica", fonte: "Generated from the material",
      enunciado: "How many usable addresses does a /28 subnet have?",
      opcoes: ["16", "14", "30", "12"], correta: [1],
      explicacao: "A /28 leaves 4 host bits: 2⁴ − 2 = 14." },
    { id: "c08-q11", cap: "cap08", topico: "icmp", tipo: "unica", fonte: "Generated from the material",
      enunciado: "Which tool discovers the hop-by-hop path to the destination using the TTL?",
      opcoes: ["ping", "tracert", "display ip interface", "arp"], correta: [1],
      explicacao: "tracert sends packets with increasing TTL; each hop that brings the TTL to 0 returns an ICMP message, revealing the path." },
    { id: "c08-q12", cap: "cap08", topico: "icmp", tipo: "unica", fonte: "Generated from the material",
      enunciado: "What is the Type of the ICMP Echo Request message?",
      opcoes: ["0", "3", "5", "8"], correta: [3],
      explicacao: "Echo Request = 8; Echo Reply = 0; Destination Unreachable = 3; Redirect = 5." },
    { id: "c08-q13", cap: "cap08", topico: "dhcp", tipo: "lacuna", fonte: "Generated from the material",
      enunciado: "The DHCP server uses UDP port ______.",
      correta: ["67"],
      explicacao: "Server 67 and client 68." },
    { id: "c08-q14", cap: "cap08", topico: "dhcp", tipo: "vf", fonte: "Generated from the material",
      enunciado: "When it reaches 50% of the lease, the DHCP client sends the renewal REQUEST as a broadcast.",
      correta: false,
      explicacao: "False. At 50% the REQUEST is unicast; at 87.5% (if there was no reply) it is broadcast." },
