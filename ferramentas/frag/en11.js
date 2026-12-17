//@en:capitulos
    /* ============================== CHAPTER 11 ============================== */
    {
      id: "cap11",
      numero: 11,
      titulo: "IPv6 addressing and configuration",
      fonte: "HCIA-Datacom V2.0, course “IPv6 Address and Configuration”",
      introducao: "Why IPv6, address format and abbreviation, types (unicast, multicast, anycast), header and extensions, ICMPv6, NDP (router discovery, address resolution, DAD), SLAAC, DHCPv6 and configuration.",
      topicos: [
        {
          id: "motivacao",
          titulo: "Why IPv6",
          blocos: [
            { tipo: "texto", html: "On <strong>February 3, 2011</strong> IANA allocated its last IPv4 addresses to the five RIRs (APNIC, LACNIC, AFRINIC, RIPE, ARIN). NAT and CIDR only delayed exhaustion." },
            { tipo: "lista", titulo: "Advantages of IPv6", itens: [
              "Almost unlimited space: <strong>128 bits</strong>.",
              "Hierarchical structure that makes summarization easier.",
              "Plug and play with <strong>SLAAC</strong>.",
              "Simplified header and extension headers.",
              "Security (IPsec) and end-to-end integrity without NAT.",
              "Better mobility and QoS with the <strong>Flow Label</strong> field (20 bits)."
            ]}
          ]
        },
        {
          id: "formato",
          titulo: "Format and abbreviation",
          blocos: [
            { tipo: "texto", html: "128 bits in <strong>8 groups of 16 bits</strong>, in hexadecimal, separated by colons; upper and lower case are equivalent. Address/prefix notation: 2001:0DB8:2345:CD30:1230:4567:89AB:CDEF/64 (subnet 2001:0DB8:2345:CD30::/64)." },
            { tipo: "lista", titulo: "Abbreviation rules", itens: [
              "<strong>Leading</strong> zeros in each group can be omitted (if the group is all 0s, at least one 0 stays). Trailing zeros cannot.",
              "One or more consecutive all-zero groups can become <strong>::</strong>, but <strong>only once</strong> in the address (two :: make the address ambiguous)."
            ]},
            { tipo: "tabela", titulo: "Examples", cabecalho: ["Full", "Abbreviated"], linhas: [
              ["0000:0000:0000:0000:0000:0000:0000:0001", "::1"],
              ["2001:0DB8:0000:0000:FB00:1400:5000:45FF", "2001:DB8::FB00:1400:5000:45FF"],
              ["2001:0DB8:0000:0000:0000:2A2A:0000:0001", "2001:DB8::2A2A:0:1"],
              ["2001:0DB8:0000:0000:032A:0000:0000:2D70", "2001:DB8::32A:0:0:2D70 or 2001:DB8:0:0:32A::2D70"]
            ]}
          ]
        },
        {
          id: "tipos",
          titulo: "IPv6 address types",
          blocos: [
            { tipo: "texto", html: "Three types: <strong>unicast</strong> (one interface; an interface often has several IPv6 addresses), <strong>multicast</strong> (a group of interfaces) and <strong>anycast</strong> (a group of interfaces on different nodes; the packet goes to the <strong>nearest</strong> one). <strong>There is no broadcast in IPv6.</strong>" },
            { tipo: "tabela", titulo: "Unicast addresses", cabecalho: ["Type", "Prefix", "Use"], linhas: [
              ["Unspecified", "::/128", "Source of some packets (e.g. NS in DAD, DHCPv6 request)"],
              ["Loopback", "::1/128", "Local test (like 127.0.0.1)"],
              ["Link-local (LLA)", "FE80::/10", "Only on the local link (SLAAC, ND); every IPv6 interface must have one; not forwarded off the link"],
              ["Global unicast (GUA)", "2000::/3", "Unique on the Internet, like a public IP. Global prefix (≥45 bits, from the provider) + subnet (16) + interface ID (64)"],
              ["Unique local (ULA)", "FC00::/7 (in use FD00::/8)", "Private, like 10.x/172.16.x/192.168.x; not routed on the Internet"]
            ]},
            { tipo: "texto", html: "Unicast address = <strong>network prefix</strong> + <strong>interface ID</strong>; for common GUAs and LLAs, both are <strong>64 bits</strong>." },
            { tipo: "definicoes", itens: [
              ["EUI-64", "Generates the 64-bit interface ID from the 48-bit MAC: <strong>insert FFFE in the middle</strong> and <strong>invert the 7th bit</strong> (from 0 to 1). E.g. 08-70-5A-90-1A-01 → 0A70:5AFF:FE90:1A01. Drawback: the MAC can be deduced from the IP. It can also be random (Windows) or manual."],
              ["Multicast", "Prefix <strong>FF00::/8</strong> + Flags (0 = permanent, 1 = temporary) + Scope (1 interface, 2 link, 5 site, 8 organization, E global) + Group ID. E.g. FF02::1 (all nodes), FF02::2 (all routers)."],
              ["IPv6 multicast MAC", "<strong>33:33</strong> + the last 32 bits of the IPv6 multicast address."],
              ["Solicited-node", "A multicast address generated for each unicast/anycast address: a fixed 104-bit prefix + the <strong>last 24 bits</strong> of the address (FF02::1:FFxx:xxxx). Used in address resolution and DAD, replacing the ARP broadcast."],
              ["Anycast", "Same format as unicast; provides redundancy and access to the nearest server."]
            ]},
            { tipo: "tabela", titulo: "IPv4 vs. IPv6", cabecalho: ["Item", "IPv4", "IPv6"], linhas: [
              ["Space", "2³²", "2¹²⁸"],
              ["Notation", "Dotted decimal", "Hexadecimal with colons"],
              ["Types", "Unicast, multicast, broadcast", "Unicast, multicast, anycast"],
              ["Classes", "A, B, C...", "None"],
              ["Multicast", "224.0.0.0/4", "FF00::/8"],
              ["Unspecified / loopback", "0.0.0.0 / 127.0.0.0/8", ":: / ::1"],
              ["Public / private", "Public / 10, 172.16, 192.168", "GUA / ULA (FD00::/8)"],
              ["Automatic without DHCP", "APIPA 169.254.0.0/16", "Link-local FE80::/10"]
            ]},
            { tipo: "prova", itens: [
              "Identify the type by the prefix: FE80 (link-local), 2000::/3 (global), FD00 (ULA), FF (multicast).",
              "IPv6 has no broadcast.",
              "EUI-64 calculation."
            ]}
          ]
        },
        {
          id: "cabecalho",
          titulo: "IPv6 header and extensions",
          blocos: [
            { tipo: "texto", html: "Packet = <strong>basic header (40 bytes fixed)</strong> + extension headers (optional) + upper-layer data." },
            { tipo: "tabela", titulo: "Basic header fields", cabecalho: ["Field", "Size", "Function"], linhas: [
              ["Version", "4 bits", "6"],
              ["Traffic Class", "8 bits", "Priority (like ToS)"],
              ["Flow Label", "20 bits", "New: identifies a flow"],
              ["Payload Length", "16 bits", "Length of extensions + data (up to 65535)"],
              ["Next Header", "8 bits", "Next extension or upper-layer protocol (6 = TCP, 43 = Routing, 44 = Fragment, 58 = ICMPv6)"],
              ["Hop Limit", "8 bits", "Like TTL"],
              ["Source / Destination", "128 bits each", "Addresses"]
            ]},
            { tipo: "lista", titulo: "Improvements over IPv4", itens: [
              "No Layer 3 checksum (it already exists at Layers 2 and 4).",
              "No fragmentation by intermediate routers: <strong>only the source fragments</strong>.",
              "Fixed-length header: faster processing.",
              "IPsec support and the new Flow Label."
            ]},
            { tipo: "lista", titulo: "Extension headers (RFC 2460), in this order", itens: [
              "Hop-by-Hop Options (processed by every hop), Destination Options, Routing, Fragment, Authentication, Encapsulating Security Payload, Destination Options.",
              "Each appears at most once, except Destination Options (up to twice). Length is a multiple of 8 bytes, with no 40-byte limit."
            ]}
          ]
        },
        {
          id: "icmpv6",
          titulo: "ICMPv6 and PMTU",
          blocos: [
            { tipo: "texto", html: "ICMPv6 (Next Header = <strong>58</strong>) handles autoconfiguration, address resolution, conflict detection, route selection and errors. Type 0–127 = <strong>error</strong>; 128–255 = <strong>informational</strong>." },
            { tipo: "tabela", titulo: "ICMPv6 messages", cabecalho: ["Type", "Name"], linhas: [
              ["1", "Destination Unreachable"],
              ["2", "Packet Too Big"],
              ["3", "Time Exceeded"],
              ["4", "Parameter Problem"],
              ["128 / 129", "Echo Request / Echo Reply (ping)"],
              ["133 / 134", "RS / RA"],
              ["135 / 136", "NS / NA"]
            ]},
            { tipo: "texto", html: "<strong>PMTUD</strong>: since routers do not fragment, the source discovers the smallest MTU along the path (PMTU). Each router that cannot pass the packet on replies with ICMPv6 <strong>Type 2 (Packet Too Big)</strong> stating its MTU, and the source reduces the size." }
          ]
        },
        {
          id: "ndp",
          titulo: "NDP: router discovery, address resolution and DAD",
          blocos: [
            { tipo: "texto", html: "<strong>NDP</strong> uses ICMPv6 for router discovery, address resolution (replaces ARP), DAD, SLAAC, neighbor tracking, prefix renumbering and redirection. Messages: <strong>RS, RA, NS, NA</strong>." },
            { tipo: "tabela", titulo: "Functions and messages", cabecalho: ["Function", "Messages", "Details"], linhas: [
              ["Router discovery", "RS (133) and RA (134)", "The host sends RS to FF02::2; the router replies with RA to FF02::1, with source = its link-local address. Periodic RAs between 200 s and 600 s (default). The host creates a default route to the router's link-local address"],
              ["Address resolution", "NS (135) and NA (136)", "NS to the target's solicited-node multicast address, carrying the source MAC; the target replies with NA carrying its MAC"],
              ["DAD", "NS and NA", "Before using any unicast address (including link-local): NS with source <strong>::</strong> to the solicited-node address; if an NA comes back, the address is in use. Before passing DAD the address is <strong>tentative</strong>"]
            ]},
            { tipo: "prova", itens: [
              "IPv6 address resolution uses NS and NA.",
              "Numbers: RS 133, RA 134, NS 135, NA 136; Echo 128/129."
            ]}
          ]
        },
        {
          id: "autoconfig",
          titulo: "SLAAC and DHCPv6",
          blocos: [
            { tipo: "lista", titulo: "SLAAC (stateless, based on NDP)", ordenada: true, itens: [
              "Generate the link-local address with the interface ID.",
              "Run DAD on the link-local address.",
              "Send RS.",
              "Receive RA with the prefix (the router also sends RAs without RS).",
              "Generate the global unicast address with prefix + interface ID.",
              "Run DAD on the new address."
            ]},
            { tipo: "definicoes", itens: [
              ["M bit (Managed)", "In the RA, default 0 = SLAAC. M = 1: get the address and other parameters through DHCPv6 (ignores O)."],
              ["O bit (Other)", "Default 0. O = 1: address through SLAAC and other parameters (e.g. DNS) through DHCPv6 (stateless DHCPv6)."],
              ["Stateful DHCPv6", "The server assigns addresses/prefixes and parameters and keeps the state."],
              ["Four-message exchange", "<strong>Solicit → Advertise → Request → Reply</strong>; used with several servers."],
              ["Two-message exchange", "<strong>Solicit (with Rapid Commit) → Reply</strong>; used with a single server."],
              ["DHCPv6 relay", "The client sends to <strong>FF02::1:2</strong>; the relay encapsulates it in Relay-Forward and receives Relay-Reply."]
            ]},
            { tipo: "tabela", titulo: "DHCPv6 vs. SLAAC", cabecalho: ["", "DHCPv6", "SLAAC (NDP)"], linhas: [
              ["Management", "Stateful", "Stateless"],
              ["Prefixes", "128 bits and various lengths; scalable", "Only 64-bit prefixes"],
              ["Configuration", "Complex", "Simple"],
              ["Security", "High", "Weak"]
            ]},
            { tipo: "alerta", html: "According to the material, Android terminals do not obtain IPv6 addresses through stateful DHCPv6." }
          ]
        },
        {
          id: "configuracao",
          titulo: "IPv6 configuration",
          blocos: [
            { tipo: "codigo", titulo: "Commands", codigo:
`[Huawei-GE0/0/0] ipv6 enable
[Huawei-GE0/0/0] ipv6 address auto link-local
[Huawei-GE0/0/0] ipv6 address FE80::1 link-local
[Huawei-GE0/0/0] ipv6 address 2001::1 64
[Huawei-GE0/0/0] ipv6 address auto global
[Huawei-GE0/0/0] ipv6 address auto dhcp
[Huawei-GE0/0/0] ipv6 nd ra halt disable
[Huawei] ipv6 route-static 2001:: 64 2003::1
[Huawei] display ipv6 interface brief` },
            { tipo: "codigo", titulo: "R2 as a stateful DHCPv6 server", codigo:
`[R2] dhcp enable
[R2] dhcpv6 pool pool1
[R2-dhcpv6-pool-pool1] address prefix 2002::/64
[R2] interface GE 0/0/0
[R2-GE0/0/0] dhcpv6 server pool1
[R2-GE0/0/0] ipv6 nd ra halt disable
[R2-GE0/0/0] ipv6 nd autoconfig managed-address-flag
[R2-GE0/0/0] ipv6 nd autoconfig other-flag
[R3-GE0/0/0] ipv6 address auto dhcp
[R3-GE0/0/0] ipv6 address auto global default` },
            { tipo: "alerta", html: "By default, a Huawei router interface <strong>does not send RAs</strong>; you need <code>ipv6 nd ra halt disable</code> so hosts can use SLAAC." }
          ]
        }
      ]
    },
