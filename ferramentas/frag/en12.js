//@en:capitulos
    /* ============================== CHAPTER 12 ============================== */
    {
      id: "cap12",
      numero: 12,
      titulo: "ACL fundamentals and configuration",
      fonte: "HCIA-Datacom V2.0, course “ACL Fundamentals and Configuration”",
      introducao: "What an ACL is, its components (number, rule, action, wildcard), types, the matching mechanism, rule order and applying it with MQC to filter traffic.",
      topicos: [
        {
          id: "conceito",
          titulo: "What an ACL is and its components",
          blocos: [
            { tipo: "texto", html: "An <strong>ACL</strong> is a set of <strong>rules</strong> (permit or deny) that identify packets by source address, destination, port and so on. It is a rule-based filter; what is done with the packet is decided by the <strong>service module</strong> that uses the ACL (traffic filter, routing policies, QoS...)." },
            { tipo: "codigo", titulo: "Structure", codigo:
`acl number 2000
 rule 5 permit source 1.1.1.0 0.0.0.255
 rule 10 deny source 2.2.2.0 0.0.0.255
 rule 15 permit source 3.3.3.0 0.0.0.255` },
            { tipo: "definicoes", itens: [
              ["ACL number", "Identifies the ACL; the range depends on the type."],
              ["Rule ID", "0 to 4294967294; rules are kept in ascending ID order."],
              ["Step", "Automatic increment between IDs; <strong>default 5</strong> (5, 10, 15...). Makes it easy to insert rules in between (e.g. rule 11). Without a manual ID, a rule gets the smallest multiple of the step greater than the current highest ID."],
              ["Action", "permit or deny; the final effect depends on the module that uses the ACL."],
              ["Wildcard", "32 bits: <strong>0 = must match</strong>, <strong>1 = any value</strong>. The 1s and 0s can be non-contiguous."]
            ]},
            { tipo: "tabela", titulo: "Wildcard examples", cabecalho: ["Expression", "Meaning"], linhas: [
              ["10.1.1.1 0 (= 0.0.0.0)", "Exactly 10.1.1.1"],
              ["192.168.1.0 0.0.0.255", "The whole 192.168.1.0/24 network"],
              ["192.168.1.1 0.0.0.254", "Odd IPs of 192.168.1.0/24"],
              ["0.0.0.0 255.255.255.255 (any)", "All addresses"]
            ]}
          ]
        },
        {
          id: "tipos",
          titulo: "ACL types",
          blocos: [
            { tipo: "tabela", titulo: "Classification by function", cabecalho: ["Type", "Numbers", "Criteria"], linhas: [
              ["Basic", "<strong>2000–2999</strong>", "<strong>Source</strong> IP, fragment, time range"],
              ["Advanced", "<strong>3000–3999</strong>", "Source and destination IP, protocol, TCP/UDP ports, fragment, time"],
              ["Layer 2", "4000–4999", "Source/destination MAC, VLAN, Layer 2 protocol"],
              ["User-defined", "5000–5999", "Header + offset + mask + string"],
              ["User ACL (UCL)", "6000–9999", "IPs, UCL groups, protocol, ICMP, ports"],
              ["ARP-based", "23000–23999", "IPs and MACs of ARP packets"]
            ]},
            { tipo: "lista", itens: [
              "By creation method: <strong>numbered</strong> or <strong>named</strong> (name + number; without a number, the system assigns the highest available one).",
              "Port operators: <strong>eq</strong> (equal), <strong>gt</strong> (greater than), <strong>lt</strong> (less than)."
            ]},
            { tipo: "codigo", titulo: "Advanced ACL example", codigo:
`acl number 3000
 rule 5 permit ip source 10.1.1.0 0.0.0.255 destination 10.1.3.0 0.0.0.255
 rule 10 permit tcp source 10.1.2.0 0.0.0.255 destination 10.1.3.0 0.0.0.255 destination-port eq 21` },
            { tipo: "prova", itens: [
              "Ranges: basic 2000–2999, advanced 3000–3999, Layer 2 4000–4999.",
              "A basic ACL only looks at the source: <code>rule permit source any</code> is valid; rules with <code>ip</code> or <code>tcp</code> belong to an advanced ACL.",
              "An advanced ACL can use source/destination, ports, protocol and TCP flags (SYN, ACK, FIN)."
            ]}
          ]
        },
        {
          id: "correspondencia",
          titulo: "Matching mechanism and order",
          blocos: [
            { tipo: "lista", ordenada: true, itens: [
              "The ACL does not exist or has no rules → <strong>negative match</strong>.",
              "The packet is compared with the rules <strong>one by one</strong>.",
              "A rule matches → the action is applied and matching <strong>stops</strong> (positive match permit or deny).",
              "No rule matches → negative match."
            ]},
            { tipo: "definicoes", itens: [
              ["Config order (default)", "Rules evaluated in ascending rule ID order."],
              ["Auto order", "Rules sorted from the most precise to the least precise (“depth first”)."],
              ["Hidden rule", "The material shows a rule at the end of the ACL with ID 4294967294 and action deny."]
            ]},
            { tipo: "alerta", html: "Note: the material shows this hidden <strong>deny</strong> rule at the end of the ACL, but the traffic policy table says that unmatched packets are <strong>forwarded normally</strong>. For the exam, follow the table: in a traffic policy, a packet that matches no rule is treated as a negative match and passes." },
            { tipo: "tabela", titulo: "Traffic policy using an ACL", cabecalho: ["Situation", "Result"], linhas: [
              ["Matches a permit rule", "Follows the traffic behavior action (permit passes, deny discards)"],
              ["Matches a deny rule", "Discarded"],
              ["Matches no rule", "The function does not act; forwarded normally"],
              ["ACL with no rules or not existing", "The function does not act; forwarded normally"]
            ]},
            { tipo: "prova", itens: [
              "Matching stops at the first rule that matches.",
              "The ACL's permit/deny only defines the match; the final handling belongs to the service module."
            ]}
          ]
        },
        {
          id: "aplicacao",
          titulo: "Application: MQC and traffic filtering",
          blocos: [
            { tipo: "texto", html: "Services such as Telnet, FTP and SFTP call ACLs directly (e.g. <code>ftp server acl 2001</code>). To filter traffic on an interface, you use <strong>MQC</strong> (Modular QoS CLI), with three entities: <strong>traffic classifier</strong> (matches traffic with the ACL), <strong>traffic behavior</strong> (permit/deny action) and <strong>traffic policy</strong> (binds the classifier to the behavior), applied <strong>inbound</strong> or <strong>outbound</strong> on the interface." },
            { tipo: "codigo", titulo: "Creation commands", codigo:
`[HUAWEI] acl 2000
[HUAWEI] acl name nome-basica basic
[HUAWEI] acl 3000
[HUAWEI] acl name nome-avancada advance
[HUAWEI] traffic classifier c1 type or
[HUAWEI-classifier-c1] if-match acl 3000
[HUAWEI] traffic behavior b1
[HUAWEI-behavior-b1] deny
[HUAWEI] traffic policy p1
[HUAWEI-trafficpolicy-p1] classifier c1 behavior b1
[HUAWEI-GE0/0/1] traffic-policy p1 inbound` },
            { tipo: "codigo", titulo: "Example: block R&D and allow marketing to reach the server", codigo:
`[R1] acl 3000
[R1-acl4-advance-3000] rule deny ip source 192.168.1.0 0.0.0.255 destination 192.168.254.0 0.0.0.255
[R1-acl4-advance-3000] rule permit ip source 192.168.2.0 0.0.0.255 destination 192.168.254.0 0.0.0.255
[R1] traffic classifier test01
[R1-classifier-test01] if-match acl 3000
[R1] traffic behavior test01
[R1-behavior-test01] permit
[R1] traffic policy test01
[R1-trafficpolicy-test01] classifier test01 behavior test01
[R1] interface GE 0/0/1
[R1-GE0/0/1] traffic-policy test01 outbound` },
            { tipo: "lista", itens: [
              "Without <code>type</code>, the relationship between the classifier's rules is <strong>OR</strong>.",
              "Filtering can be done <strong>inbound</strong> on one interface or <strong>outbound</strong> on another."
            ]}
          ]
        }
      ]
    },
