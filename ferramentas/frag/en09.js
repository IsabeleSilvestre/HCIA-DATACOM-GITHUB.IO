//@en:capitulos
    /* ============================== CHAPTER 9 ============================== */
    {
      id: "cap09",
      numero: 9,
      titulo: "IP routing basics",
      fonte: "HCIA-Datacom V2.0, course “IP Routing Basics”",
      introducao: "What routing is, the routing table (preference, cost, longest prefix), direct and static routes, inter-VLAN communication (physical interface, sub-interface and VLANIF), default route, recursion, floating routes and summarization.",
      topicos: [
        {
          id: "conceitos",
          titulo: "Routing and the routing table",
          blocos: [
            { tipo: "texto", html: "<strong>Routing</strong> is selecting the path to forward packets between subnets. The routing device (usually a router) looks at the <strong>destination IP</strong>, checks its <strong>routing table</strong> and sends the packet to the next router; the last router does the Layer 2 addressing up to the host." },
            { tipo: "definicoes", itens: [
              ["Destination/Mask", "Identifies the destination subnet."],
              ["Outbound interface", "The local interface the packet leaves through."],
              ["Next hop", "The IP of the next router's interface. The outbound interface alone is not enough to identify the next device."],
              ["Routing table", "Holds only the <strong>best</strong> routes, not every route discovered."]
            ]},
            { tipo: "tabela", titulo: "How a router obtains routes", cabecalho: ["Type", "Source"], linhas: [
              ["Direct", "Generated automatically for networks attached to the router's interfaces"],
              ["Static", "Configured manually by the administrator"],
              ["Dynamic", "Learned through routing protocols, such as OSPF"]
            ]},
            { tipo: "codigo", titulo: "View the table", codigo: `<Huawei> display ip routing-table` },
            { tipo: "texto", html: "Columns: <strong>Destination/Mask</strong>, <strong>Proto</strong> (source protocol), <strong>Pre</strong> (preference), <strong>Cost</strong> (metric), <strong>Flags</strong> (R = relay, D = download to FIB), <strong>NextHop</strong> and <strong>Interface</strong>." }
          ]
        },
        {
          id: "selecao",
          titulo: "Choosing the best route: preference, metric and longest prefix",
          blocos: [
            { tipo: "lista", ordenada: true, itens: [
              "Routes to the same destination/mask from <strong>different sources</strong>: the one with the <strong>lowest preference value</strong> wins.",
              "Same source (same preference): the one with the <strong>lowest metric (cost)</strong> wins. Common metrics: hops, bandwidth, delay.",
              "Same preference and same metric: they are <strong>equal-cost routes</strong> and load-balance."
            ]},
            { tipo: "tabela", titulo: "Default preferences (lower = better)", cabecalho: ["Source", "Preference"], linhas: [
              ["Direct", "0"],
              ["OSPF internal", "10"],
              ["Static", "60"],
              ["OSPF external", "150"]
            ]},
            { tipo: "texto", html: "<strong>Preference compares different protocols</strong>; <strong>cost compares routes from the same protocol</strong>." },
            { tipo: "texto", html: "When <strong>forwarding</strong>, the router compares the destination IP with the entries bit by bit and uses the one with the <strong>longest matching prefix (longest prefix match)</strong>. E.g. for 192.168.2.2, between 192.168.0.0/16 and 192.168.2.0/24, the /24 wins." },
            { tipo: "prova", itens: [
              "Decision order: preference → metric → equal cost (load balancing).",
              "Values 0 / 10 / 60 / 150.",
              "Forwarding uses the longest prefix."
            ]}
          ]
        },
        {
          id: "encaminhamento",
          titulo: "Forwarding process",
          blocos: [
            { tipo: "lista", ordenada: true, itens: [
              "PC1 sees that the destination is on another subnet and sends to the <strong>gateway</strong>: destination MAC = the gateway's MAC; the source and destination IPs stay those of the PCs.",
              "R1 sees that the destination MAC is its own, decapsulates, looks up the table and finds the next hop.",
              "R1 checks ARP for the next hop's MAC and <strong>rewrites only the Layer 2 header</strong> (new source and destination MAC); the upper layers do not change.",
              "The last router finds a <strong>direct</strong> route, checks ARP for the end host and delivers."
            ]},
            { tipo: "alerta", html: "Routing is <strong>hop by hop</strong> and <strong>unidirectional</strong>: every router on the path needs a route to the destination, and the return trip needs routes back to the source." }
          ]
        },
        {
          id: "diretas",
          titulo: "Direct routes",
          blocos: [
            { tipo: "lista", itens: [
              "Generated automatically for the network attached to the interface; the “next hop” is the <strong>interface's own IP</strong>.",
              "A router using a direct route is the <strong>last hop</strong>: it does local ARP and delivers to the host.",
              "They enter the table only if the interface's <strong>physical and protocol</strong> states are both <strong>Up</strong>."
            ]}
          ]
        },
        {
          id: "intervlan",
          titulo: "Inter-VLAN communication",
          blocos: [
            { tipo: "tabela", titulo: "Three ways", cabecalho: ["Method", "How it works", "Note"], linhas: [
              ["Router physical interfaces", "One physical interface per VLAN; the switch port is <strong>access</strong>", "A router's Layer 3 interface does not handle tags; poorly scalable"],
              ["Router sub-interfaces", "Several logical sub-interfaces on one physical interface (e.g. GE0/0/1.10); the switch port is <strong>trunk</strong> (or hybrid)", "Needs <code>dot1q termination vid</code> to accept and remove/add the tag"],
              ["VLANIF on a Layer 3 switch", "One logical Layer 3 interface per VLAN (VLANIF 10 ↔ VLAN 10), used as gateway", "Removes and adds tags"]
            ]},
            { tipo: "codigo", titulo: "Sub-interfaces", codigo:
`[R1] interface GE0/0/1.10
[R1-GE0/0/1.10] dot1q termination vid 10
[R1-GE0/0/1.10] ip address 192.168.10.254 24
[R1] interface GE0/0/1.20
[R1-GE0/0/1.20] dot1q termination vid 20
[R1-GE0/0/1.20] ip address 192.168.20.254 24` },
            { tipo: "codigo", titulo: "VLANIF", codigo:
`[SW1] vlan batch 10 20
[SW1] interface Vlanif 10
[SW1-Vlanif10] ip address 192.168.10.254 24
[SW1] interface Vlanif 20
[SW1-Vlanif20] ip address 192.168.20.254 24` },
            { tipo: "lista", itens: [
              "By default, a sub-interface <strong>discards</strong> tagged packets; the sub-interface ID is usually the same as the terminated VLAN.",
              "A Layer 2 interface gets no IP and does not isolate broadcasts (it floods); a Layer 3 interface gets an IP and <strong>isolates broadcasts</strong>.",
              "On most Layer 3 switches, physical ports are Layer 2 by default.",
              "A Layer 3 switch decides by the <strong>destination MAC</strong>: if it is its own MAC (VLANIF), it routes at Layer 3; otherwise it switches at Layer 2.",
              "The VLANIF's IP is the gateway for the hosts in that VLAN and must be on the same subnet."
            ]},
            { tipo: "prova", itens: [
              "With sub-interfaces, the switch port connected to the router must be trunk or hybrid, allowing the VLANs.",
              "With physical interfaces, the switch port is access."
            ]}
          ]
        },
        {
          id: "estaticas",
          titulo: "Static routes and the default route",
          blocos: [
            { tipo: "texto", html: "Static routes are easy to configure and use few resources, ideal for <strong>small, stable</strong> networks, but they <strong>do not adapt</strong> to topology changes." },
            { tipo: "codigo", titulo: "Commands", codigo:
`[Huawei] ip route-static 20.1.1.0 255.255.255.0 10.0.0.2
[Huawei] ip route-static 10.0.0.0 24 Serial1/0/0
[Huawei] ip route-static 0.0.0.0 0 10.0.0.2` },
            { tipo: "lista", itens: [
              "<strong>P2P</strong> interface (e.g. serial): the outbound interface is enough.",
              "<strong>Broadcast</strong> interface (Ethernet) and VT: the <strong>next hop</strong> is mandatory.",
              "Since communication is bidirectional, configure routes for both directions.",
              "<strong>Default route</strong> (0.0.0.0/0): used only when no other entry matches; typical at the enterprise egress to the Internet."
            ]}
          ]
        },
        {
          id: "avancado",
          titulo: "Recursion, floating routes and summarization",
          blocos: [
            { tipo: "definicoes", itens: [
              ["Route recursion", "If the next hop is not directly connected, the router looks for a route to it to find the direct next hop and outbound interface. Without that route, the static route is invalid and does not enter the table."],
              ["Floating route", "A backup static route with the same destination and a <strong>higher preference</strong> (e.g. 70 vs. 60). It enters the table only if the primary route's next hop becomes unreachable."],
              ["Summarization", "Combines several specific routes with a common prefix into one <strong>summary route</strong>, shrinking the table. Based on <strong>CIDR</strong> (prefixes of any length, classless)."],
              ["NULL0 (black hole route)", "A reserved logical interface: packets sent to it are discarded. Used to prevent loops created by summarization + default route."]
            ]},
            { tipo: "codigo", titulo: "Examples", codigo:
`[RTA] ip route-static 20.0.0.0 30 10.1.1.2
[RTA] ip route-static 20.0.0.0 30 10.1.2.2 preference 70
[RTA] ip route-static 10.1.0.0 16 12.1.1.2
[RTB] ip route-static 10.1.0.0 16 0 NULL0` },
            { tipo: "lista", titulo: "Calculating the summary", itens: [
              "Convert the addresses to binary, line them up and count the matching leading bits; the mask must be the <strong>longest possible</strong>.",
              "E.g. 192.168.1.0/24, 192.168.2.0/24 and 192.168.3.0/24 → <strong>192.168.0.0/22</strong>."
            ]},
            { tipo: "prova", itens: [
              "Floating route: same network, higher preference, appears only when the primary fails.",
              "A route to NULL0 prevents summarization loops."
            ]}
          ]
        }
      ]
    },
