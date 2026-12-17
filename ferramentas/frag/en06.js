//@en:capitulos
    /* ============================== CHAPTER 6 ============================== */
    {
      id: "cap06",
      numero: 6,
      titulo: "STP fundamentals and configuration",
      fonte: "HCIA-Datacom V2.0, course “STP Fundamentals and Configuration”",
      introducao: "Problems caused by Layer 2 loops, STP concepts and operation (elections, states, timers, topology changes), basic configuration, and the evolutions RSTP, VBST and MSTP.",
      topicos: [
        {
          id: "loops",
          titulo: "Layer 2 loops and their problems",
          blocos: [
            { tipo: "texto", html: "Redundant links increase reliability but create <strong>Layer 2 loops</strong>. Loops also come from human error: a miswired cable, or links between two switches not bundled into an Eth-Trunk." },
            { tipo: "definicoes", itens: [
              ["Broadcast storm", "BUM frames (broadcast, unknown unicast and multicast) are flooded endlessly, exhausting resources and bringing the network down."],
              ["MAC flapping", "The same MAC is learned alternately on different ports of the switch."]
            ]},
            { tipo: "tabela", titulo: "Layer 2 vs. Layer 3 loop", cabecalho: ["", "Layer 2", "Layer 3"], linhas: [
              ["Common cause", "Layer 2 redundancy or miswiring", "Routing loop"],
              ["Protection", "Needs a dedicated protocol (e.g. STP); the frame has no field that limits forwarding", "Dynamic protocols have protection, and the IP <strong>TTL</strong> prevents endless forwarding"]
            ]},
            { tipo: "texto", html: "<strong>STP</strong> exchanges <strong>BPDUs</strong>, calculates a loop-free tree topology and <strong>blocks</strong> one or more ports. It monitors the network and, if a link fails, reactivates the blocked port. It is used on the campus Layer 2 network." }
          ]
        },
        {
          id: "conceitos",
          titulo: "Concepts: BID, root bridge, cost, RPC and PID",
          blocos: [
            { tipo: "definicoes", itens: [
              ["BID (Bridge ID)", "Defined in IEEE 802.1D: <strong>priority (16 bits) + MAC (48 bits)</strong>. Priority from 0 to 65535, <strong>default 32768</strong>, in <strong>multiples of 4096</strong>."],
              ["Root bridge", "The switch with the <strong>lowest BID</strong>: priority is compared first (lower value = higher priority), then the MAC. There is only one; it is the logical center, not necessarily the physical one, and it can be <strong>preempted</strong> by a switch with a lower BID."],
              ["Port cost", "Tied to the rate: <strong>more bandwidth = lower cost</strong>. Huawei switches use the <strong>IEEE 802.1t</strong> standard by default."],
              ["RPC (Root Path Cost)", "Sum of the costs of the <strong>inbound ports</strong> along the path from the root to the switch. The root's RPC is 0."],
              ["PID (Port ID)", "<strong>Port priority (4 bits) + port number (12 bits)</strong>. Priority from 0 to 240, in steps of 16, <strong>default 128</strong>."]
            ]},
            { tipo: "tabela", titulo: "Port costs (full-duplex)", cabecalho: ["Rate", "IEEE 802.1D-1998", "IEEE 802.1t (default)", "Huawei legacy"], linhas: [
              ["100 Mbit/s", "18", "199,999", "199"],
              ["1000 Mbit/s", "4", "20,000", "20"],
              ["10 Gbit/s", "2", "2,000", "2"],
              ["40 Gbit/s", "1", "500", "1"],
              ["100 Gbit/s", "1", "200", "1"]
            ]},
            { tipo: "prova", itens: [
              "Default switch priority 32768 (multiple of 4096); default port priority 128 (multiple of 16).",
              "The lowest BID becomes root: priority first, then MAC."
            ]}
          ]
        },
        {
          id: "bpdu",
          titulo: "BPDUs and comparison rules",
          blocos: [
            { tipo: "texto", html: "BPDUs are the STP packets. <strong>Configuration BPDU</strong>: used to calculate the topology. <strong>TCN BPDU</strong>: sent by downstream switches to report a topology change. At startup every switch sends configuration BPDUs; once stable, <strong>only the root sends them</strong>, and the others relay them on receipt." },
            { tipo: "tabela", titulo: "Key fields of the configuration BPDU", cabecalho: ["Field", "Meaning"], linhas: [
              ["BPDU Type", "0x00 = configuration; 0x80 = TCN"],
              ["Flags", "Least significant bit = TC; most significant bit = TCA"],
              ["Root ID / RPC / Bridge ID / Port ID", "The four fields used in comparisons"],
              ["Message Age", "Incremented by each bridge: number of hops to the root"],
              ["Max Age", "Default <strong>20 s</strong>; with no BPDU within this time, the link is considered failed"],
              ["Hello Time", "Root's sending interval, default <strong>2 s</strong>"],
              ["Forward Delay", "Time spent in Listening or Learning, default <strong>15 s</strong>"]
            ]},
            { tipo: "lista", titulo: "Comparison order (lower wins)", ordenada: true, itens: [
              "Root ID (elects the root bridge)",
              "RPC",
              "Bridge ID",
              "Port ID"
            ]}
          ]
        },
        {
          id: "calculo",
          titulo: "STP calculation: root, root port, designated port and blocking",
          blocos: [
            { tipo: "lista", ordenada: true, itens: [
              "<strong>Elect the root bridge:</strong> every switch starts thinking it is the root; the lowest BID wins. It is recommended to plan ahead and set priority <strong>0</strong> on the switch that should be the root.",
              "<strong>Elect the root port</strong> on each non-root switch (only one; the root has none): lowest RPC; tie → lowest neighbor BID; tie → lowest neighbor PID; tie → lowest local PID.",
              "<strong>Elect the designated port</strong> on each link (one per link): lowest RPC; tie → lowest BID; tie → lowest PID. In general, <strong>all ports of the root are designated ports</strong>.",
              "<strong>Block</strong> the ports that are neither root nor designated (<strong>alternate</strong> ports)."
            ]},
            { tipo: "lista", itens: [
              "A blocked port still <strong>receives and processes BPDUs</strong>, but does not forward user data.",
              "Root and designated ports send and receive BPDUs and forward data."
            ]},
            { tipo: "prova", itens: [
              "Topology exercises: identify the root, root ports, designated ports and alternate ports.",
              "Root port tie-break by neighbor PID (e.g. two links between the same switches)."
            ]}
          ]
        },
        {
          id: "estados",
          titulo: "Port states",
          blocos: [
            { tipo: "tabela", titulo: "The 5 STP states", cabecalho: ["State", "BPDU", "Learns MAC", "Forwards data"], linhas: [
              ["Disabled", "Does not process", "No", "No"],
              ["Blocking", "Only receives/listens (does not send)", "No", "No"],
              ["Listening", "Sends and receives", "No", "No"],
              ["Learning", "Sends and receives", "<strong>Yes</strong>", "No"],
              ["Forwarding", "Sends and receives", "Yes", "<strong>Yes</strong>"]
            ]},
            { tipo: "lista", titulo: "Transitions", itens: [
              "When enabled, the port enters <strong>Blocking</strong>.",
              "Elected root or designated → <strong>Listening</strong>.",
              "After one Forward Delay, still root/designated → <strong>Learning</strong>; after another → <strong>Forwarding</strong>.",
              "No longer root/designated → back to Blocking. Disabled or link down → Disabled.",
              "Only root or designated ports reach Forwarding. The Learning state exists to <strong>prevent temporary loops</strong>."
            ]},
            { tipo: "prova", itens: [
              "It is false that a blocked port does not listen to BPDUs: it listens, it just does not send.",
              "Learning learns MAC addresses without forwarding."
            ]}
          ]
        },
        {
          id: "mudancas",
          titulo: "Topology changes and convergence times",
          blocos: [
            { tipo: "tabela", titulo: "Recovery times", cabecalho: ["Failure", "What happens", "Time"], linhas: [
              ["Root bridge failure", "Waits Max Age (20 s), re-elects the root, the port goes through Listening and Learning (2 × 15 s)", "About <strong>50 s</strong>"],
              ["Physical failure of a direct link", "The alternate port becomes root port and goes through Listening and Learning", "About <strong>30 s</strong>"],
              ["Non-physical failure", "Waits Max Age; the neighbor claims to be root until it receives a superior BPDU; then 2 × Forward Delay", "About <strong>50 s</strong>"]
            ]},
            { tipo: "texto", html: "After the change, old MAC entries (aging of <strong>300 s</strong>) may send frames down the wrong path. The fix:" },
            { tipo: "lista", ordenada: true, itens: [
              "The switch that detected the change sends <strong>TCN BPDUs</strong> upstream.",
              "The neighbor replies with a configuration BPDU with <strong>TCA = 1</strong> (stop sending TCN) and relays the TCN to the root.",
              "The root sends BPDUs with <strong>TC = 1</strong>, telling everyone to cut the MAC table aging from 300 s to the <strong>Forward Delay (15 s)</strong>."
            ]},
            { tipo: "prova", itens: [
              "50 s = Max Age (20) + 2 × Forward Delay (15).",
              "Roles of TCN, TCA and TC."
            ]}
          ]
        },
        {
          id: "configuracao",
          titulo: "Basic STP configuration",
          blocos: [
            { tipo: "codigo", titulo: "Commands", codigo:
`[HUAWEI] stp mode { stp | rstp | mstp }
[HUAWEI] stp root primary
[HUAWEI] stp root secondary
[HUAWEI] stp priority 4096
[HUAWEI] stp pathcost-standard { dot1d-1998 | dot1t | legacy }
[HUAWEI-GE1/0/1] stp cost 20000
[HUAWEI-GE1/0/1] stp priority 128
[HUAWEI] stp enable
<SW3> display stp brief` },
            { tipo: "lista", itens: [
              "Default switch mode: <strong>MSTP</strong>. STP/RSTP/MSTP is <strong>enabled</strong> by default.",
              "<code>stp root primary</code>: priority becomes <strong>0</strong> and cannot be changed. <code>stp root secondary</code>: priority <strong>4096</strong>.",
              "All switches on the network must use the <strong>same cost calculation method</strong>.",
              "In <code>display stp brief</code>, the alternate port shows as <strong>ALTE</strong> in <strong>DISCARDING</strong>; the root port as ROOT in FORWARDING."
            ]},
            { tipo: "codigo", titulo: "Example: SW1 as root, SW2 with priority 4096", codigo:
`[SW1] stp mode stp
[SW1] stp enable
[SW1] stp priority 0
[SW2] stp mode stp
[SW2] stp enable
[SW2] stp priority 4096` }
          ]
        },
        {
          id: "evolucao",
          titulo: "RSTP, VBST and MSTP",
          blocos: [
            { tipo: "lista", titulo: "Drawbacks of STP", itens: [
              "Slow convergence (depends on timers; passive algorithm).",
              "Does not separate port states from port roles well: Listening, Learning and Blocking look the same to the user (none forwards data)."
            ]},
            { tipo: "definicoes", itens: [
              ["RSTP (IEEE 802.1w, 2001)", "Improvement on STP, compatible with it and with fast convergence (Proposal/Agreement mechanism). Cuts the states from 5 to <strong>3</strong>, separates states from roles and adds new roles: <strong>alternate port</strong> (immediate path if the root port fails) and <strong>backup port</strong> (backup for the designated port). Adds the <strong>edge port</strong>, connected to a terminal, which goes straight to Forwarding."],
              ["Drawback of STP/RSTP", "All VLANs share <strong>a single tree</strong>: there is no load balancing between VLANs and the blocked link sits idle."],
              ["VBST (Huawei)", "One tree <strong>per VLAN</strong>: balances load, but uses a lot of resources with many VLANs."],
              ["MSTP (IEEE 802.1s, 2002)", "Maps several VLANs to an <strong>MSTI</strong> (instance); each MSTI has its own tree. Compatible with STP and RSTP, converges fast and balances load."]
            ]},
            { tipo: "alerta", html: "Mixing RSTP and STP is not recommended: you lose RSTP's fast convergence." },
            { tipo: "prova", itens: [
              "Standards: 802.1D (STP), 802.1w (RSTP), 802.1s (MSTP).",
              "An edge port goes straight to Forwarding.",
              "MSTP groups VLANs into instances; VBST builds one tree per VLAN."
            ]}
          ]
        }
      ]
    },