//@en:flashcards
    // Chapter 12
    { id: "c12-f01", cap: "cap12", topico: "conceito", frente: "What is an ACL?", verso: "A set of permit/deny rules that identify packets; the service module that uses the ACL decides the final handling." },
    { id: "c12-f02", cap: "cap12", topico: "conceito", frente: "Default step of rule IDs?", verso: "5 (rules 5, 10, 15...)." },
    { id: "c12-f03", cap: "cap12", topico: "conceito", frente: "In a wildcard, what do 0 and 1 mean?", verso: "0 = the bit must match; 1 = any value." },
    { id: "c12-f04", cap: "cap12", topico: "conceito", frente: "Wildcard for the odd IPs of 192.168.1.0/24?", verso: "192.168.1.1 0.0.0.254." },
    { id: "c12-f05", cap: "cap12", topico: "tipos", frente: "Ranges of basic, advanced and Layer 2 ACLs?", verso: "Basic 2000–2999; advanced 3000–3999; Layer 2 4000–4999." },
    { id: "c12-f06", cap: "cap12", topico: "tipos", frente: "What can a basic ACL filter on?", verso: "Source IP, fragment information and time range." },
    { id: "c12-f07", cap: "cap12", topico: "tipos", frente: "Parameters of an advanced ACL?", verso: "Source and destination IP, protocol, source and destination ports, TCP flags (SYN, ACK, FIN), fragment and time." },
    { id: "c12-f08", cap: "cap12", topico: "correspondencia", frente: "When does ACL matching stop?", verso: "At the first rule that matches the packet." },
    { id: "c12-f09", cap: "cap12", topico: "correspondencia", frente: "Default matching order on Huawei devices?", verso: "Config: ascending rule ID order. The alternative is auto (most precise to least precise)." },
    { id: "c12-f10", cap: "cap12", topico: "correspondencia", frente: "What is a negative match?", verso: "A non-existent ACL, an ACL with no rules, or a packet that matched no rule." },
    { id: "c12-f11", cap: "cap12", topico: "aplicacao", frente: "Three MQC entities?", verso: "Traffic classifier (matches the ACL), traffic behavior (action) and traffic policy (binds the two)." },
    { id: "c12-f12", cap: "cap12", topico: "aplicacao", frente: "How do you apply a traffic policy to an interface?", verso: "traffic-policy name { inbound | outbound } in the interface view." },
    { id: "c12-f13", cap: "cap12", topico: "aplicacao", frente: "In a traffic policy, what happens to a packet that matches no rule?", verso: "The function does not act and the packet is forwarded normally." },
    { id: "c12-f14", cap: "cap12", topico: "aplicacao", frente: "How does FTP use an ACL directly?", verso: "ftp server acl 2001 (services such as Telnet, FTP and SFTP call ACLs directly)." },
    { id: "c12-f15", cap: "cap12", topico: "tipos", frente: "Port operators eq, gt and lt?", verso: "Equal to, greater than and less than." },