//@en:flashcards
    // Chapter 9
    { id: "c09-f01", cap: "cap09", topico: "conceitos", frente: "Information in a routing table entry?", verso: "Destination/mask, outbound interface and next hop (plus protocol, preference and cost)." },
    { id: "c09-f02", cap: "cap09", topico: "conceitos", frente: "Three ways to obtain routes?", verso: "Direct (automatic), static (manual) and dynamic (protocols such as OSPF)." },
    { id: "c09-f03", cap: "cap09", topico: "selecao", frente: "How does a router choose the best route?", verso: "Lowest preference; on a tie, lowest metric (cost); on a tie, equal-cost routes with load balancing." },
    { id: "c09-f04", cap: "cap09", topico: "selecao", frente: "Default preferences of direct, OSPF internal, static and OSPF external?", verso: "0, 10, 60 and 150." },
    { id: "c09-f05", cap: "cap09", topico: "selecao", frente: "Preference vs. cost: what does each compare?", verso: "Preference compares different protocols; cost compares routes from the same protocol." },
    { id: "c09-f06", cap: "cap09", topico: "selecao", frente: "What is longest prefix match?", verso: "When forwarding, the entry with the longest prefix matching the destination IP is used (e.g. /24 beats /16)." },
    { id: "c09-f07", cap: "cap09", topico: "encaminhamento", frente: "What does a router change in the packet at each hop?", verso: "Only the Layer 2 header (source and destination MACs). The upper layers do not change." },
    { id: "c09-f08", cap: "cap09", topico: "diretas", frente: "When does a direct route enter the table?", verso: "When the interface's physical and protocol states are both Up." },
    { id: "c09-f09", cap: "cap09", topico: "intervlan", frente: "Three ways to communicate between VLANs?", verso: "Router physical interfaces, router sub-interfaces (router on a stick) and VLANIF on a Layer 3 switch." },
    { id: "c09-f10", cap: "cap09", topico: "intervlan", frente: "Command that makes a sub-interface accept the VLAN 10 tag?", verso: "dot1q termination vid 10." },
    { id: "c09-f11", cap: "cap09", topico: "intervlan", frente: "With sub-interfaces, how must the switch port connected to the router be configured?", verso: "Trunk (or hybrid), allowing the terminals' VLANs." },
    { id: "c09-f12", cap: "cap09", topico: "intervlan", frente: "How does a Layer 3 switch decide between switching and routing?", verso: "By the destination MAC: if it is its own MAC (VLANIF), it routes; otherwise, it switches at Layer 2." },
    { id: "c09-f13", cap: "cap09", topico: "estaticas", frente: "On an Ethernet interface, what is mandatory in a static route?", verso: "The next hop. On a P2P (serial) interface, the outbound interface is enough." },
    { id: "c09-f14", cap: "cap09", topico: "estaticas", frente: "Command for a default route via 10.0.0.2?", verso: "ip route-static 0.0.0.0 0 10.0.0.2" },
    { id: "c09-f15", cap: "cap09", topico: "avancado", frente: "What is a floating route?", verso: "A backup static route with the same destination and a higher preference (e.g. 70); it enters the table only if the primary becomes invalid." },
    { id: "c09-f16", cap: "cap09", topico: "avancado", frente: "What is a route to NULL0 for?", verso: "Discarding packets (black hole); it prevents loops caused by summarization with a default route." },
    { id: "c09-f17", cap: "cap09", topico: "avancado", frente: "Summarize 192.168.1.0/24, 192.168.2.0/24 and 192.168.3.0/24.", verso: "192.168.0.0/22." },
