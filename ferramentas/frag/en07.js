//@en:capitulos
    /* ============================== CHAPTER 7 ============================== */
    {
      id: "cap07",
      numero: 7,
      titulo: "Ethernet link aggregation",
      fonte: "HCIA-Datacom V2.0, course “Ethernet Link Aggregation”",
      introducao: "How Eth-Trunk bundles several physical interfaces into one logical interface for bandwidth and redundancy, manual and LACP modes, active link selection, load balancing and configuration.",
      topicos: [
        {
          id: "conceitos",
          titulo: "Why aggregate and basic concepts",
          blocos: [
            { tipo: "texto", html: "Adding links between switches creates loops, and STP blocks all but one, so bandwidth does not increase. <strong>Eth-Trunk</strong> (Ethernet link aggregation) bundles several physical interfaces into one <strong>logical interface</strong>: more bandwidth <strong>without replacing hardware</strong>, plus link backup. Used between switches and between a switch and a server (teamed NICs)." },
            { tipo: "definicoes", itens: [
              ["LAG", "Link Aggregation Group: the logical link; it has one logical interface, the <strong>Eth-Trunk interface</strong>."],
              ["Member interface / link", "The physical interfaces that make up the Eth-Trunk and their links."],
              ["Active (selected) interface", "A member that forwards data; its link is an active link."],
              ["Inactive (unselected) interface", "A member that does not forward data; its link is inactive (backup)."],
              ["Aggregation mode", "<strong>Manual</strong> or <strong>LACP</strong>, depending on whether LACP is used."]
            ]},
            { tipo: "lista", titulo: "Rules (S3700/S5700/S6700 example)", itens: [
              "The interface being added must be of the default type and without certain services (e.g. static MAC).",
              "Both ends must have the same number of physical interfaces and use the <strong>same aggregation mode</strong>.",
              "If a local interface joins the Eth-Trunk, the directly connected interface at the other end must also join.",
              "An Eth-Trunk member <strong>cannot be another Eth-Trunk</strong>.",
              "Optical and electrical interfaces can be in the same Eth-Trunk."
            ]},
            { tipo: "alerta", html: "The material gives two guidelines that seem to conflict: one says the interfaces at both ends must have the same rate, duplex mode and flow control; another says interfaces with different rates and duplex modes can join the same Eth-Trunk (in LACP), but they do not forward at the same time, and half-duplex ones do not forward. For the exam, remember: <strong>they can be added, but only members with the same rate forward together</strong>, and keeping them identical is recommended." }
          ]
        },
        {
          id: "manual",
          titulo: "Manual mode",
          blocos: [
            { tipo: "texto", html: "The Eth-Trunk and its members are configured by hand, <strong>without LACP negotiation</strong>. All links are active and share the traffic evenly; if one goes down, the others take over. Used when one end <strong>does not support LACP</strong> (old or simple equipment)." },
            { tipo: "lista", titulo: "Drawbacks of manual mode", itens: [
              "Since no packets are exchanged, the administrator must check by hand that all interfaces at the other end are on the same device and in the same Eth-Trunk (a link connected to the wrong switch causes faults).",
              "It only detects problems by physical state: an interface that is “Up” but not forwarding keeps receiving traffic."
            ]}
          ]
        },
        {
          id: "lacp",
          titulo: "LACP mode: actor, priorities and active links",
          blocos: [
            { tipo: "texto", html: "In LACP mode the devices exchange <strong>LACPDUs</strong> (with device priority, MAC, interface priority and number) to make sure the interfaces at the other end belong to the same Eth-Trunk on the same device." },
            { tipo: "tabela", titulo: "Static vs. dynamic LACP", cabecalho: ["", "Static", "Dynamic"], linhas: [
              ["If negotiation fails", "The Eth-Trunk goes Down and does not forward", "The Eth-Trunk goes Down, but the members inherit the VLANs and forward at Layer 2 on their own"],
              ["Use", "<strong>Recommended</strong> in most cases", "Only Huawei devices connected to servers (loop risk)"]
            ]},
            { tipo: "lista", titulo: "Election", ordenada: true, itens: [
              "<strong>Actor:</strong> lowest <strong>LACP system priority</strong> (default <strong>32768</strong>); tie → lowest MAC. The other end (Partner) follows the actor's choice.",
              "<strong>Active interfaces:</strong> chosen by the actor's <strong>LACP interface priority</strong> (default <strong>32768</strong>, lower is better); tie → lowest interface number.",
              "The actor reports the result; on active interfaces the <strong>Synchronization, Collecting and Distributing</strong> flags are set to 1 (0 on inactive ones).",
              "The number of active interfaces must be the same at both ends."
            ]},
            { tipo: "texto", html: "You can set the <strong>maximum number of active interfaces</strong> (LACP only, same at both ends): the extra ones become backups. If an active link goes down, the highest-priority inactive link takes over and total bandwidth stays the same. The <strong>minimum number</strong> (manual and LACP, may differ between ends) guarantees minimum bandwidth: below it, the Eth-Trunk goes down and services move to another path." },
            { tipo: "prova", itens: [
              "Actor election: system priority, then MAC (lower wins).",
              "Default priorities: system 32768, interface 32768."
            ]}
          ]
        },
        {
          id: "balanceamento",
          titulo: "Load balancing",
          blocos: [
            { tipo: "tabela", titulo: "Per-packet vs. per-flow", cabecalho: ["", "Per-packet", "Per-flow"], linhas: [
              ["How", "Distributes packets in sequence across the links", "Groups packets into flows (e.g. IP 5-tuple) and each flow uses one link"],
              ["Advantage", "Makes good use of bandwidth", "Keeps packets in order"],
              ["Disadvantage", "May reorder packets", "A single flow does not use the whole Eth-Trunk bandwidth"]
            ]},
            { tipo: "texto", html: "<strong>Eth-Trunk uses per-flow load balancing</strong> to avoid out-of-order packets. The modes can use source IP or MAC, destination, or both, and apply <strong>only locally to outgoing traffic</strong>. Choose by the parameter that varies the most: if IPs change a lot and MACs are fixed, use an IP-based mode; using MAC-based in that case could put all traffic on a single link." },
            { tipo: "texto", html: "Other kinds of load balancing mentioned: per route (equal-cost routes with different next hops) and per tunnel (VPN)." }
          ]
        },
        {
          id: "configuracao",
          titulo: "Eth-Trunk configuration",
          blocos: [
            { tipo: "codigo", titulo: "Commands", codigo:
`[HUAWEI] interface eth-trunk 1
[HUAWEI-Eth-Trunk1] mode { lacp | manual load-balance }
[HUAWEI-GE1/0/1] eth-trunk 1
[HUAWEI-Eth-Trunk1] trunkport GE 1/0/1 to 1/0/2
[HUAWEI-Eth-Trunk1] lacp mixed-rate link enable
[HUAWEI] lacp priority 30000
[HUAWEI-GE1/0/1] lacp priority 100
[HUAWEI-Eth-Trunk1] lacp max active-linknumber 2
[HUAWEI-Eth-Trunk1] least active-linknumber 1` },
            { tipo: "codigo", titulo: "LACP example (SW1 as actor, 2 active links and 1 backup)", codigo:
`[SW1] interface eth-trunk 1
[SW1-Eth-Trunk1] mode lacp
[SW1-Eth-Trunk1] lacp max active-linknumber 2
[SW1-Eth-Trunk1] trunkport GE 1/0/1 to 1/0/3
[SW1-Eth-Trunk1] port link-type trunk
[SW1-Eth-Trunk1] port trunk allow-pass vlan 10 20
[SW1-Eth-Trunk1] quit
[SW1] lacp priority 30000` },
            { tipo: "lista", itens: [
              "Interfaces join the Eth-Trunk from the interface view (<code>eth-trunk 1</code>) or from the Eth-Trunk view (<code>trunkport</code>).",
              "<code>lacp priority</code> on an interface only takes effect after it joins the LAG.",
              "Without <code>lacp mixed-rate link enable</code>, with mixed rates the traffic uses only one of the rates."
            ]}
          ]
        }
      ]
    },
