//@en:capitulos
    /* ============================== CHAPTER 10 ============================== */
    {
      id: "cap10",
      numero: 10,
      titulo: "OSPF fundamentals and configuration",
      fonte: "HCIA-Datacom V2.0, course “OSPF Fundamentals and Configuration”",
      introducao: "Why use dynamic routing, distance-vector and link-state protocols, OSPF concepts (area, router ID, cost, packets, tables), adjacency establishment, network types, DR/BDR, multi-area and configuration.",
      topicos: [
        {
          id: "dinamico",
          titulo: "Dynamic routing protocols",
          blocos: [
            { tipo: "texto", html: "Static routes do not scale and do not react to changes. Dynamic protocols are flexible, reliable and scalable." },
            { tipo: "tabela", titulo: "Classification", cabecalho: ["Criterion", "Types"], linhas: [
              ["By scope", "<strong>IGP</strong> (within an AS): RIP, OSPF, IS-IS. <strong>EGP</strong> (between ASs): BGP"],
              ["By algorithm", "<strong>Distance-vector</strong>: RIP, BGP. <strong>Link-state</strong>: OSPF, IS-IS"]
            ]},
            { tipo: "definicoes", itens: [
              ["Distance-vector", "Periodically sends the routing table to neighbors; the router only knows direction and distance, not the topology. RIP uses hop count."],
              ["Link-state", "Sends <strong>LSAs</strong> (interface state, cost, neighbors), not tables. Each router builds the <strong>LSDB</strong> (view of the topology), runs <strong>SPF</strong> and creates a shortest-path tree with itself as the root."]
            ]},
            { tipo: "lista", titulo: "4 steps of link-state routing", ordenada: true, itens: [
              "Establish neighbor relationships.",
              "Exchange LSAs and synchronize the LSDB.",
              "Calculate the best paths (SPF).",
              "Install the routes in the table (RIB)."
            ]}
          ]
        },
        {
          id: "conceitos",
          titulo: "OSPF overview and concepts",
          blocos: [
            { tipo: "lista", itens: [
              "A <strong>link-state</strong> protocol, one of the most used IGPs. <strong>OSPFv2 (RFC 2328)</strong> for IPv4; <strong>OSPFv3 (RFC 2740)</strong> for IPv6.",
              "Supports <strong>VLSM</strong> and manual summarization; multi-area design allows larger networks.",
              "On a campus, it runs on the core and aggregation switches."
            ]},
            { tipo: "definicoes", itens: [
              ["Area", "A logical grouping identified by the area ID."],
              ["Router ID", "Identifies the router in the OSPF domain; must be unique. Manual (recommended, usually a loopback IP) or automatic."],
              ["Cost", "The OSPF metric: <strong>100 Mbit/s ÷ interface bandwidth</strong> (100 Mbit/s is the default reference bandwidth, adjustable). Route cost = sum of the costs of the <strong>outbound interfaces</strong> to the destination."]
            ]},
            { tipo: "texto", html: "Example from the material: a 1.54 Mbit/s serial link = cost 64; FE and GE = cost 1 with the default reference. A path with costs 10 + 1 + 64 = 75." },
            { tipo: "tabela", titulo: "OSPF packets", cabecalho: ["Packet", "Function"], linhas: [
              ["Hello", "Discover and maintain neighbors (periodic)"],
              ["DD (Database Description)", "Summary of the LSDB for synchronization"],
              ["LSR (Link State Request)", "Request specific LSAs (only after exchanging DDs)"],
              ["LSU (Link State Update)", "Send the requested LSAs"],
              ["LSAck", "Acknowledge receipt of LSAs"]
            ]},
            { tipo: "tabela", titulo: "The three tables", cabecalho: ["Table", "Command"], linhas: [
              ["Neighbors", "<code>display ospf peer</code> (or <code>display ospf peer brief</code>)"],
              ["LSDB", "<code>display ospf lsdb</code>"],
              ["OSPF routing table (different from the IP table)", "<code>display ospf routing</code>"]
            ]},
            { tipo: "prova", itens: [
              "The 5 packet types and their functions.",
              "Cost formula and sum of the outbound interfaces."
            ]}
          ]
        },
        {
          id: "adjacencia",
          titulo: "Adjacency establishment and states",
          blocos: [
            { tipo: "lista", ordenada: true, itens: [
              "<strong>Down → Init:</strong> receives the first Hello from the neighbor.",
              "<strong>Init → 2-Way:</strong> receives a Hello that contains its own router ID; they are <strong>neighbors</strong>.",
              "<strong>ExStart:</strong> master/slave negotiation with empty DDs; <strong>the higher router ID wins</strong>.",
              "<strong>Exchange:</strong> exchange of DDs with the LSDB summary; the slave acknowledges using the master's sequence number.",
              "<strong>Loading:</strong> LSR requests the missing LSAs, LSU sends them, LSAck acknowledges.",
              "<strong>Full:</strong> LSDBs synchronized; the <strong>adjacency</strong> is formed and each router calculates routes."
            ]},
            { tipo: "texto", html: "A neighbor relationship (2-Way) is the first step; an adjacency (Full) requires synchronized LSDBs. <code>display ospf peer</code> shows the neighbor's router ID and address, State, Mode (Master/Slave), Priority, DR, BDR, MTU." },
            { tipo: "prova", itens: [
              "On a broadcast network, the stable states are <strong>2-Way</strong> (between DROthers) and <strong>Full</strong>.",
              "Master = higher router ID."
            ]}
          ]
        },
        {
          id: "redes",
          titulo: "Network types and DR/BDR",
          blocos: [
            { tipo: "tabela", titulo: "OSPF network types", cabecalho: ["Type", "Example", "Note"], linhas: [
              ["P2P", "PPP link", "Default for PPP encapsulation"],
              ["Broadcast (BMA)", "Ethernet", "Default for Ethernet; has DR/BDR"],
              ["NBMA", "Frame Relay", "Multi-access without broadcast"],
              ["P2MP", "Several P2P links joined", "Never a default; configured by hand (e.g. a partially meshed NBMA)"]
            ]},
            { tipo: "texto", html: "In general both ends must have the <strong>same network type</strong> to become neighbors. Command: <code>ospf network-type { broadcast | nbma | p2mp | p2p }</code>." },
            { tipo: "definicoes", itens: [
              ["DR / BDR", "On multi-access networks (BMA and NBMA), to avoid too many adjacencies, only the DR and BDR form adjacencies with everyone. <strong>DROthers</strong> stay in <strong>2-Way</strong> with each other. The BDR takes over if the DR fails."],
              ["Election", "The higher DR priority wins (0 to 255; in the material's example the neighbor shows priority 1); tie → <strong>higher router ID</strong>. Priority <strong>0</strong> never becomes DR/BDR. The election is <strong>non-preemptive</strong>."]
            ]},
            { tipo: "prova", itens: [
              "Adjacencies form between: two routers on P2P, DR and BDR, BDR and DROther. Two DROthers do not.",
              "Priority 0 = never DR/BDR."
            ]}
          ]
        },
        {
          id: "areas",
          titulo: "Areas and router types",
          blocos: [
            { tipo: "texto", html: "With a single large area, the LSDB and routing table grow, SPF becomes heavy and every change floods the whole domain. <strong>Multi-area</strong> design limits LSA flooding to the area and allows summarization at the borders." },
            { tipo: "lista", itens: [
              "<strong>Area 0</strong> is the backbone; the others are non-backbone areas.",
              "Non-backbone areas <strong>cannot connect directly</strong>: they all must connect to area 0 (prevents inter-area loops).",
              "Small and medium networks: single area. Large networks: multi-area."
            ]},
            { tipo: "tabela", titulo: "Router types", cabecalho: ["Type", "Definition"], linhas: [
              ["IR (internal router)", "All interfaces in the same area"],
              ["ABR (area border router)", "Interfaces in two or more areas, at least one in area 0"],
              ["BR (backbone router)", "At least one interface in area 0"],
              ["ASBR", "Exchanges routes with other ASs; any router that imports external routes"]
            ]}
          ]
        },
        {
          id: "configuracao",
          titulo: "OSPF configuration",
          blocos: [
            { tipo: "codigo", titulo: "Commands", codigo:
`[Huawei] ospf 1 router-id 1.1.1.1
[Huawei-ospf-1] area 0
[Huawei-ospf-1-area-0.0.0.0] network 10.1.12.0 0.0.0.3
[Huawei-GE0/0/0] ospf cost 10
[Huawei-ospf-1] bandwidth-reference 1000
[Huawei-GE0/0/0] ospf dr-priority 100` },
            { tipo: "lista", itens: [
              "Default process: <strong>1</strong>; without a router ID, the system picks the IP of an interface.",
              "Area ID: an integer from 0 to 4294967295 or dotted decimal format.",
              "<code>network</code> uses a <strong>wildcard mask</strong>: the inverse of the mask (0.0.0.255 = /24; 0.0.0.3 = /30; 0.0.0.0 = /32).",
              "<code>ospf cost</code>: 1 to 65535. <code>bandwidth-reference</code>: 1 to 2147483648 Mbit/s, default 100. <code>ospf dr-priority</code>: 0 to 255."
            ]},
            { tipo: "codigo", titulo: "Multi-area example (R2 is the ABR)", codigo:
`[R1] ospf 1 router-id 1.1.1.1
[R1-ospf-1] area 0
[R1-ospf-1-area-0.0.0.0] network 1.1.1.1 0.0.0.0
[R1-ospf-1-area-0.0.0.0] network 10.1.12.0 0.0.0.3
[R2] ospf 1 router-id 2.2.2.2
[R2-ospf-1] area 0
[R2-ospf-1-area-0.0.0.0] network 10.1.12.0 0.0.0.3
[R2-ospf-1-area-0.0.0.0] quit
[R2-ospf-1] area 1
[R2-ospf-1-area-0.0.0.1] network 10.1.23.0 0.0.0.3
<R2> display ospf peer brief
<R1> display ip routing-table
<R1> ping -a 1.1.1.1 3.3.3.3` }
          ]
        }
      ]
    },
