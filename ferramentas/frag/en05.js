//@en:capitulos
    /* ============================== CHAPTER 5 ============================== */
    {
      id: "cap05",
      numero: 5,
      titulo: "VLAN fundamentals and configuration",
      fonte: "HCIA-Datacom V2.0, course “VLAN Fundamentals and Configuration”",
      introducao: "Why VLANs exist, how frames are identified (802.1Q tag), assignment methods, how access, trunk and hybrid interfaces handle frames, planning and configuration.",
      topicos: [
        {
          id: "conceito",
          titulo: "What a VLAN is and why use it",
          blocos: [
            { tipo: "texto", html: "In a large Ethernet network, broadcasts and unknown unicasts are flooded across the whole broadcast domain. The larger the domain, the more <strong>useless traffic and security risks</strong>. A <strong>VLAN</strong> logically splits a large broadcast domain into several smaller ones." },
            { tipo: "lista", titulo: "Characteristics", itens: [
              "Each VLAN is a <strong>broadcast domain</strong>.",
              "Hosts in the <strong>same VLAN</strong> communicate directly at Layer 2; hosts in <strong>different VLANs</strong> can only communicate at <strong>Layer 3</strong>.",
              "A VLAN <strong>does not depend on physical location</strong>."
            ]},
            { tipo: "lista", titulo: "Advantages", itens: [
              "Flexible virtual workgroups.",
              "Restricted broadcast domain (saves bandwidth).",
              "Better LAN security.",
              "More robustness: a fault in one VLAN does not affect another."
            ]},
            { tipo: "prova", itens: [
              "Different VLANs do not communicate at Layer 2 (but they do at Layer 3).",
              "A VLAN splits a broadcast domain."
            ]}
          ]
        },
        {
          id: "tag",
          titulo: "Identification: the 802.1Q tag",
          blocos: [
            { tipo: "texto", html: "So that another switch knows which VLAN a frame belongs to, the <strong>IEEE 802.1Q</strong> standard inserts a <strong>4-byte tag</strong> between the source MAC and the Type field. Tagged frames are called 802.1Q frames or VLAN frames." },
            { tipo: "tabela", titulo: "802.1Q tag fields", cabecalho: ["Field", "Size", "Function"], linhas: [
              ["TPID", "16 bits (2 bytes)", "Frame type: <strong>0x8100</strong> = 802.1Q frame. Vendors can change it; neighbors must use the same value"],
              ["PRI", "3 bits", "Priority from 0 to 7; higher value = higher priority during congestion"],
              ["CFI", "1 bit", "Canonical MAC format; <strong>always 0 on Ethernet</strong>"],
              ["VLAN ID (VID)", "12 bits", "0 to 4095; <strong>0 and 4095 are reserved</strong>, so valid VLANs are <strong>1 to 4094</strong>"]
            ]},
            { tipo: "lista", itens: [
              "A device that does not support 802.1Q discards frames with TPID 0x8100.",
              "<strong>PCs send and process only untagged frames</strong>; inside the switch, all frames are handled as tagged."
            ]},
            { tipo: "prova", itens: [
              "4-byte tag; TPID 0x8100; 12-bit VID; usable range 1–4094.",
              "PRI 0–7 (3 bits)."
            ]}
          ]
        },
        {
          id: "atribuicao",
          titulo: "VLAN assignment methods",
          blocos: [
            { tipo: "tabela", titulo: "How the switch decides the VLAN of an untagged frame", cabecalho: ["Method", "Based on", "Note"], linhas: [
              ["Interface-based", "Switch port (PVID)", "Simple and the <strong>most used</strong>; if the PC moves to another port, it may change VLAN"],
              ["MAC-based", "Source MAC (MAC → VLAN table)", "More flexible: the PC keeps its VLAN when changing ports; risky because a MAC can be spoofed"],
              ["IP subnet-based", "Source IP and mask", "IP → VLAN mapping"],
              ["Protocol-based", "Protocol type and encapsulation", "E.g. IPv4 in one VLAN, IPv6 in another"],
              ["Policy-based", "Combination (port + MAC + IP)", "A frame that matches the policy gets the defined tag"]
            ]},
            { tipo: "definicoes", itens: [
              ["PVID (Port VLAN ID)", "The interface's default VLAN, from 1 to 4094. Every untagged frame that comes in gets the PVID tag. <strong>Default: PVID 1.</strong>"]
            ]}
          ]
        },
        {
          id: "interfaces",
          titulo: "Access, trunk and hybrid interfaces",
          blocos: [
            { tipo: "tabela", titulo: "Layer 2 interface types", cabecalho: ["", "Access", "Trunk", "Hybrid"], linhas: [
              ["Connects to", "A terminal (PC, server) that does not understand tags", "Another switch, router, AP, IP phone, sub-interface", "Both cases"],
              ["VLANs", "Only one", "Several tagged, and only one untagged (the PVID)", "Several, tagged or untagged, as configured"],
              ["Lists", "—", "List of allowed VLANs (VLAN 1 by default)", "Untagged list and tagged list (VLAN 1 untagged by default)"]
            ]},
            { tipo: "tabela", titulo: "Receiving frames", cabecalho: ["Interface", "Untagged frame", "Tagged frame"], linhas: [
              ["Access", "Adds the PVID tag and accepts it", "Accepts only if VID = PVID; otherwise discards"],
              ["Trunk", "Adds the PVID tag; accepts only if the PVID is in the allowed list", "Accepts if the VID is in the allowed list"],
              ["Hybrid", "Adds the PVID tag; accepts only if the PVID is in one of the lists", "Accepts if the VID is in one of the lists"]
            ]},
            { tipo: "tabela", titulo: "Sending frames", cabecalho: ["Interface", "Behavior"], linhas: [
              ["Access", "VID = PVID: <strong>removes the tag</strong> and sends; otherwise discards. Everything leaves <strong>untagged</strong>"],
              ["Trunk", "VID not in the list: discards. VID in the list and equal to the PVID: <strong>removes the tag</strong>. In the list and different from the PVID: sends <strong>tagged</strong>"],
              ["Hybrid", "VID not in the lists: discards. In the untagged list: removes the tag. In the tagged list: keeps the tag"]
            ]},
            { tipo: "texto", html: "The main difference between hybrid and trunk: hybrid lets <strong>untagged frames from several VLANs</strong> pass." },
            { tipo: "prova", itens: [
              "Trunk with PVID 5 and <code>port trunk allow-pass vlan 2 3</code>: VLANs 1, 2 and 3 pass (VLAN 1 is allowed by default; VLAN 5 is not in the list).",
              "A trunk can connect a terminal (e.g. IP phone, server); the statement “a trunk only connects switches” is false.",
              "Access sends everything untagged; trunk only removes the tag of the VLAN equal to the PVID."
            ]}
          ]
        },
        {
          id: "planejamento",
          titulo: "VLAN planning and application",
          blocos: [
            { tipo: "lista", itens: [
              "Division criteria: by <strong>service</strong> (voice, video, data), by <strong>department</strong> (engineering, marketing, finance) or by <strong>application</strong> (servers, offices, classrooms).",
              "<strong>Consecutive</strong> IDs and mapping IDs to subnets are recommended.",
              "<strong>Interface-based</strong> assignment is the most common.",
              "Example from the material: several companies in one building sharing a switch; each company in a different VLAN, isolated from the others."
            ]}
          ]
        },
        {
          id: "configuracao",
          titulo: "VLAN configuration",
          blocos: [
            { tipo: "codigo", titulo: "Create VLANs", codigo:
`[Huawei] vlan 10
[Huawei-vlan10] quit
[Huawei] vlan batch 10 20
[Huawei] vlan batch 10 to 20
[Huawei] undo vlan 10` },
            { tipo: "codigo", titulo: "Access and trunk (example from the material)", codigo:
`[SW1] interface GE 1/0/1
[SW1-GE1/0/1] port link-type access
[SW1-GE1/0/1] port default vlan 10
[SW1-GE1/0/1] quit
[SW1] interface GE 1/0/3
[SW1-GE1/0/3] port link-type trunk
[SW1-GE1/0/3] port trunk pvid vlan 1
[SW1-GE1/0/3] port trunk allow-pass vlan 10 20` },
            { tipo: "codigo", titulo: "Hybrid: isolated departments accessing a server", codigo:
`[SW1] vlan batch 10 20 100
[SW1] interface GE 1/0/1
[SW1-GE1/0/1] port link-type hybrid
[SW1-GE1/0/1] port hybrid pvid vlan 10
[SW1-GE1/0/1] port hybrid untagged vlan 10 100
[SW1-GE1/0/1] interface GE 1/0/3
[SW1-GE1/0/3] port link-type hybrid
[SW1-GE1/0/3] port hybrid tagged vlan 10 20 100` },
            { tipo: "codigo", titulo: "MAC-based VLAN", codigo:
`[SW1] vlan 10
[SW1-vlan10] mac-vlan mac-address 001e-10dd-dd01
[SW1-vlan10] quit
[SW1] interface GE 1/0/2
[SW1-GE1/0/2] port link-type hybrid
[SW1-GE1/0/2] port hybrid untagged vlan 10
[SW1-GE1/0/2] mac-vlan enable` },
            { tipo: "codigo", titulo: "Verification", codigo:
`display vlan
display mac-vlan mac-address all` },
            { tipo: "lista", itens: [
              "By default all interfaces are in <strong>VLAN 1</strong>.",
              "In <code>display vlan</code>: <strong>UT</strong> = untagged, <strong>TG</strong> = tagged; type <strong>common</strong> = regular VLAN.",
              "MAC-based VLAN is recommended on <strong>hybrid</strong> interfaces: on access and trunk it only works if the MAC's VLAN equals the PVID.",
              "<code>mac-vlan mac-address</code> does not accept 0000-0000-0000, FFFF-FFFF-FFFF or a multicast MAC."
            ]},
            { tipo: "prova", itens: [
              "Command sequence for access, trunk and hybrid.",
              "port trunk allow-pass vlan x versus port trunk pvid vlan x."
            ]}
          ]
        }
      ]
    },