//@en:flashcards
    // Chapter 11
    { id: "c11-f01", cap: "cap11", topico: "motivacao", frente: "When did IANA run out of IPv4 addresses?", verso: "On February 3, 2011, when it allocated the last blocks to the 5 RIRs." },
    { id: "c11-f02", cap: "cap11", topico: "formato", frente: "IPv6 address format?", verso: "128 bits, 8 groups of 16 bits in hexadecimal separated by colons." },
    { id: "c11-f03", cap: "cap11", topico: "formato", frente: "IPv6 abbreviation rules?", verso: "Drop leading zeros in each group and replace consecutive all-zero groups with :: only once." },
    { id: "c11-f04", cap: "cap11", topico: "formato", frente: "Abbreviate 2001:0DB8:0000:0000:032A:0000:0000:2D70.", verso: "2001:DB8::32A:0:0:2D70 or 2001:DB8:0:0:32A::2D70." },
    { id: "c11-f05", cap: "cap11", topico: "tipos", frente: "Three IPv6 address types?", verso: "Unicast, multicast and anycast. There is no broadcast." },
    { id: "c11-f06", cap: "cap11", topico: "tipos", frente: "Prefixes of link-local, global unicast and ULA?", verso: "Link-local FE80::/10; global 2000::/3; ULA FC00::/7 (in use FD00::/8)." },
    { id: "c11-f07", cap: "cap11", topico: "tipos", frente: "IPv6 unspecified and loopback addresses?", verso: "::/128 and ::1/128." },
    { id: "c11-f08", cap: "cap11", topico: "tipos", frente: "How does EUI-64 work?", verso: "It inserts FFFE in the middle of the 48-bit MAC and inverts the 7th bit, producing the 64-bit interface ID." },
    { id: "c11-f09", cap: "cap11", topico: "tipos", frente: "Prefix of the IPv6 multicast MAC?", verso: "33:33 + the last 32 bits of the IPv6 multicast address." },
    { id: "c11-f10", cap: "cap11", topico: "tipos", frente: "What is the solicited-node address for?", verso: "A multicast address with the last 24 bits of the unicast address; used in address resolution and DAD." },
    { id: "c11-f11", cap: "cap11", topico: "cabecalho", frente: "Size of the IPv6 basic header?", verso: "40 bytes fixed." },
    { id: "c11-f12", cap: "cap11", topico: "cabecalho", frente: "Who fragments packets in IPv6?", verso: "Only the source; intermediate routers do not fragment." },
    { id: "c11-f13", cap: "cap11", topico: "icmpv6", frente: "ICMPv6 Next Header value and Type ranges?", verso: "58. Type 0–127 = error; 128–255 = informational." },
    { id: "c11-f14", cap: "cap11", topico: "icmpv6", frente: "Which ICMPv6 message is used in PMTUD?", verso: "Type 2, Packet Too Big." },
    { id: "c11-f15", cap: "cap11", topico: "ndp", frente: "Types of RS, RA, NS and NA?", verso: "133, 134, 135 and 136." },
    { id: "c11-f16", cap: "cap11", topico: "ndp", frente: "Which messages perform IPv6 address resolution?", verso: "NS and NA (they replace ARP)." },
    { id: "c11-f17", cap: "cap11", topico: "ndp", frente: "Source address of the NS in DAD?", verso: "The unspecified address ::, sent to the solicited-node address of the address being tested." },
    { id: "c11-f18", cap: "cap11", topico: "autoconfig", frente: "Meaning of the M and O bits in the RA?", verso: "M=1: address and parameters through DHCPv6. O=1: only other parameters (e.g. DNS) through DHCPv6. Both 0: SLAAC." },
    { id: "c11-f19", cap: "cap11", topico: "autoconfig", frente: "DHCPv6 four-message and two-message exchanges?", verso: "4: Solicit, Advertise, Request, Reply. 2: Solicit (Rapid Commit) and Reply." },
    { id: "c11-f20", cap: "cap11", topico: "configuracao", frente: "Why use ipv6 nd ra halt disable?", verso: "By default a Huawei router does not send RAs; without it hosts cannot use SLAAC." },