//@en:questoes
    // Chapter 9
    { id: "c09-q01", cap: "cap09", topico: "selecao", tipo: "multipla", fonte: "Material quiz (adapted)",
      enunciado: "How does a router choose the best route to the same destination? (Select the correct statements.)",
      opcoes: ["It first compares the preference; the lower value wins", "With equal preferences, it compares the metric; the lower wins", "With equal preference and metric, it installs the routes as equal-cost routes", "It first compares the metric, then the preference"], correta: [0, 1, 2],
      explicacao: "According to the material: preference first, then metric; if both tie, the routes are installed as equal-cost routes." },
    { id: "c09-q02", cap: "cap09", topico: "intervlan", tipo: "unica", fonte: "Material quiz (adapted)",
      enunciado: "For inter-VLAN communication using router sub-interfaces, how must the switch port connected to the router be configured?",
      opcoes: ["Access in VLAN 1", "Trunk or hybrid, allowing the terminals' VLANs", "Shut down", "As a Layer 3 interface"], correta: [1],
      explicacao: "Sub-interfaces terminate tagged frames; so the switch port must be trunk or hybrid, letting the VLANs through." },
    { id: "c09-q03", cap: "cap09", topico: "intervlan", tipo: "unica", fonte: "Material quiz (adapted)",
      enunciado: "How does a Layer 3 switch decide whether a received frame is switched at Layer 2 or routed at Layer 3?",
      opcoes: ["By the source IP", "By the destination MAC: if it is the switch's own MAC, it routes", "By the source VLAN", "By the inbound port"], correta: [1],
      explicacao: "If the destination MAC belongs to the switch (VLANIF), the frame goes up to Layer 3; otherwise, it is switched at Layer 2." },
    { id: "c09-q04", cap: "cap09", topico: "selecao", tipo: "unica", fonte: "Generated from the material",
      enunciado: "A router has a static route and an OSPF internal route to 10.0.0.0/30. Which one enters the table?",
      opcoes: ["The static one (60)", "The OSPF one (10)", "Both, with load balancing", "Neither"], correta: [1],
      explicacao: "Different sources are compared by preference. OSPF internal is 10 and static is 60; the lower value wins." },
    { id: "c09-q05", cap: "cap09", topico: "selecao", tipo: "unica", fonte: "Generated from the material",
      enunciado: "The table has 192.168.0.0/16 (via 10.1.1.2), 192.168.2.0/24 (via 20.1.1.2) and 192.168.3.0/24 (via 30.1.1.2). Where does a packet to 192.168.2.2 go?",
      opcoes: ["10.1.1.2", "20.1.1.2", "30.1.1.2", "It is discarded"], correta: [1],
      explicacao: "By longest prefix match, the /24 192.168.2.0 is more specific than the /16 and matches the destination." },
    { id: "c09-q06", cap: "cap09", topico: "selecao", tipo: "lacuna", fonte: "Generated from the material",
      enunciado: "The default preference of a static route on Huawei devices is ______.",
      correta: ["60"],
      explicacao: "Direct 0, OSPF internal 10, static 60, OSPF external 150." },
    { id: "c09-q07", cap: "cap09", topico: "diretas", tipo: "vf", fonte: "Generated from the material",
      enunciado: "A direct route enters the routing table even if the interface is Down.",
      correta: false,
      explicacao: "False. Only direct routes of interfaces whose physical and protocol states are Up are installed." },
    { id: "c09-q08", cap: "cap09", topico: "estaticas", tipo: "unica", fonte: "Generated from the material",
      enunciado: "When configuring a static route with an Ethernet outbound interface, what must you specify?",
      opcoes: ["Only the outbound interface", "The next hop", "The preference", "The metric"], correta: [1],
      explicacao: "On broadcast (Ethernet) and VT interfaces the next hop is mandatory. On P2P (serial), the interface is enough." },
    { id: "c09-q09", cap: "cap09", topico: "avancado", tipo: "unica", fonte: "Generated from the material",
      enunciado: "What is the most specific summary route for 192.168.1.0/24, 192.168.2.0/24 and 192.168.3.0/24?",
      opcoes: ["192.168.0.0/16", "192.168.0.0/22", "192.168.1.0/22", "192.168.0.0/23"], correta: [1],
      explicacao: "In binary, the third octet goes from 00000001 to 00000011; the first 6 bits match, for a total of 22 bits: 192.168.0.0/22." },
    { id: "c09-q10", cap: "cap09", topico: "avancado", tipo: "vf", fonte: "Generated from the material",
      enunciado: "A floating route uses a higher preference than the primary route and only appears in the table when the primary becomes invalid.",
      correta: true,
      explicacao: "True. In the material's example, the primary has preference 60 and the floating route 70." },
    { id: "c09-q11", cap: "cap09", topico: "intervlan", tipo: "lacuna", fonte: "Generated from the material",
      enunciado: "On sub-interface GE0/0/1.10, the command <code>dot1q ______ vid 10</code> makes it accept and terminate the VLAN 10 tag.",
      correta: ["termination"],
      explicacao: "<code>dot1q termination vid 10</code>. By default a sub-interface discards tagged packets." },