//@en:flashcards
    // Chapter 5
    { id: "c05-f01", cap: "cap05", topico: "conceito", frente: "What problem does a VLAN solve?", verso: "It splits a large broadcast domain into several smaller ones, reducing useless traffic and security risks." },
    { id: "c05-f02", cap: "cap05", topico: "conceito", frente: "How do hosts in different VLANs communicate?", verso: "Only at Layer 3. In the same VLAN, they communicate directly at Layer 2." },
    { id: "c05-f03", cap: "cap05", topico: "tag", frente: "Which standard defines the VLAN tag, and how big is it?", verso: "IEEE 802.1Q; a 4-byte tag inserted between the source MAC and the Type field." },
    { id: "c05-f04", cap: "cap05", topico: "tag", frente: "802.1Q tag fields and sizes?", verso: "TPID 16 bits (0x8100), PRI 3 bits (0–7), CFI 1 bit (0 on Ethernet), VLAN ID 12 bits." },
    { id: "c05-f05", cap: "cap05", topico: "tag", frente: "Range of usable VLAN IDs?", verso: "1 to 4094. 0 and 4095 are reserved." },
    { id: "c05-f06", cap: "cap05", topico: "tag", frente: "Do PCs send tagged or untagged frames?", verso: "Untagged. Inside the switch, all frames are handled as tagged." },
    { id: "c05-f07", cap: "cap05", topico: "atribuicao", frente: "VLAN assignment methods?", verso: "Interface-based (the most used), MAC-based, IP subnet-based, protocol-based and policy-based." },
    { id: "c05-f08", cap: "cap05", topico: "atribuicao", frente: "What is the PVID and what is its default?", verso: "Port VLAN ID: the interface's default VLAN, applied to untagged frames. Default: 1." },
    { id: "c05-f09", cap: "cap05", topico: "atribuicao", frente: "Advantage and risk of MAC-based VLAN?", verso: "Advantage: the host keeps its VLAN when changing ports. Risk: a MAC can be spoofed." },
    { id: "c05-f10", cap: "cap05", topico: "interfaces", frente: "An access interface receives a tagged frame: what does it do?", verso: "It accepts it only if the VID equals the PVID; otherwise it discards it." },
    { id: "c05-f11", cap: "cap05", topico: "interfaces", frente: "When does a trunk remove the tag when sending?", verso: "When the VID is in the allowed list and equals the PVID. If it is different from the PVID, it sends the frame tagged." },
    { id: "c05-f12", cap: "cap05", topico: "interfaces", frente: "Main difference between hybrid and trunk?", verso: "Hybrid allows untagged frames from several VLANs (untagged list and tagged list)." },
    { id: "c05-f13", cap: "cap05", topico: "interfaces", frente: "Trunk with PVID 5 and allow-pass vlan 2 3: which VLANs pass?", verso: "1, 2 and 3. VLAN 1 is allowed by default; VLAN 5 is not in the list." },
    { id: "c05-f14", cap: "cap05", topico: "configuracao", frente: "Commands to put an access port in VLAN 10?", verso: "port link-type access; port default vlan 10." },
    { id: "c05-f15", cap: "cap05", topico: "configuracao", frente: "Trunk commands from the material?", verso: "port link-type trunk; port trunk allow-pass vlan 10 20; (optional) port trunk pvid vlan 1." },
    { id: "c05-f16", cap: "cap05", topico: "configuracao", frente: "Commands for MAC-based VLAN?", verso: "In the VLAN: mac-vlan mac-address 001e-10dd-dd01. On the interface (hybrid recommended): mac-vlan enable." },
    { id: "c05-f17", cap: "cap05", topico: "configuracao", frente: "In display vlan, what do UT and TG mean?", verso: "UT = untagged; TG = tagged." },