//@en:flashcards
    // Chapter 10
    { id: "c10-f01", cap: "cap10", topico: "dinamico", frente: "IGP vs. EGP?", verso: "An IGP runs within an AS (RIP, OSPF, IS-IS). An EGP runs between ASs (BGP)." },
    { id: "c10-f02", cap: "cap10", topico: "dinamico", frente: "Distance-vector vs. link-state?", verso: "Distance-vector sends the routing table (RIP, BGP). Link-state sends LSAs, builds the LSDB and calculates with SPF (OSPF, IS-IS)." },
    { id: "c10-f03", cap: "cap10", topico: "dinamico", frente: "4 steps of a link-state protocol?", verso: "Form neighbor relationships, synchronize the LSDB, calculate SPF, install routes." },
    { id: "c10-f04", cap: "cap10", topico: "conceitos", frente: "OSPFv2 vs. OSPFv3?", verso: "OSPFv2 (RFC 2328) for IPv4; OSPFv3 (RFC 2740) for IPv6." },
    { id: "c10-f05", cap: "cap10", topico: "conceitos", frente: "OSPF cost formula?", verso: "100 Mbit/s (default reference) ÷ interface bandwidth. Route cost = sum of the outbound interfaces." },
    { id: "c10-f06", cap: "cap10", topico: "conceitos", frente: "The 5 OSPF packets?", verso: "Hello, DD, LSR, LSU and LSAck." },
    { id: "c10-f07", cap: "cap10", topico: "conceitos", frente: "The 3 OSPF tables and their commands?", verso: "Neighbors (display ospf peer), LSDB (display ospf lsdb) and OSPF routing (display ospf routing)." },
    { id: "c10-f08", cap: "cap10", topico: "adjacencia", frente: "OSPF adjacency states in order?", verso: "Down, Init, 2-Way, ExStart, Exchange, Loading, Full." },
    { id: "c10-f09", cap: "cap10", topico: "adjacencia", frente: "When does the state go from Init to 2-Way?", verso: "When the router receives a Hello that contains its own router ID." },
    { id: "c10-f10", cap: "cap10", topico: "adjacencia", frente: "Who becomes master in the ExStart negotiation?", verso: "The router with the higher router ID." },
    { id: "c10-f11", cap: "cap10", topico: "redes", frente: "Default OSPF network type on Ethernet and on PPP?", verso: "Ethernet: broadcast (BMA). PPP: P2P." },
    { id: "c10-f12", cap: "cap10", topico: "redes", frente: "How is the DR elected?", verso: "Highest DR priority (0–255); tie, highest router ID. Priority 0 never becomes DR/BDR. Non-preemptive." },
    { id: "c10-f13", cap: "cap10", topico: "redes", frente: "What state do two DROthers stay in?", verso: "2-Way. They only form an adjacency (Full) with the DR and BDR." },
    { id: "c10-f14", cap: "cap10", topico: "areas", frente: "Rule for connecting OSPF areas?", verso: "Every non-backbone area must connect to area 0; they cannot connect directly to each other." },
    { id: "c10-f15", cap: "cap10", topico: "areas", frente: "ABR vs. ASBR?", verso: "ABR: interfaces in two or more areas, one of them in area 0. ASBR: exchanges/imports routes from other ASs." },
    { id: "c10-f16", cap: "cap10", topico: "configuracao", frente: "Basic commands for OSPF in area 0?", verso: "ospf 1 router-id 1.1.1.1; area 0; network 10.1.12.0 0.0.0.3." },
    { id: "c10-f17", cap: "cap10", topico: "configuracao", frente: "What is the wildcard mask in the network command?", verso: "The inverse of the mask: 0.0.0.255 = /24, 0.0.0.3 = /30, 0.0.0.0 = /32." },