//@en:flashcards
    // Chapter 6
    { id: "c06-f01", cap: "cap06", topico: "loops", frente: "Two typical problems caused by a Layer 2 loop?", verso: "Broadcast storm and MAC flapping (the same MAC learned on alternating ports)." },
    { id: "c06-f02", cap: "cap06", topico: "loops", frente: "What prevents endless loops at Layer 3 but does not exist at Layer 2?", verso: "The TTL field of the IP header. A Layer 2 frame has no equivalent field." },
    { id: "c06-f03", cap: "cap06", topico: "conceitos", frente: "BID composition and default priority?", verso: "Priority (16 bits) + MAC (48 bits). Default priority 32768, in multiples of 4096." },
    { id: "c06-f04", cap: "cap06", topico: "conceitos", frente: "How is the root bridge elected?", verso: "Lowest BID: lowest priority first; on a tie, lowest MAC." },
    { id: "c06-f05", cap: "cap06", topico: "conceitos", frente: "What is RPC?", verso: "Root Path Cost: sum of the costs of the inbound ports along the path from the root to the switch. At the root it is 0." },
    { id: "c06-f06", cap: "cap06", topico: "conceitos", frente: "PID composition and default priority?", verso: "Priority (4 bits) + port number (12 bits). Priority 0–240 in steps of 16, default 128." },
    { id: "c06-f07", cap: "cap06", topico: "conceitos", frente: "Cost of a 1000 Mbit/s full-duplex port under 802.1t (Huawei default)?", verso: "20,000 (under 802.1D-1998 it is 4; under Huawei legacy it is 20)." },
    { id: "c06-f08", cap: "cap06", topico: "bpdu", frente: "Default values of Max Age, Hello Time and Forward Delay?", verso: "Max Age 20 s, Hello Time 2 s, Forward Delay 15 s." },
    { id: "c06-f09", cap: "cap06", topico: "bpdu", frente: "BPDU comparison order?", verso: "Lowest Root ID, lowest RPC, lowest Bridge ID, lowest Port ID." },
    { id: "c06-f10", cap: "cap06", topico: "calculo", frente: "Root port election criteria?", verso: "Lowest RPC → lowest neighbor BID → lowest neighbor PID → lowest local PID." },
    { id: "c06-f11", cap: "cap06", topico: "calculo", frente: "How many root and designated ports are there?", verso: "One root port per non-root switch (the root has none). One designated port per link." },
    { id: "c06-f12", cap: "cap06", topico: "estados", frente: "The 5 STP states?", verso: "Disabled, Blocking, Listening, Learning and Forwarding." },
    { id: "c06-f13", cap: "cap06", topico: "estados", frente: "Which state learns MAC addresses but does not forward data?", verso: "Learning. It exists to prevent temporary loops." },
    { id: "c06-f14", cap: "cap06", topico: "estados", frente: "Does a port in Blocking listen to BPDUs?", verso: "Yes, it receives and processes BPDUs; it just does not send BPDUs or forward data." },
    { id: "c06-f15", cap: "cap06", topico: "mudancas", frente: "Recovery time when the root fails?", verso: "About 50 s = Max Age (20) + 2 × Forward Delay (15)." },
    { id: "c06-f16", cap: "cap06", topico: "mudancas", frente: "Recovery time for a physical failure of a direct link?", verso: "About 30 s (2 × Forward Delay)." },
    { id: "c06-f17", cap: "cap06", topico: "mudancas", frente: "What is the TC bit sent by the root for?", verso: "It makes switches cut the MAC table aging from 300 s to the Forward Delay (15 s)." },
    { id: "c06-f18", cap: "cap06", topico: "configuracao", frente: "Priority after stp root primary and stp root secondary?", verso: "primary: 0; secondary: 4096. Neither can be changed afterwards." },
    { id: "c06-f19", cap: "cap06", topico: "configuracao", frente: "Default spanning tree mode of the switch?", verso: "MSTP." },
    { id: "c06-f20", cap: "cap06", topico: "evolucao", frente: "IEEE standards of STP, RSTP and MSTP?", verso: "STP 802.1D; RSTP 802.1w (2001); MSTP 802.1s (2002)." },
    { id: "c06-f21", cap: "cap06", topico: "evolucao", frente: "What is an edge port in RSTP?", verso: "A port connected to a terminal that goes straight to Forwarding after initialization." },
    { id: "c06-f22", cap: "cap06", topico: "evolucao", frente: "VBST vs. MSTP?", verso: "VBST (Huawei): one tree per VLAN. MSTP: several VLANs mapped to instances (MSTIs), one tree per instance." },