//@en:questoes
    // Chapter 5
    { id: "c05-q01", cap: "cap05", topico: "interfaces", tipo: "multipla", fonte: "Material quiz",
      enunciado: "Which statements about VLANs are FALSE?",
      opcoes: ["A trunk interface can only connect to a switch, never to a terminal.", "A VLAN splits a large Layer 2 broadcast domain into several smaller ones.", "PCs in different VLANs cannot communicate.", "PCs in the same VLAN communicate at Layer 2."], correta: [0, 2],
      explicacao: "A is false: a trunk also connects routers, APs, IP phones and servers. C is false: different VLANs do not communicate directly at Layer 2, but they do communicate at Layer 3. B and D are true." },
    { id: "c05-q02", cap: "cap05", topico: "interfaces", tipo: "unica", fonte: "Material quiz (adapted)",
      enunciado: "A trunk interface has PVID 5 and the command <code>port trunk allow-pass vlan 2 3</code>. Frames from which VLANs can pass through it?",
      opcoes: ["2 and 3", "2, 3 and 5", "1, 2 and 3", "1, 2, 3 and 5"], correta: [2],
      explicacao: "VLAN 1 is in the allowed list by default, and the command adds 2 and 3. VLAN 5 is the PVID but is not in the list, so it does not pass." },
    { id: "c05-q03", cap: "cap05", topico: "tag", tipo: "unica", fonte: "Generated from the material",
      enunciado: "What TPID value identifies an 802.1Q frame?",
      opcoes: ["0x0800", "0x0806", "0x8100", "0x86DD"], correta: [2],
      explicacao: "TPID 0x8100 indicates an 802.1Q frame. 0x0800 is IPv4 and 0x0806 is ARP (Type field)." },
    { id: "c05-q04", cap: "cap05", topico: "tag", tipo: "lacuna", fonte: "Generated from the material",
      enunciado: "The VLAN ID field has 12 bits, but values 0 and 4095 are reserved. So the highest usable VLAN is ______.",
      correta: ["4094"],
      explicacao: "Usable VLANs range from 1 to 4094." },
    { id: "c05-q05", cap: "cap05", topico: "atribuicao", tipo: "unica", fonte: "Generated from the material",
      enunciado: "Hosts that change ports often must always stay in the same VLAN. Which assignment method fits best?",
      opcoes: ["Interface-based", "MAC address-based", "Protocol-based", "None, it is impossible"], correta: [1],
      explicacao: "With MAC-based assignment, the VLAN follows the source MAC, so the host keeps its VLAN when changing ports. With interface-based assignment, the VLAN depends on the port." },
    { id: "c05-q06", cap: "cap05", topico: "interfaces", tipo: "unica", fonte: "Generated from the material",
      enunciado: "An access interface with PVID 10 receives a frame tagged with VLAN 20. What happens?",
      opcoes: ["It accepts it and changes the tag to 10", "It accepts it keeping tag 20", "It discards the frame", "It removes the tag and accepts it"], correta: [2],
      explicacao: "An access interface only accepts tagged frames whose VID equals its PVID. Otherwise, it discards them." },
    { id: "c05-q07", cap: "cap05", topico: "interfaces", tipo: "vf", fonte: "Generated from the material",
      enunciado: "A trunk interface sends frames of every allowed VLAN tagged, including the VLAN equal to its PVID.",
      correta: false,
      explicacao: "False. A trunk removes the tag from frames whose VLAN equals the PVID and sends the other allowed VLANs tagged." },
    { id: "c05-q08", cap: "cap05", topico: "interfaces", tipo: "unica", fonte: "Generated from the material",
      enunciado: "Which interface type allows UNTAGGED frames from several VLANs to be sent?",
      opcoes: ["Access", "Trunk", "Hybrid", "None"], correta: [2],
      explicacao: "Hybrid has an untagged list and a tagged list, so it can send several VLANs untagged. A trunk only sends the PVID's VLAN untagged." },
    { id: "c05-q09", cap: "cap05", topico: "configuracao", tipo: "lacuna", fonte: "Generated from the material",
      enunciado: "After <code>port link-type access</code>, the command to put the interface in VLAN 10 is <code>port ______ vlan 10</code>.",
      correta: ["default"],
      explicacao: "The command is <code>port default vlan 10</code>, which sets the default VLAN (PVID) of the access interface." },
    { id: "c05-q10", cap: "cap05", topico: "atribuicao", tipo: "vf", fonte: "Generated from the material",
      enunciado: "By default, all switch interfaces belong to VLAN 1.",
      correta: true,
      explicacao: "True. VLAN 1 is the default VLAN and the default PVID is 1." },