//@en:flashcards
    // Chapter 7
    { id: "c07-f01", cap: "cap07", topico: "conceitos", frente: "What does Eth-Trunk do?", verso: "It bundles several physical interfaces into one logical interface: more bandwidth without replacing hardware, plus link backup." },
    { id: "c07-f02", cap: "cap07", topico: "conceitos", frente: "Why doesn't simply adding links increase bandwidth?", verso: "Because it creates a loop and STP blocks the extra links, leaving only one forwarding." },
    { id: "c07-f03", cap: "cap07", topico: "conceitos", frente: "Can an Eth-Trunk member be another Eth-Trunk?", verso: "No." },
    { id: "c07-f04", cap: "cap07", topico: "manual", frente: "When should you use manual mode?", verso: "When one end does not support LACP. All links are active, with no negotiation." },
    { id: "c07-f05", cap: "cap07", topico: "manual", frente: "Drawbacks of manual mode?", verso: "It does not check whether the links go to the same device/Eth-Trunk, and it only detects faults by physical state." },
    { id: "c07-f06", cap: "cap07", topico: "lacp", frente: "How is the actor elected in LACP?", verso: "Lowest LACP system priority (default 32768); on a tie, lowest MAC." },
    { id: "c07-f07", cap: "cap07", topico: "lacp", frente: "How are active interfaces chosen in LACP?", verso: "By the actor's LACP interface priority (default 32768, lower is better); on a tie, lowest interface number." },
    { id: "c07-f08", cap: "cap07", topico: "lacp", frente: "Static vs. dynamic LACP, if negotiation fails?", verso: "Static: the Eth-Trunk goes down and does not forward (recommended). Dynamic: members forward on their own at Layer 2 (servers only, loop risk)." },
    { id: "c07-f09", cap: "cap07", topico: "lacp", frente: "Which LACPDU flags indicate an active interface?", verso: "Synchronization, Collecting and Distributing set to 1." },
    { id: "c07-f10", cap: "cap07", topico: "lacp", frente: "Maximum vs. minimum number of active interfaces?", verso: "Maximum: LACP only, same at both ends; extra links become backups. Minimum: manual and LACP, may differ; below it the Eth-Trunk goes down." },
    { id: "c07-f11", cap: "cap07", topico: "balanceamento", frente: "Which load balancing does Eth-Trunk use, and why?", verso: "Per-flow, to keep packets in order." },
    { id: "c07-f12", cap: "cap07", topico: "balanceamento", frente: "Per-packet vs. per-flow load balancing?", verso: "Per-packet: good bandwidth use, but may reorder packets. Per-flow: keeps order, but a single flow does not use all the bandwidth." },
    { id: "c07-f13", cap: "cap07", topico: "balanceamento", frente: "IPs vary a lot and MACs are fixed: which load-balancing mode?", verso: "IP-based. With MAC-based, all traffic could go over a single link." },
    { id: "c07-f14", cap: "cap07", topico: "configuracao", frente: "Commands to create an LACP Eth-Trunk with ports GE1/0/1 to 1/0/3?", verso: "interface eth-trunk 1; mode lacp; trunkport GE 1/0/1 to 1/0/3." },
    { id: "c07-f15", cap: "cap07", topico: "configuracao", frente: "Command for the maximum number of active links?", verso: "lacp max active-linknumber N (in the Eth-Trunk view)." },