//@en:questoes
    // Chapter 6
    { id: "c06-q01", cap: "cap06", topico: "estados", tipo: "unica", fonte: "Material quiz",
      enunciado: "Which statement about STP port states is FALSE?",
      opcoes: ["A blocked port neither listens to nor sends BPDUs.", "A port in Learning learns MAC addresses but does not forward data.", "A port in Listening keeps listening to BPDUs.", "If a blocked port receives no BPDUs for a certain time, it automatically moves to Listening."], correta: [0],
      explicacao: "A port in Blocking keeps listening to (receiving and processing) BPDUs; it just does not send BPDUs or forward data." },
    { id: "c06-q02", cap: "cap06", topico: "conceitos", tipo: "unica", fonte: "Generated from the material",
      enunciado: "Three switches have priority 4096. SW1: MAC 4c1f-aabc-102a; SW2: 4c1f-aabc-102b; SW3: 4c1f-aabc-102c. Which one becomes the root bridge?",
      opcoes: ["SW1", "SW2", "SW3", "None, it is a tie"], correta: [0],
      explicacao: "With equal priorities, the lowest MAC wins. SW1 has the lowest MAC, hence the lowest BID." },
    { id: "c06-q03", cap: "cap06", topico: "conceitos", tipo: "unica", fonte: "Generated from the material",
      enunciado: "Which of these values CANNOT be configured as an STP bridge priority?",
      opcoes: ["0", "4096", "32768", "5000"], correta: [3],
      explicacao: "The priority must be a multiple of 4096 (0 to 65535). 5000 is not a multiple of 4096." },
    { id: "c06-q04", cap: "cap06", topico: "calculo", tipo: "multipla", fonte: "Generated from the material",
      enunciado: "Which criteria are used, in order, to elect the root port?",
      opcoes: ["Lowest RPC", "Lowest BID of the neighbor switch", "Highest numeric port priority", "Lowest neighbor PID"], correta: [0, 1, 3],
      explicacao: "Order: lowest RPC, lowest neighbor BID, lowest neighbor PID and, finally, lowest local PID. Lower values always win." },
    { id: "c06-q05", cap: "cap06", topico: "calculo", tipo: "vf", fonte: "Generated from the material",
      enunciado: "The root bridge has a root port.",
      correta: false,
      explicacao: "False. Only non-root switches have a root port. In general, all ports of the root are designated ports." },
    { id: "c06-q06", cap: "cap06", topico: "bpdu", tipo: "lacuna", fonte: "Generated from the material",
      enunciado: "The default Forward Delay value is ______ seconds.",
      correta: ["15"],
      explicacao: "Defaults: Max Age 20 s, Hello Time 2 s, Forward Delay 15 s." },
    { id: "c06-q07", cap: "cap06", topico: "mudancas", tipo: "unica", fonte: "Generated from the material",
      enunciado: "If the root bridge fails, roughly how long does STP take to recover?",
      opcoes: ["15 s", "30 s", "50 s", "300 s"], correta: [2],
      explicacao: "About 50 s: Max Age (20 s) plus twice the Forward Delay (2 × 15 s). For a physical failure of a direct link, about 30 s." },
    { id: "c06-q08", cap: "cap06", topico: "mudancas", tipo: "unica", fonte: "Generated from the material",
      enunciado: "After a topology change, to what value does the root tell switches to reduce the MAC table aging (with TC bit = 1)?",
      opcoes: ["2 s", "15 s", "20 s", "300 s"], correta: [1],
      explicacao: "The aging drops from 300 s to the Forward Delay value, 15 s by default, so wrong entries disappear quickly." },
    { id: "c06-q09", cap: "cap06", topico: "configuracao", tipo: "unica", fonte: "Generated from the material",
      enunciado: "What priority does the switch take after the <code>stp root primary</code> command?",
      opcoes: ["0", "4096", "32768", "It does not change"], correta: [0],
      explicacao: "<code>stp root primary</code> fixes the priority at 0; <code>stp root secondary</code> fixes it at 4096." },
    { id: "c06-q10", cap: "cap06", topico: "evolucao", tipo: "unica", fonte: "Generated from the material",
      enunciado: "Which standard defines RSTP?",
      opcoes: ["IEEE 802.1D", "IEEE 802.1w", "IEEE 802.1s", "IEEE 802.1Q"], correta: [1],
      explicacao: "RSTP = 802.1w. STP = 802.1D, MSTP = 802.1s, and 802.1Q is the VLAN tagging standard." },
    { id: "c06-q11", cap: "cap06", topico: "evolucao", tipo: "vf", fonte: "Generated from the material",
      enunciado: "With STP or RSTP, all VLANs share a single tree, which prevents load balancing between VLANs.",
      correta: true,
      explicacao: "True. VBST (one tree per VLAN) and MSTP (one tree per instance) solve this problem." },
    { id: "c06-q12", cap: "cap06", topico: "estados", tipo: "unica", fonte: "Generated from the material",
      enunciado: "In <code>display stp brief</code>, how does an alternate port appear?",
      opcoes: ["ROOT, FORWARDING", "DESI, FORWARDING", "ALTE, DISCARDING", "ALTE, LEARNING"], correta: [2],
      explicacao: "In the material's example, the alternate port shows as ALTE in DISCARDING, and the root port as ROOT in FORWARDING." },