//@en:questoes
    // Chapter 11
    { id: "c11-q01", cap: "cap11", topico: "formato", tipo: "multipla", fonte: "Material quiz (adapted)",
      enunciado: "Which are correct abbreviations of 2001:0DB8:0000:0000:032A:0000:0000:2D70?",
      opcoes: ["2001:DB8::32A:0:0:2D70", "2001:DB8:0:0:32A::2D70", "2001:DB8::32A::2D70", "2001:DB8::32A0::2D7"], correta: [0, 1],
      explicacao: "The :: can appear only once; using two makes the address ambiguous. Trailing zeros (32A0, 2D7) cannot be omitted." },
    { id: "c11-q02", cap: "cap11", topico: "ndp", tipo: "multipla", fonte: "Material quiz (adapted)",
      enunciado: "Which messages perform address resolution in IPv6?",
      opcoes: ["NS", "NA", "RS", "ARP Request"], correta: [0, 1],
      explicacao: "Resolution uses NS (135) and NA (136). RS/RA are for router discovery, and ARP does not exist in IPv6." },
    { id: "c11-q03", cap: "cap11", topico: "cabecalho", tipo: "multipla", fonte: "Material quiz (adapted)",
      enunciado: "What are differences of the IPv6 header compared with IPv4?",
      opcoes: ["It removed the Layer 3 checksum", "Intermediate routers do not fragment", "Fixed-length basic header", "It added the TTL field"], correta: [0, 1, 2],
      explicacao: "IPv6 also added the Flow Label and supports IPsec better. The TTL equivalent is Hop Limit, which is not new." },
    { id: "c11-q04", cap: "cap11", topico: "autoconfig", tipo: "unica", fonte: "Material quiz (adapted)",
      enunciado: "With SLAAC, where does the host get the prefix to form its global address?",
      opcoes: ["From a DHCPv6 server", "From the router's RA message", "From the router's MAC", "From an NS"], correta: [1],
      explicacao: "The host takes the prefix from the RA, combines it with its interface ID (e.g. EUI-64) and runs DAD." },
    { id: "c11-q05", cap: "cap11", topico: "tipos", tipo: "unica", fonte: "Generated from the material",
      enunciado: "What is the prefix of IPv6 link-local addresses?",
      opcoes: ["2000::/3", "FC00::/7", "FE80::/10", "FF00::/8"], correta: [2],
      explicacao: "Link-local FE80::/10; global 2000::/3; ULA FC00::/7; multicast FF00::/8." },
    { id: "c11-q06", cap: "cap11", topico: "tipos", tipo: "vf", fonte: "Generated from the material",
      enunciado: "IPv6 defines broadcast addresses.",
      correta: false,
      explicacao: "False. IPv6 has unicast, multicast and anycast; there is no broadcast." },
    { id: "c11-q07", cap: "cap11", topico: "tipos", tipo: "unica", fonte: "Generated from the material",
      enunciado: "Which EUI-64 interface ID results from the MAC 08-70-5A-90-1A-01?",
      opcoes: ["0870:5AFF:FE90:1A01", "0A70:5AFF:FE90:1A01", "0A70:5A90:FFFE:1A01", "0870:5A90:1A01:FFFE"], correta: [1],
      explicacao: "Insert FFFE in the middle (0870:5AFF:FE90:1A01) and invert the 7th bit of the first byte (08 → 0A)." },
    { id: "c11-q08", cap: "cap11", topico: "cabecalho", tipo: "lacuna", fonte: "Generated from the material",
      enunciado: "The IPv6 basic header has a fixed length of ______ bytes.",
      correta: ["40"],
      explicacao: "40 bytes fixed; IPv4 ranges from 20 to 60." },
    { id: "c11-q09", cap: "cap11", topico: "icmpv6", tipo: "unica", fonte: "Generated from the material",
      enunciado: "What is the Type of the ICMPv6 Echo Request message?",
      opcoes: ["8", "128", "129", "135"], correta: [1],
      explicacao: "In ICMPv6, Echo Request is 128 and Echo Reply is 129. (In ICMPv4 they were 8 and 0.)" },
    { id: "c11-q10", cap: "cap11", topico: "autoconfig", tipo: "unica", fonte: "Generated from the material",
      enunciado: "An RA arrives with M bit = 0 and O bit = 1. How does the host configure itself?",
      opcoes: ["Everything through DHCPv6", "Address through SLAAC and other parameters (e.g. DNS) through DHCPv6", "Everything through SLAAC, without DHCPv6", "It does not configure itself"], correta: [1],
      explicacao: "O = 1 means only the other parameters come from DHCPv6 (stateless DHCPv6); the address comes from SLAAC because M = 0." },
    { id: "c11-q11", cap: "cap11", topico: "configuracao", tipo: "vf", fonte: "Generated from the material",
      enunciado: "By default, Huawei router interfaces send RA messages.",
      correta: false,
      explicacao: "False. You need <code>ipv6 nd ra halt disable</code> to enable sending RAs." },
    { id: "c11-q12", cap: "cap11", topico: "ndp", tipo: "unica", fonte: "Generated from the material",
      enunciado: "In DAD, what is the source address of the NS that is sent?",
      opcoes: ["The address being tested", "::", "FF02::1", "The router's link-local address"], correta: [1],
      explicacao: "Since the address is still tentative, the NS goes out with source :: (unspecified) to the solicited-node address of the address being tested." },