//@en:questoes
    // Chapter 7
    { id: "c07-q01", cap: "cap07", topico: "balanceamento", tipo: "multipla", fonte: "Material quiz (adapted)",
      enunciado: "About per-packet and per-flow load balancing, which statements are correct?",
      opcoes: ["Per-packet may deliver packets out of order", "Per-flow keeps packets of the same flow on the same link", "Per-flow guarantees that a single flow uses all the Eth-Trunk bandwidth", "Eth-Trunk uses per-flow load balancing"], correta: [0, 1, 3],
      explicacao: "Per-flow avoids reordering, but a single flow is pinned to one link and does not use all the bandwidth. That is why option C is false." },
    { id: "c07-q02", cap: "cap07", topico: "lacp", tipo: "unica", fonte: "Material quiz (adapted)",
      enunciado: "In LACP, how is the actor elected?",
      opcoes: ["Highest system priority; on a tie, highest MAC", "Lowest system priority value; on a tie, lowest MAC", "Lowest interface number", "Whichever has more interfaces in the Eth-Trunk"], correta: [1],
      explicacao: "The LACP system priority is compared (lower value wins, default 32768); on a tie, the lowest MAC wins." },
    { id: "c07-q03", cap: "cap07", topico: "conceitos", tipo: "unica", fonte: "Generated from the material",
      enunciado: "Why doesn't just adding physical links between two switches increase bandwidth?",
      opcoes: ["Because the switch does not support more than one link", "Because STP blocks the extra links to prevent a loop", "Because ARP fails", "Because VLAN 1 does not allow it"], correta: [1],
      explicacao: "The extra links form a loop and STP leaves only one forwarding. Eth-Trunk solves this by treating the links as a single logical interface." },
    { id: "c07-q04", cap: "cap07", topico: "manual", tipo: "unica", fonte: "Generated from the material",
      enunciado: "When is manual aggregation mode recommended?",
      opcoes: ["Always, because it is safer", "When one of the devices does not support LACP", "When you want backup links", "When connecting to a server"], correta: [1],
      explicacao: "Manual mode does not negotiate; it is used when one end does not support LACP. In it all links are active (there is no backup)." },
    { id: "c07-q05", cap: "cap07", topico: "lacp", tipo: "lacuna", fonte: "Generated from the material",
      enunciado: "The default LACP system priority value is ______.",
      correta: ["32768"],
      explicacao: "Both LACP system and interface priorities default to 32768; a lower value means higher priority." },
    { id: "c07-q06", cap: "cap07", topico: "lacp", tipo: "vf", fonte: "Generated from the material",
      enunciado: "The maximum number of active interfaces can be configured in both manual and LACP modes.",
      correta: false,
      explicacao: "False. The maximum exists only in LACP. The minimum (least active-linknumber) can be configured in both modes." },
    { id: "c07-q07", cap: "cap07", topico: "lacp", tipo: "unica", fonte: "Generated from the material",
      enunciado: "Which LACP mode is recommended in most scenarios?",
      opcoes: ["Dynamic", "Static", "Manual", "None"], correta: [1],
      explicacao: "Static LACP is recommended. Dynamic is only used when Huawei devices connect to servers, because it can cause loops." },
    { id: "c07-q08", cap: "cap07", topico: "balanceamento", tipo: "unica", fonte: "Generated from the material",
      enunciado: "The source and destination MACs of the traffic are fixed, but the IPs vary a lot. Which load-balancing mode distributes best?",
      opcoes: ["By source and destination MAC", "By source and destination IP", "Per packet", "It does not matter"], correta: [1],
      explicacao: "Balance on the parameter that varies the most. With MAC-based, all traffic could go over a single link." },
    { id: "c07-q09", cap: "cap07", topico: "configuracao", tipo: "unica", fonte: "Generated from the material",
      enunciado: "In the Eth-Trunk view, which command adds interfaces GE1/0/1 to GE1/0/3?",
      opcoes: ["<code>eth-trunk 1</code>", "<code>trunkport GE 1/0/1 to 1/0/3</code>", "<code>port trunk allow-pass vlan 1 to 3</code>", "<code>mode lacp</code>"], correta: [1],
      explicacao: "<code>trunkport</code> adds members from the Eth-Trunk view. <code>eth-trunk 1</code> does the same, but from the view of each physical interface." },