//@en:questoes
    // Chapter 10
    { id: "c10-q01", cap: "cap10", topico: "adjacencia", tipo: "multipla", fonte: "Material quiz",
      enunciado: "On a broadcast network, which OSPF neighbor states are considered stable?",
      opcoes: ["ExStart", "2-Way", "Exchange", "Full"], correta: [1, 3],
      explicacao: "Full between adjacent routers (with the DR/BDR) and 2-Way between DROthers. ExStart and Exchange are transitional." },
    { id: "c10-q02", cap: "cap10", topico: "redes", tipo: "multipla", fonte: "Material quiz",
      enunciado: "Which pairs of routers form an adjacency?",
      opcoes: ["Two routers on a P2P link", "DR and BDR on a broadcast network", "Two DROthers on an NBMA network", "BDR and DROther on a broadcast network"], correta: [0, 1, 3],
      explicacao: "DROthers do not form adjacencies with each other (they stay in 2-Way); only with the DR and BDR." },
    { id: "c10-q03", cap: "cap10", topico: "dinamico", tipo: "unica", fonte: "Generated from the material",
      enunciado: "Which protocol is a link-state protocol?",
      opcoes: ["RIP", "BGP", "OSPF", "Static route"], correta: [2],
      explicacao: "OSPF and IS-IS are link-state; RIP and BGP are distance-vector." },
    { id: "c10-q04", cap: "cap10", topico: "conceitos", tipo: "unica", fonte: "Generated from the material",
      enunciado: "Which OSPF packet requests specific LSAs from a neighbor?",
      opcoes: ["Hello", "DD", "LSR", "LSAck"], correta: [2],
      explicacao: "LSR (Link State Request) asks for the missing LSAs; LSU delivers them and LSAck acknowledges." },
    { id: "c10-q05", cap: "cap10", topico: "conceitos", tipo: "unica", fonte: "Generated from the material",
      enunciado: "With the default reference bandwidth, what is the OSPF cost of a 100 Mbit/s interface?",
      opcoes: ["1", "10", "64", "100"], correta: [0],
      explicacao: "Cost = 100 Mbit/s ÷ bandwidth. 100 ÷ 100 = 1." },
    { id: "c10-q06", cap: "cap10", topico: "adjacencia", tipo: "unica", fonte: "Generated from the material",
      enunciado: "In the master/slave negotiation (ExStart), which router becomes master?",
      opcoes: ["The one with the lower router ID", "The one with the higher router ID", "The one with the higher DR priority", "The one that sent the first Hello"], correta: [1],
      explicacao: "The master is determined by the higher router ID." },
    { id: "c10-q07", cap: "cap10", topico: "redes", tipo: "vf", fonte: "Generated from the material",
      enunciado: "A router with a DR priority of 0 will never be elected DR or BDR.",
      correta: true,
      explicacao: "True. Only interfaces with a priority greater than 0 take part in the election." },
    { id: "c10-q08", cap: "cap10", topico: "redes", tipo: "vf", fonte: "Generated from the material",
      enunciado: "If we raise a router's DR priority after the election, it takes over from the current DR.",
      correta: false,
      explicacao: "False. DR/BDR election is non-preemptive." },
    { id: "c10-q09", cap: "cap10", topico: "areas", tipo: "unica", fonte: "Generated from the material",
      enunciado: "A router has interfaces in area 0 and area 1. How is it classified?",
      opcoes: ["IR", "ABR", "ASBR", "DROther"], correta: [1],
      explicacao: "An ABR has interfaces in two or more areas, at least one in area 0 (it is also a BR)." },
    { id: "c10-q10", cap: "cap10", topico: "configuracao", tipo: "lacuna", fonte: "Generated from the material",
      enunciado: "To advertise the network 10.1.12.0/30 in OSPF, use <code>network 10.1.12.0 ______</code>.",
      correta: ["0.0.0.3"],
      explicacao: "The network command uses the wildcard mask, the inverse of the mask: /30 = 255.255.255.252 → 0.0.0.3." },
    { id: "c10-q11", cap: "cap10", topico: "areas", tipo: "vf", fonte: "Generated from the material",
      enunciado: "Two non-backbone OSPF areas can be connected directly without going through area 0.",
      correta: false,
      explicacao: "False. All non-backbone areas must connect to area 0, to prevent inter-area loops." },