//@en:questoes
    // Chapter 12
    { id: "c12-q01", cap: "cap12", topico: "tipos", tipo: "unica", fonte: "Material quiz",
      enunciado: "Which of these is a valid basic ACL rule?",
      opcoes: ["rule permit ip", "rule deny ip", "rule permit source any", "rule deny tcp source any"], correta: [2],
      explicacao: "A basic ACL filters only by source. Rules with a protocol (ip, tcp) belong to an advanced ACL." },
    { id: "c12-q02", cap: "cap12", topico: "tipos", tipo: "multipla", fonte: "Material quiz (adapted)",
      enunciado: "Which parameters can be used in an advanced ACL?",
      opcoes: ["Source and destination IP", "Source and destination ports", "Protocol type", "TCP flags such as SYN, ACK and FIN"], correta: [0, 1, 2, 3],
      explicacao: "All of them: an advanced ACL uses IPs, ports, protocol and TCP flags." },
    { id: "c12-q03", cap: "cap12", topico: "tipos", tipo: "unica", fonte: "Generated from the material",
      enunciado: "Which number range corresponds to advanced ACLs?",
      opcoes: ["2000–2999", "3000–3999", "4000–4999", "5000–5999"], correta: [1],
      explicacao: "Basic 2000–2999, advanced 3000–3999, Layer 2 4000–4999, user-defined 5000–5999." },
    { id: "c12-q04", cap: "cap12", topico: "conceito", tipo: "unica", fonte: "Generated from the material",
      enunciado: "Which address/wildcard pair matches all odd IPs of 192.168.1.0/24?",
      opcoes: ["192.168.1.0 0.0.0.255", "192.168.1.1 0.0.0.254", "192.168.1.1 0.0.0.0", "192.168.1.0 255.255.255.0"], correta: [1],
      explicacao: "The last bit must be 1 (exact) and the 7 upper bits of the last octet can vary: wildcard 0.0.0.254." },
    { id: "c12-q05", cap: "cap12", topico: "conceito", tipo: "lacuna", fonte: "Generated from the material",
      enunciado: "The default step between an ACL's rule IDs is ______.",
      correta: ["5"],
      explicacao: "With step 5, automatic rules become 5, 10, 15... and you can insert rules in between, such as 11." },
    { id: "c12-q06", cap: "cap12", topico: "correspondencia", tipo: "unica", fonte: "Generated from the material",
      enunciado: "ACL 2000: rule 1 permit 192.168.1.1; rule 2 permit 192.168.1.2; rule 3 deny 192.168.1.3; rule 4 permit any. What is the result for a packet from 192.168.1.3?",
      opcoes: ["Matches rule 4 (permit)", "Matches rule 3 (deny)", "Negative match", "Matches rule 1"], correta: [1],
      explicacao: "In config order, rules are evaluated by ascending ID; the packet does not match 1 and 2 and matches 3 (deny), stopping there." },
    { id: "c12-q07", cap: "cap12", topico: "correspondencia", tipo: "vf", fonte: "Generated from the material",
      enunciado: "The permit action of an ACL rule always means the traffic will pass.",
      correta: false,
      explicacao: "False. The action only defines the matching result; the final handling is decided by the service module that uses the ACL." },
    { id: "c12-q08", cap: "cap12", topico: "correspondencia", tipo: "unica", fonte: "Generated from the material",
      enunciado: "What is the default ACL matching order on Huawei devices?",
      opcoes: ["auto", "config", "Random", "By mask length"], correta: [1],
      explicacao: "The default is config (ascending rule ID order). Auto mode sorts from the most precise rule to the least precise." },
    { id: "c12-q09", cap: "cap12", topico: "aplicacao", tipo: "multipla", fonte: "Generated from the material",
      enunciado: "Which are MQC entities?",
      opcoes: ["Traffic classifier", "Traffic behavior", "Traffic policy", "Traffic filter VLAN"], correta: [0, 1, 2],
      explicacao: "The classifier matches the traffic (if-match acl), the behavior sets the action and the policy binds the two; then it is applied to the interface with traffic-policy." },
    { id: "c12-q10", cap: "cap12", topico: "aplicacao", tipo: "unica", fonte: "Generated from the material",
      enunciado: "In a traffic policy that uses an ACL, what happens to a packet that matches no rule?",
      opcoes: ["It is discarded", "The function does not act and the packet is forwarded normally", "It goes to the priority queue", "It generates an error"], correta: [1],
      explicacao: "According to the material's table, with no match the policy does not act and forwarding continues normally." },
