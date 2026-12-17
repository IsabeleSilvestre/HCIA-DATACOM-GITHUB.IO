//@pt:capitulos
    /* ============================== CAPÍTULO 15 ============================== */
    {
      id: "cap15",
      numero: 15,
      titulo: "Fundamentos e configuração de NAT",
      fonte: "HCIA-Datacom V2.0, curso “NAT Fundamentals and Configuration”",
      introducao: "Por que o NAT existe, como o dispositivo processa NAT, os tipos de NAT de origem (No-PAT, NAPT, Easy IP), as tabelas de mapeamento e de sessão, o NAT de destino (NAT Server), o NAT bidirecional e a configuração com nat-policy. Os exemplos usam o NetEngine AR5700 com V600R024C00.",
      topicos: [
        {
          id: "visao",
          titulo: "Visão geral e funcionamento do NAT",
          blocos: [
            { tipo: "texto", html: "Os IPv4 públicos ficaram escassos e mal distribuídos entre regiões. Endereços <strong>privados</strong> (10.0.0.0/8, 172.16.0.0–172.31.255.255, 192.168.0.0/16) podem ser reutilizados em LANs diferentes, mas não são roteados na Internet: os roteadores dos provedores não têm rotas para eles. O <strong>NAT</strong> traduz endereços para que a rede privada use poucos IPs públicos." },
            { tipo: "lista", titulo: "Vantagens", itens: [
              "Toda a rede privada pode compartilhar um único IP público.",
              "O dispositivo NAT é o gateway entre rede privada e pública.",
              "Esconde a topologia interna dos ataques externos.",
              "Mantendo o IP público, a rede interna pode ser redesenhada à vontade."
            ]},
            { tipo: "lista", titulo: "Limitações", itens: [
              "As pontas não veem os IPs reais: logs mostram endereços traduzidos e o troubleshooting fica mais difícil.",
              "Traduzir cada pacote consome CPU e memória e acrescenta latência.",
              "Alguns protocolos, como o <strong>FTP</strong>, precisam de <strong>ALG</strong> (Application Level Gateway) no dispositivo NAT."
            ]},
            { tipo: "texto", html: "O NAT fica normalmente no dispositivo de <strong>saída</strong> (roteador ou firewall). Na ida para a Internet traduz o <strong>IP de origem</strong> privado em público; na volta, traduz o <strong>IP de destino</strong> público de volta para o privado." },
            { tipo: "tabela", titulo: "Classificação", cabecalho: ["Tipo", "Variante", "Endereço traduzido", "Traduz porta?"], linhas: [
              ["NAT de origem", "NAT No-PAT", "IP de origem", "Não"],
              ["NAT de origem", "NAPT", "IP de origem", "Sim"],
              ["NAT de origem", "Easy IP", "IP de origem (endereço da interface de saída)", "Sim"],
              ["NAT de destino", "NAT Server", "IP de destino", "Opcional"],
              ["NAT bidirecional", "NAT de origem + NAT Server", "IP de origem + IP de destino", "Opcional"]
            ]},
            { tipo: "alerta", html: "A tabela de classificação do material ficou desalinhada na extração do PDF. A coluna de porta acima segue o texto do próprio material: No-PAT não traduz portas; NAPT e Easy IP traduzem endereço e porta (portas de 2048 a 65535); NAT Server pode ou não traduzir porta." },
            { tipo: "lista", titulo: "Fluxo de processamento no dispositivo", ordenada: true, itens: [
              "Recebe o pacote. Se o NAT está habilitado na <strong>interface de entrada</strong>, procura uma entrada do <strong>server mapping</strong> (NAT Server) e traduz o <strong>destino</strong> se houver.",
              "Procura uma <strong>rota</strong>; sem rota, descarta.",
              "Se o NAT está habilitado na <strong>interface de saída</strong>, procura uma <strong>política de NAT de origem</strong> e traduz a <strong>origem</strong> se houver.",
              "Envia o pacote pela rota encontrada."
            ]},
            { tipo: "prova", itens: [
              "Destino é traduzido antes da consulta de rota; origem, depois.",
              "O NAT só age em interfaces com <code>nat enable</code>.",
              "FTP precisa de ALG para funcionar com NAT."
            ]}
          ]
        },
        {
          id: "origem",
          titulo: "NAT de origem: No-PAT, NAPT e Easy IP",
          blocos: [
            { tipo: "texto", html: "O NAT de origem é feito por <strong>regras de política de NAT</strong>: condição de correspondência (origem, destino, interface de saída, serviço, horário), endereço pós-NAT (de um pool ou da interface de saída) e ação (NAPT, Easy IP...). As regras são avaliadas <strong>de cima para baixo</strong> e a primeira que casa vale; regras novas ou com ação alterada vão para o <strong>fim da lista</strong> (reordene com <code>rule move</code>)." },
            { tipo: "tabela", titulo: "Tipos de NAT de origem", cabecalho: ["Tipo", "Como traduz", "Quando usar"], linhas: [
              ["NAT No-PAT", "Cada IP privado ganha um IP público <strong>dedicado</strong> do pool; portas não mudam. Pool esgotado = novos hosts sem NAT", "Muitos IPs públicos e poucos hosts acessando ao mesmo tempo"],
              ["NAPT", "Traduz IP e <strong>porta</strong> (portas 2048–65535) usando um pool; vários hosts compartilham um ou mais IPs", "Poucos IPs públicos e muitos hosts"],
              ["Easy IP", "Como o NAPT, mas usa o IP da <strong>interface de saída</strong> (WAN), sem pool", "Sem IP público fixo (IP da WAN por DHCP ou PPPoE)"]
            ]},
            { tipo: "definicoes", itens: [
              ["Server mapping table", "Guarda mapeamentos fixos privado ↔ público. Gerada no <strong>No-PAT</strong> e no <strong>NAT Server</strong>. Entrada obverse acelera a ida; entrada reverse permite tráfego iniciado de fora (no No-PAT, só depois que o host interno iniciou o tráfego)."],
              ["Session table", "Uma entrada por fluxo (5-tupla + estado), criada no NAT e envelhecida ao fim da sessão. No <strong>NAPT</strong> e no <strong>Easy IP</strong> é ela que mantém os mapeamentos dinâmicos de endereço e porta."],
              ["Seleção do IP", "No No-PAT e no NAPT o IP do pool é escolhido por <strong>round-robin</strong>."]
            ]},
            { tipo: "prova", itens: [
              "NAPT x No-PAT: o NAPT permite muitos IPs privados em um público (melhor uso dos IPs públicos).",
              "Easy IP usa o endereço da interface de saída, sem pool.",
              "Portas traduzidas no NAPT/Easy IP: 2048–65535."
            ]}
          ]
        },
        {
          id: "config-origem",
          titulo: "Configuração do NAT de origem",
          blocos: [
            { tipo: "codigo", titulo: "Pool de endereços", codigo:
`[HUAWEI] nat address-group group-name [ group-number ]
[HUAWEI-address-group-addressgroup1] section [ id ] start-ipv4 [ end-ipv4 ]
[HUAWEI-address-group-addressgroup1] exclude-ip { ip-address1 [ to ip-address2 ] | ip-address1 mask { mask-value | mask-length } }
[HUAWEI-address-group-addressgroup1] exclude-port port1 [ to port2 ]
[HUAWEI-address-group-addressgroup1] mode pat
[HUAWEI-address-group-addressgroup1] route enable` },
            { tipo: "definicoes", itens: [
              ["mode pat", "Define o pool como NAPT (traduz endereço e porta)."],
              ["route enable (OPR)", "Gera <strong>OPRs</strong> (open programming routes), parecidas com rotas buraco negro, para cada endereço do pool. Sem elas, tráfego da Internet para um IP do pool sem sessão volta ao roteador do provedor pela rota padrão e fica em <strong>loop</strong>. <strong>Obrigatório</strong> se o pool está em outra rede que a WAN, <strong>recomendado</strong> se está na mesma, <strong>desnecessário</strong> se o pool contém o IP da WAN."]
            ]},
            { tipo: "codigo", titulo: "Política de NAT", codigo:
`[HUAWEI-10GE0/0/1] nat enable
[HUAWEI] nat-policy
[HUAWEI-policy-nat] rule name rule-name
[HUAWEI-policy-nat-rule-policy1] source-address 192.168.1.0 24
[HUAWEI-policy-nat-rule-policy1] destination-address any
[HUAWEI-policy-nat-rule-policy1] egress-interface 10GE0/0/2
[HUAWEI-policy-nat-rule-policy1] service any
[HUAWEI-policy-nat-rule-policy1] action { source-nat { address-group address-group-name | easy-ip } | no-nat }` },
            { tipo: "lista", itens: [
              "Condições: <code>source-address</code>, <code>destination-address</code> (e versões <code>-exclude</code>), <code>egress-interface</code> e <code>service</code> (protocolo e portas).",
              "<code>action source-nat address-group</code> = NAPT com o pool; <code>action source-nat easy-ip</code> = Easy IP; <code>action no-nat</code> = não traduzir (para clientes especiais)."
            ]},
            { tipo: "alerta", html: "No exemplo do material que exclui só o host 192.168.1.2 do NAT, a regra <code>no-nat</code> usa <code>source-address 192.168.1.2 24</code>. Com máscara /24 essa regra casa com a sub-rede inteira 192.168.1.0/24, e nenhum host seria traduzido. Para excluir só esse host, o esperado seria <code>source-address 192.168.1.2 32</code>. Confira no seu equipamento." },
            { tipo: "codigo", titulo: "Exemplo do material: NAPT com pool 1.1.1.10–1.1.1.15", codigo:
`[R1] interface 10GE 0/0/1
[R1-10GE0/0/1] undo portswitch
[R1-10GE0/0/1] ip address 192.168.1.254 24
[R1-10GE0/0/1] quit
[R1] interface 10GE 0/0/2
[R1-10GE0/0/2] undo portswitch
[R1-10GE0/0/2] ip address 1.1.1.1 24
[R1-10GE0/0/2] nat enable
[R1-10GE0/0/2] quit
[R1] nat address-group addressgroup1
[R1-address-group-addressgroup1] mode pat
[R1-address-group-addressgroup1] section 1.1.1.10 1.1.1.15
[R1-address-group-addressgroup1] route enable
[R1-address-group-addressgroup1] quit
[R1] nat-policy
[R1-policy-nat] rule name policy_nat1
[R1-policy-nat-rule-policy_nat1] source-address 192.168.1.0 24
[R1-policy-nat-rule-policy_nat1] action source-nat address-group addressgroup1
[R1-policy-nat-rule-policy_nat1] quit
[R1-policy-nat] quit
[R1] ip route-static 0.0.0.0 0 1.1.1.254
<R1> display session all verbose` },
            { tipo: "lista", itens: [
              "Se o pool estiver em outra rede que a WAN, o roteador do provedor (R2) precisa de rotas estáticas para o pool com próximo salto 1.1.1.1 — normalmente pedidas ao administrador do ISP.",
              "Em <code>display session all verbose</code>, o NAT deu certo se o <strong>New SrcAddr</strong> for um endereço do pool.",
              "O ICMP não tem portas: o NAPT usa o <strong>identificador ICMP (IcmpId)</strong> para separar as sessões de ping."
            ]},
            { tipo: "prova", itens: [
              "Sequência: pool (mode pat, section, route enable) → nat enable na saída → nat-policy com regra e action.",
              "No ping, o NAPT traduz o IcmpId no lugar da porta."
            ]}
          ]
        },
        {
          id: "destino",
          titulo: "NAT de destino: NAT Server",
          blocos: [
            { tipo: "texto", html: "O NAT de destino traduz o <strong>IP de destino</strong> público em privado, para que usuários da Internet acessem <strong>servidores internos</strong>. O <strong>NAT Server</strong> é NAT de destino <strong>estático</strong>: mapeamento fixo de [IP público:porta] para [IP privado:porta]. Usado quando escolas e empresas oferecem serviços para fora." },
            { tipo: "lista", titulo: "Processamento", ordenada: true, itens: [
              "O primeiro pacote vindo da Internet para o IP público casa com a entrada do <strong>server mapping</strong>; o destino vira o IP privado.",
              "O dispositivo cria uma entrada de <strong>sessão</strong> e encaminha à rede interna.",
              "A resposta do servidor casa com a sessão; a <strong>origem</strong> volta a ser o IP público.",
              "Os pacotes seguintes usam direto a sessão, sem consultar o server mapping."
            ]},
            { tipo: "codigo", titulo: "Comandos", codigo:
`[HUAWEI-10GE0/0/1] nat enable
nat server name global interface { interface-name | interface-type interface-num } inside host-address host-port [ no-reverse ]
nat server name [ vpn-instance vpn-instance-name1 ] global global-address [ global-address-end ] inside host-address [ host-address-end ] [ no-reverse ] [ route ]
nat server name protocol protocol-type global interface { interface-name | interface-type interface-num } global-port [ global-port-end ] inside host-address host-port [ host-port-end ] [ no-reverse ]
nat server name [ vpn-instance vpn-instance-name1 ] protocol protocol-type global global-address [ global-address-end ] global-port [ global-port-end ] inside host-address [ host-address-end ] host-port [ host-port-end ] [ no-reverse ] [ route ]` },
            { tipo: "lista", itens: [
              "<strong>Sem protocolo</strong>: todos os usuários externos acessam os servidores pelo mesmo IP público/interface.",
              "<strong>Com protocolo</strong>: só as portas daquele protocolo são traduzidas (mais seguro); protocolos com portas dinâmicas precisam de <strong>NAT ALG</strong>.",
              "<code>no-reverse</code>: não gera a entrada reverse do server mapping (por padrão geram-se obverse e reverse).",
              "<code>route</code>: entrega OPRs para evitar loops (por padrão não entrega).",
              "As entradas do server mapping do NAT Server são <strong>persistentes</strong> até a configuração ser apagada."
            ]},
            { tipo: "codigo", titulo: "Exemplo do material: servidor web interno na porta 8080 do IP 1.1.1.1", codigo:
`[R1] interface 10GE 0/0/2
[R1-10GE0/0/2] undo portswitch
[R1-10GE0/0/2] ip address 1.1.1.1 24
[R1-10GE0/0/2] nat enable
[R1-10GE0/0/2] quit
[R1] nat server policy_web protocol tcp global 1.1.1.1 8080 inside 192.168.1.1 www route
[R1] ip route-static 0.0.0.0 0.0.0.0 1.1.1.254
<R1> display session all verbose` },
            { tipo: "texto", html: "Na verificação, o NAT Server funciona se a sessão mostrar <strong>New DestAddr 192.168.1.1</strong> e <strong>New DestPort 80</strong> para o acesso a 1.1.1.1:8080." },
            { tipo: "prova", itens: [
              "NAT Server é o tipo que permite à Internet iniciar conexões para servidores internos.",
              "no-reverse e route: o que cada parâmetro faz."
            ]}
          ]
        },
        {
          id: "bidirecional",
          titulo: "NAT bidirecional",
          blocos: [
            { tipo: "texto", html: "O <strong>NAT bidirecional</strong> traduz origem e destino do mesmo pacote. Não é um recurso separado: é a <strong>combinação de NAT de origem e NAT Server</strong>. Serve quando o destino tem mapeamento fixo e a origem também precisa ser traduzida — por exemplo, usuário da Internet acessando servidor interno com NAPT + NAT Server, ou usuário interno acessando um servidor interno pelo IP público." },
            { tipo: "lista", ordenada: true, itens: [
              "Na requisição, traduz o destino (IP e porta) pela entrada do server mapping do NAT Server.",
              "Troca a origem por um endereço do pool de NAT de origem (e uma nova porta) e cria a sessão.",
              "Na resposta, usa a sessão para traduzir de volta origem, destino e portas."
            ]},
            { tipo: "prova", itens: [
              "NAT bidirecional = NAT de origem + NAT Server.",
              "Resumo: NAT de origem (No-PAT, NAPT, Easy IP) para sair; NAT Server para entrar; bidirecional para os dois."
            ]}
          ]
        }
      ]
    },
//@en:capitulos
    /* ============================== CHAPTER 15 ============================== */
    {
      id: "cap15",
      numero: 15,
      titulo: "NAT fundamentals and configuration",
      fonte: "HCIA-Datacom V2.0, course “NAT Fundamentals and Configuration”",
      introducao: "Why NAT exists, how the device processes NAT, the source NAT types (No-PAT, NAPT, Easy IP), the server mapping and session tables, destination NAT (NAT Server), bidirectional NAT and configuration with nat-policy. The examples use the NetEngine AR5700 running V600R024C00.",
      topicos: [
        {
          id: "visao",
          titulo: "NAT overview and operation",
          blocos: [
            { tipo: "texto", html: "Public IPv4 addresses became scarce and unevenly distributed across regions. <strong>Private</strong> addresses (10.0.0.0/8, 172.16.0.0–172.31.255.255, 192.168.0.0/16) can be reused on different LANs, but they are not routed on the Internet: ISP routers have no routes to them. <strong>NAT</strong> translates addresses so the private network can use few public IPs." },
            { tipo: "lista", titulo: "Benefits", itens: [
              "The whole private network can share a single public IP.",
              "The NAT device is the gateway between the private and public networks.",
              "It hides the internal topology from external attacks.",
              "By keeping the public IP, the internal network can be redesigned freely."
            ]},
            { tipo: "lista", titulo: "Limitations", itens: [
              "The endpoints do not see the real IPs: logs show translated addresses and troubleshooting becomes harder.",
              "Translating every packet consumes CPU and memory and adds latency.",
              "Some protocols, such as <strong>FTP</strong>, need <strong>ALG</strong> (Application Level Gateway) on the NAT device."
            ]},
            { tipo: "texto", html: "NAT usually sits on the <strong>egress</strong> device (router or firewall). On the way to the Internet it translates the private <strong>source IP</strong> into a public one; on the way back, it translates the public <strong>destination IP</strong> back to the private one." },
            { tipo: "tabela", titulo: "Classification", cabecalho: ["Type", "Variant", "Translated address", "Translates port?"], linhas: [
              ["Source NAT", "NAT No-PAT", "Source IP", "No"],
              ["Source NAT", "NAPT", "Source IP", "Yes"],
              ["Source NAT", "Easy IP", "Source IP (outbound interface address)", "Yes"],
              ["Destination NAT", "NAT Server", "Destination IP", "Optional"],
              ["Bidirectional NAT", "Source NAT + NAT Server", "Source IP + destination IP", "Optional"]
            ]},
            { tipo: "alerta", html: "The material's classification table came out misaligned when the PDF was extracted. The port column above follows the material's own text: No-PAT does not translate ports; NAPT and Easy IP translate address and port (ports 2048 to 65535); NAT Server may or may not translate the port." },
            { tipo: "lista", titulo: "Processing flow on the device", ordenada: true, itens: [
              "Receive the packet. If NAT is enabled on the <strong>inbound interface</strong>, look for a <strong>server mapping</strong> entry (NAT Server) and translate the <strong>destination</strong> if one exists.",
              "Look for a <strong>route</strong>; with no route, discard.",
              "If NAT is enabled on the <strong>outbound interface</strong>, look for a <strong>source NAT policy</strong> and translate the <strong>source</strong> if one matches.",
              "Send the packet along the route found."
            ]},
            { tipo: "prova", itens: [
              "The destination is translated before the route lookup; the source, after it.",
              "NAT only acts on interfaces with <code>nat enable</code>.",
              "FTP needs ALG to work with NAT."
            ]}
          ]
        },
        {
          id: "origem",
          titulo: "Source NAT: No-PAT, NAPT and Easy IP",
          blocos: [
            { tipo: "texto", html: "Source NAT is performed by <strong>NAT policy rules</strong>: a matching condition (source, destination, outbound interface, service, time range), a post-NAT address (from a pool or from the outbound interface) and an action (NAPT, Easy IP...). Rules are evaluated <strong>top to bottom</strong> and the first match wins; new rules or rules with a changed action go to the <strong>end of the list</strong> (reorder with <code>rule move</code>)." },
            { tipo: "tabela", titulo: "Source NAT types", cabecalho: ["Type", "How it translates", "When to use"], linhas: [
              ["NAT No-PAT", "Each private IP gets a <strong>dedicated</strong> public IP from the pool; ports do not change. Pool exhausted = new hosts get no NAT", "Plenty of public IPs and few hosts accessing at the same time"],
              ["NAPT", "Translates IP and <strong>port</strong> (ports 2048–65535) using a pool; several hosts share one or more IPs", "Few public IPs and many hosts"],
              ["Easy IP", "Like NAPT, but uses the IP of the <strong>outbound interface</strong> (WAN), with no pool", "No fixed public IP (WAN IP via DHCP or PPPoE)"]
            ]},
            { tipo: "definicoes", itens: [
              ["Server mapping table", "Stores fixed private ↔ public mappings. Generated by <strong>No-PAT</strong> and <strong>NAT Server</strong>. The obverse entry speeds up outbound traffic; the reverse entry allows traffic started from outside (with No-PAT, only after the internal host has started traffic)."],
              ["Session table", "One entry per flow (5-tuple + state), created during NAT and aged out when the session ends. With <strong>NAPT</strong> and <strong>Easy IP</strong>, it is what keeps the dynamic address and port mappings."],
              ["IP selection", "With No-PAT and NAPT the pool IP is chosen by <strong>round-robin</strong>."]
            ]},
            { tipo: "prova", itens: [
              "NAPT vs. No-PAT: NAPT allows many private IPs on one public IP (better use of public IPs).",
              "Easy IP uses the outbound interface address, with no pool.",
              "Translated ports with NAPT/Easy IP: 2048–65535."
            ]}
          ]
        },
        {
          id: "config-origem",
          titulo: "Source NAT configuration",
          blocos: [
            { tipo: "codigo", titulo: "Address pool", codigo:
`[HUAWEI] nat address-group group-name [ group-number ]
[HUAWEI-address-group-addressgroup1] section [ id ] start-ipv4 [ end-ipv4 ]
[HUAWEI-address-group-addressgroup1] exclude-ip { ip-address1 [ to ip-address2 ] | ip-address1 mask { mask-value | mask-length } }
[HUAWEI-address-group-addressgroup1] exclude-port port1 [ to port2 ]
[HUAWEI-address-group-addressgroup1] mode pat
[HUAWEI-address-group-addressgroup1] route enable` },
            { tipo: "definicoes", itens: [
              ["mode pat", "Sets the pool to NAPT (translates address and port)."],
              ["route enable (OPR)", "Generates <strong>OPRs</strong> (open programming routes), similar to black hole routes, for every pool address. Without them, Internet traffic to a pool IP with no session goes back to the ISP router through the default route and <strong>loops</strong>. <strong>Mandatory</strong> if the pool is on a different network from the WAN, <strong>recommended</strong> if it is on the same one, <strong>unnecessary</strong> if the pool contains the WAN IP."]
            ]},
            { tipo: "codigo", titulo: "NAT policy", codigo:
`[HUAWEI-10GE0/0/1] nat enable
[HUAWEI] nat-policy
[HUAWEI-policy-nat] rule name rule-name
[HUAWEI-policy-nat-rule-policy1] source-address 192.168.1.0 24
[HUAWEI-policy-nat-rule-policy1] destination-address any
[HUAWEI-policy-nat-rule-policy1] egress-interface 10GE0/0/2
[HUAWEI-policy-nat-rule-policy1] service any
[HUAWEI-policy-nat-rule-policy1] action { source-nat { address-group address-group-name | easy-ip } | no-nat }` },
            { tipo: "lista", itens: [
              "Conditions: <code>source-address</code>, <code>destination-address</code> (and their <code>-exclude</code> versions), <code>egress-interface</code> and <code>service</code> (protocol and ports).",
              "<code>action source-nat address-group</code> = NAPT with the pool; <code>action source-nat easy-ip</code> = Easy IP; <code>action no-nat</code> = do not translate (for special clients)."
            ]},
            { tipo: "alerta", html: "In the material's example that excludes only host 192.168.1.2 from NAT, the <code>no-nat</code> rule uses <code>source-address 192.168.1.2 24</code>. With a /24 mask this rule matches the whole 192.168.1.0/24 subnet, so no host would be translated. To exclude only that host, you would expect <code>source-address 192.168.1.2 32</code>. Check it on your device." },
            { tipo: "codigo", titulo: "Example from the material: NAPT with pool 1.1.1.10–1.1.1.15", codigo:
`[R1] interface 10GE 0/0/1
[R1-10GE0/0/1] undo portswitch
[R1-10GE0/0/1] ip address 192.168.1.254 24
[R1-10GE0/0/1] quit
[R1] interface 10GE 0/0/2
[R1-10GE0/0/2] undo portswitch
[R1-10GE0/0/2] ip address 1.1.1.1 24
[R1-10GE0/0/2] nat enable
[R1-10GE0/0/2] quit
[R1] nat address-group addressgroup1
[R1-address-group-addressgroup1] mode pat
[R1-address-group-addressgroup1] section 1.1.1.10 1.1.1.15
[R1-address-group-addressgroup1] route enable
[R1-address-group-addressgroup1] quit
[R1] nat-policy
[R1-policy-nat] rule name policy_nat1
[R1-policy-nat-rule-policy_nat1] source-address 192.168.1.0 24
[R1-policy-nat-rule-policy_nat1] action source-nat address-group addressgroup1
[R1-policy-nat-rule-policy_nat1] quit
[R1-policy-nat] quit
[R1] ip route-static 0.0.0.0 0 1.1.1.254
<R1> display session all verbose` },
            { tipo: "lista", itens: [
              "If the pool is on a different network from the WAN, the ISP router (R2) needs static routes to the pool with next hop 1.1.1.1 — usually requested from the ISP administrator.",
              "In <code>display session all verbose</code>, NAT worked if the <strong>New SrcAddr</strong> is a pool address.",
              "ICMP has no ports: NAPT uses the <strong>ICMP identifier (IcmpId)</strong> to tell ping sessions apart."
            ]},
            { tipo: "prova", itens: [
              "Sequence: pool (mode pat, section, route enable) → nat enable on the egress → nat-policy with rule and action.",
              "For ping, NAPT translates the IcmpId instead of a port."
            ]}
          ]
        },
        {
          id: "destino",
          titulo: "Destination NAT: NAT Server",
          blocos: [
            { tipo: "texto", html: "Destination NAT translates the public <strong>destination IP</strong> into a private one, so Internet users can reach <strong>internal servers</strong>. <strong>NAT Server</strong> is <strong>static</strong> destination NAT: a fixed mapping from [public IP:port] to [private IP:port]. Used when schools and companies provide services to the outside." },
            { tipo: "lista", titulo: "Processing", ordenada: true, itens: [
              "The first packet from the Internet to the public IP matches the <strong>server mapping</strong> entry; the destination becomes the private IP.",
              "The device creates a <strong>session</strong> entry and forwards it to the internal network.",
              "The server's reply matches the session; the <strong>source</strong> becomes the public IP again.",
              "Later packets use the session directly, without checking the server mapping."
            ]},
            { tipo: "codigo", titulo: "Commands", codigo:
`[HUAWEI-10GE0/0/1] nat enable
nat server name global interface { interface-name | interface-type interface-num } inside host-address host-port [ no-reverse ]
nat server name [ vpn-instance vpn-instance-name1 ] global global-address [ global-address-end ] inside host-address [ host-address-end ] [ no-reverse ] [ route ]
nat server name protocol protocol-type global interface { interface-name | interface-type interface-num } global-port [ global-port-end ] inside host-address host-port [ host-port-end ] [ no-reverse ]
nat server name [ vpn-instance vpn-instance-name1 ] protocol protocol-type global global-address [ global-address-end ] global-port [ global-port-end ] inside host-address [ host-address-end ] host-port [ host-port-end ] [ no-reverse ] [ route ]` },
            { tipo: "lista", itens: [
              "<strong>Without a protocol</strong>: all external users reach the servers through the same public IP/interface.",
              "<strong>With a protocol</strong>: only that protocol's ports are translated (more secure); protocols with dynamic ports need <strong>NAT ALG</strong>.",
              "<code>no-reverse</code>: does not generate the reverse server mapping entry (by default both obverse and reverse are generated).",
              "<code>route</code>: delivers OPRs to prevent loops (not delivered by default).",
              "NAT Server's server mapping entries are <strong>persistent</strong> until the configuration is deleted."
            ]},
            { tipo: "codigo", titulo: "Example from the material: internal web server on port 8080 of IP 1.1.1.1", codigo:
`[R1] interface 10GE 0/0/2
[R1-10GE0/0/2] undo portswitch
[R1-10GE0/0/2] ip address 1.1.1.1 24
[R1-10GE0/0/2] nat enable
[R1-10GE0/0/2] quit
[R1] nat server policy_web protocol tcp global 1.1.1.1 8080 inside 192.168.1.1 www route
[R1] ip route-static 0.0.0.0 0.0.0.0 1.1.1.254
<R1> display session all verbose` },
            { tipo: "texto", html: "In the verification, NAT Server works if the session shows <strong>New DestAddr 192.168.1.1</strong> and <strong>New DestPort 80</strong> for access to 1.1.1.1:8080." },
            { tipo: "prova", itens: [
              "NAT Server is the type that lets the Internet start connections to internal servers.",
              "no-reverse and route: what each parameter does."
            ]}
          ]
        },
        {
          id: "bidirecional",
          titulo: "Bidirectional NAT",
          blocos: [
            { tipo: "texto", html: "<strong>Bidirectional NAT</strong> translates both the source and destination of the same packet. It is not a separate feature: it is the <strong>combination of source NAT and NAT Server</strong>. It is used when the destination has a fixed mapping and the source also needs translation — for example, an Internet user reaching an internal server with NAPT + NAT Server, or an internal user reaching an internal server through its public IP." },
            { tipo: "lista", ordenada: true, itens: [
              "On the request, translate the destination (IP and port) using the NAT Server's server mapping entry.",
              "Replace the source with an address from the source NAT pool (and a new port) and create the session.",
              "On the reply, use the session to translate back source, destination and ports."
            ]},
            { tipo: "prova", itens: [
              "Bidirectional NAT = source NAT + NAT Server.",
              "Summary: source NAT (No-PAT, NAPT, Easy IP) to go out; NAT Server to come in; bidirectional for both."
            ]}
          ]
        }
      ]
    },
//@pt:flashcards
    // Capítulo 15
    { id: "c15-f01", cap: "cap15", topico: "visao", frente: "Por que IPs privados não chegam à Internet?", verso: "Porque os roteadores dos provedores normalmente não têm rotas para as faixas privadas." },
    { id: "c15-f02", cap: "cap15", topico: "visao", frente: "Três limitações do NAT?", verso: "Esconde os IPs reais (troubleshooting e logs mais difíceis), consome CPU/memória e adiciona latência, e alguns protocolos (ex.: FTP) precisam de ALG." },
    { id: "c15-f03", cap: "cap15", topico: "visao", frente: "Três categorias de NAT?", verso: "NAT de origem (No-PAT, NAPT, Easy IP), NAT de destino (NAT Server) e NAT bidirecional." },
    { id: "c15-f04", cap: "cap15", topico: "visao", frente: "No fluxo do NAT, quando o destino e a origem são traduzidos?", verso: "Destino: na interface de entrada, antes da consulta de rota (server mapping). Origem: na interface de saída, depois da rota (política de NAT de origem)." },
    { id: "c15-f05", cap: "cap15", topico: "visao", frente: "Onde o NAT age?", verso: "Só em interfaces com nat enable, normalmente no dispositivo de saída (roteador ou firewall)." },
    { id: "c15-f06", cap: "cap15", topico: "origem", frente: "O que é NAT No-PAT?", verso: "Traduz só o endereço: cada IP privado recebe um IP público dedicado do pool, sem mudar portas." },
    { id: "c15-f07", cap: "cap15", topico: "origem", frente: "Vantagem do NAPT sobre o No-PAT?", verso: "Traduz IP e porta, permitindo que muitos IPs privados compartilhem um IP público: melhor aproveitamento dos IPs públicos." },
    { id: "c15-f08", cap: "cap15", topico: "origem", frente: "O que diferencia o Easy IP do NAPT?", verso: "O Easy IP usa o IP da interface de saída (WAN) e não precisa de pool; ideal quando o IP público vem por DHCP ou PPPoE." },
    { id: "c15-f09", cap: "cap15", topico: "origem", frente: "Faixa de portas usada na tradução do NAPT e do Easy IP?", verso: "2048 a 65535." },
    { id: "c15-f10", cap: "cap15", topico: "origem", frente: "Server mapping table x session table?", verso: "Server mapping: mapeamentos fixos (No-PAT e NAT Server). Session table: uma entrada por fluxo, mantém os mapeamentos dinâmicos do NAPT e do Easy IP." },
    { id: "c15-f11", cap: "cap15", topico: "origem", frente: "Como as regras de política de NAT são avaliadas?", verso: "De cima para baixo; vale a primeira que casar. Regras novas ou com ação alterada vão para o fim (rule move reordena)." },
    { id: "c15-f12", cap: "cap15", topico: "config-origem", frente: "Para que serve route enable no pool de NAT?", verso: "Gera OPRs (parecidas com rotas buraco negro) para os endereços do pool, evitando loop entre o dispositivo NAT e o roteador do provedor." },
    { id: "c15-f13", cap: "cap15", topico: "config-origem", frente: "Três ações possíveis numa regra de nat-policy?", verso: "action source-nat address-group (NAPT), action source-nat easy-ip (Easy IP) e action no-nat (não traduzir)." },
    { id: "c15-f14", cap: "cap15", topico: "config-origem", frente: "Como o NAPT separa sessões de ping se o ICMP não tem portas?", verso: "Pelo identificador ICMP (IcmpId), que funciona como uma porta." },
    { id: "c15-f15", cap: "cap15", topico: "config-origem", frente: "Como verificar o NAT de origem no AR5700?", verso: "display session all verbose: o New SrcAddr deve ser um endereço do pool." },
    { id: "c15-f16", cap: "cap15", topico: "destino", frente: "Qual tipo de NAT permite que a Internet acesse um servidor interno?", verso: "NAT Server (NAT de destino estático)." },
    { id: "c15-f17", cap: "cap15", topico: "destino", frente: "Parâmetros no-reverse e route do nat server?", verso: "no-reverse: não gera a entrada reverse do server mapping. route: entrega OPRs para evitar loops." },
    { id: "c15-f18", cap: "cap15", topico: "bidirecional", frente: "O que é NAT bidirecional?", verso: "A combinação de NAT de origem com NAT Server, traduzindo origem e destino do mesmo pacote." },
//@en:flashcards
    // Chapter 15
    { id: "c15-f01", cap: "cap15", topico: "visao", frente: "Why can't private IPs reach the Internet?", verso: "Because ISP routers normally have no routes to the private ranges." },
    { id: "c15-f02", cap: "cap15", topico: "visao", frente: "Three limitations of NAT?", verso: "It hides the real IPs (harder troubleshooting and logs), uses CPU/memory and adds latency, and some protocols (e.g. FTP) need ALG." },
    { id: "c15-f03", cap: "cap15", topico: "visao", frente: "Three categories of NAT?", verso: "Source NAT (No-PAT, NAPT, Easy IP), destination NAT (NAT Server) and bidirectional NAT." },
    { id: "c15-f04", cap: "cap15", topico: "visao", frente: "In the NAT flow, when are the destination and the source translated?", verso: "Destination: on the inbound interface, before the route lookup (server mapping). Source: on the outbound interface, after the route (source NAT policy)." },
    { id: "c15-f05", cap: "cap15", topico: "visao", frente: "Where does NAT act?", verso: "Only on interfaces with nat enable, usually on the egress device (router or firewall)." },
    { id: "c15-f06", cap: "cap15", topico: "origem", frente: "What is NAT No-PAT?", verso: "It translates only the address: each private IP gets a dedicated public IP from the pool, without changing ports." },
    { id: "c15-f07", cap: "cap15", topico: "origem", frente: "Advantage of NAPT over No-PAT?", verso: "It translates IP and port, letting many private IPs share one public IP: better use of public IPs." },
    { id: "c15-f08", cap: "cap15", topico: "origem", frente: "What sets Easy IP apart from NAPT?", verso: "Easy IP uses the IP of the outbound (WAN) interface and needs no pool; ideal when the public IP comes from DHCP or PPPoE." },
    { id: "c15-f09", cap: "cap15", topico: "origem", frente: "Port range used for NAPT and Easy IP translation?", verso: "2048 to 65535." },
    { id: "c15-f10", cap: "cap15", topico: "origem", frente: "Server mapping table vs. session table?", verso: "Server mapping: fixed mappings (No-PAT and NAT Server). Session table: one entry per flow, keeps the dynamic mappings of NAPT and Easy IP." },
    { id: "c15-f11", cap: "cap15", topico: "origem", frente: "How are NAT policy rules evaluated?", verso: "Top to bottom; the first match wins. New rules or rules with a changed action go to the end (rule move reorders them)." },
    { id: "c15-f12", cap: "cap15", topico: "config-origem", frente: "What is route enable in a NAT pool for?", verso: "It generates OPRs (similar to black hole routes) for the pool addresses, preventing a loop between the NAT device and the ISP router." },
    { id: "c15-f13", cap: "cap15", topico: "config-origem", frente: "Three possible actions in a nat-policy rule?", verso: "action source-nat address-group (NAPT), action source-nat easy-ip (Easy IP) and action no-nat (do not translate)." },
    { id: "c15-f14", cap: "cap15", topico: "config-origem", frente: "How does NAPT tell ping sessions apart if ICMP has no ports?", verso: "By the ICMP identifier (IcmpId), which works like a port." },
    { id: "c15-f15", cap: "cap15", topico: "config-origem", frente: "How do you verify source NAT on the AR5700?", verso: "display session all verbose: the New SrcAddr should be a pool address." },
    { id: "c15-f16", cap: "cap15", topico: "destino", frente: "Which NAT type lets the Internet reach an internal server?", verso: "NAT Server (static destination NAT)." },
    { id: "c15-f17", cap: "cap15", topico: "destino", frente: "The no-reverse and route parameters of nat server?", verso: "no-reverse: does not generate the reverse server mapping entry. route: delivers OPRs to prevent loops." },
    { id: "c15-f18", cap: "cap15", topico: "bidirecional", frente: "What is bidirectional NAT?", verso: "The combination of source NAT and NAT Server, translating source and destination of the same packet." },
//@pt:questoes
    // Capítulo 15
    { id: "c15-q01", cap: "cap15", topico: "destino", tipo: "unica", fonte: "Quiz do material (adaptada)",
      enunciado: "Qual tipo de NAT permite que usuários da Internet acessem servidores da intranet?",
      opcoes: ["NAPT", "Easy IP", "NAT Server", "NAT No-PAT"], correta: [2],
      explicacao: "Resposta do material: o NAT Server foi feito para permitir que usuários da Internet iniciem conexões para servidores internos. NAPT, Easy IP e No-PAT são NAT de origem, para sair." },
    { id: "c15-q02", cap: "cap15", topico: "origem", tipo: "unica", fonte: "Quiz do material (adaptada)",
      enunciado: "Qual é a vantagem do NAPT em relação ao NAT No-PAT?",
      opcoes: ["Não precisa de pool de endereços", "Traduz vários IPs privados em um único IP público, aproveitando melhor os IPs públicos", "Permite que a Internet inicie conexões para a intranet", "Não altera o cabeçalho IP"], correta: [1],
      explicacao: "Resposta do material: o NAPT traduz vários IPs privados em um IP público, melhorando o uso dos endereços públicos. Quem dispensa pool é o Easy IP." },
    { id: "c15-q03", cap: "cap15", topico: "origem", tipo: "unica", fonte: "Gerada a partir do material",
      enunciado: "A saída da empresa recebe o IP público por PPPoE e ele muda com frequência. Qual NAT de origem é o mais indicado?",
      opcoes: ["NAT No-PAT", "NAPT com pool fixo", "Easy IP", "NAT Server"], correta: [2],
      explicacao: "O Easy IP usa o endereço da interface de saída, então funciona mesmo quando o IP é obtido dinamicamente por DHCP ou PPPoE." },
    { id: "c15-q04", cap: "cap15", topico: "origem", tipo: "vf", fonte: "Gerada a partir do material",
      enunciado: "No NAT No-PAT, as portas de origem também são traduzidas.",
      correta: false,
      explicacao: "Falso. O No-PAT traduz só o endereço; cada IP privado usa um IP público dedicado e a porta não muda." },
    { id: "c15-q05", cap: "cap15", topico: "origem", tipo: "lacuna", fonte: "Gerada a partir do material",
      enunciado: "No NAPT e no Easy IP, as portas traduzidas são escolhidas na faixa de 2048 a ______.",
      correta: ["65535"],
      explicacao: "O material cita a faixa 2048–65535 para as portas traduzidas." },
    { id: "c15-q06", cap: "cap15", topico: "visao", tipo: "multipla", fonte: "Gerada a partir do material",
      enunciado: "Quais são limitações do NAT citadas no material?",
      opcoes: ["Dificulta o troubleshooting porque as pontas não veem os IPs reais", "Consome CPU e memória e adiciona latência", "Alguns protocolos, como FTP, precisam de ALG", "Impede o uso de endereços privados"], correta: [0, 1, 2],
      explicacao: "O NAT existe justamente para permitir o uso de endereços privados; as outras três são limitações citadas." },
    { id: "c15-q07", cap: "cap15", topico: "visao", tipo: "unica", fonte: "Gerada a partir do material",
      enunciado: "No fluxo de processamento do NAT, o que o dispositivo faz logo depois de verificar o server mapping na interface de entrada?",
      opcoes: ["Traduz o endereço de origem", "Procura uma rota para o pacote", "Descarta o pacote", "Cria uma regra de nat-policy"], correta: [1],
      explicacao: "Ordem: NAT de destino na entrada (server mapping) → consulta de rota → NAT de origem na saída (política) → envio." },
    { id: "c15-q08", cap: "cap15", topico: "config-origem", tipo: "unica", fonte: "Gerada a partir do material",
      enunciado: "Para que serve o comando <code>route enable</code> na visão do pool de NAT?",
      opcoes: ["Ativa o NAT na interface", "Gera OPRs para os endereços do pool e evita loops de roteamento", "Cria a rota padrão para o provedor", "Liga o modo NAPT"], correta: [1],
      explicacao: "As OPRs funcionam como rotas buraco negro: tráfego para endereços do pool sem sessão é descartado em vez de ficar em loop." },
    { id: "c15-q09", cap: "cap15", topico: "config-origem", tipo: "lacuna", fonte: "Gerada a partir do material",
      enunciado: "Na regra de nat-policy, a ação que faz Easy IP é <code>action source-nat ______</code>.",
      correta: ["easy-ip"],
      explicacao: "<code>action source-nat easy-ip</code>. Com <code>address-group</code> o resultado é NAPT; <code>no-nat</code> não traduz." },
    { id: "c15-q10", cap: "cap15", topico: "destino", tipo: "vf", fonte: "Gerada a partir do material",
      enunciado: "Sem o parâmetro <code>no-reverse</code>, o NAT Server gera entradas obverse e reverse na server mapping table.",
      correta: true,
      explicacao: "Verdadeiro. <code>no-reverse</code> serve justamente para não gerar a entrada reverse." },
    { id: "c15-q11", cap: "cap15", topico: "bidirecional", tipo: "unica", fonte: "Gerada a partir do material",
      enunciado: "O NAT bidirecional é implementado pela combinação de:",
      opcoes: ["NAPT e Easy IP", "NAT de origem e NAT Server", "No-PAT e ALG", "Duas políticas de NAT de destino"], correta: [1],
      explicacao: "Não é um recurso independente: combina NAT de origem e NAT Server, traduzindo origem e destino." },
//@en:questoes
    // Chapter 15
    { id: "c15-q01", cap: "cap15", topico: "destino", tipo: "unica", fonte: "Material quiz (adapted)",
      enunciado: "Which type of NAT lets Internet users access intranet servers?",
      opcoes: ["NAPT", "Easy IP", "NAT Server", "NAT No-PAT"], correta: [2],
      explicacao: "The material's answer: NAT Server is designed to let Internet users start connections to internal servers. NAPT, Easy IP and No-PAT are source NAT, for going out." },
    { id: "c15-q02", cap: "cap15", topico: "origem", tipo: "unica", fonte: "Material quiz (adapted)",
      enunciado: "What is the advantage of NAPT over NAT No-PAT?",
      opcoes: ["It needs no address pool", "It translates several private IPs into a single public IP, making better use of public IPs", "It lets the Internet start connections to the intranet", "It does not change the IP header"], correta: [1],
      explicacao: "The material's answer: NAPT translates several private IPs into one public IP, improving the use of public addresses. The one that needs no pool is Easy IP." },
    { id: "c15-q03", cap: "cap15", topico: "origem", tipo: "unica", fonte: "Generated from the material",
      enunciado: "The company egress gets its public IP through PPPoE and it changes often. Which source NAT fits best?",
      opcoes: ["NAT No-PAT", "NAPT with a fixed pool", "Easy IP", "NAT Server"], correta: [2],
      explicacao: "Easy IP uses the outbound interface address, so it works even when the IP is obtained dynamically through DHCP or PPPoE." },
    { id: "c15-q04", cap: "cap15", topico: "origem", tipo: "vf", fonte: "Generated from the material",
      enunciado: "With NAT No-PAT, source ports are also translated.",
      correta: false,
      explicacao: "False. No-PAT translates only the address; each private IP uses a dedicated public IP and the port does not change." },
    { id: "c15-q05", cap: "cap15", topico: "origem", tipo: "lacuna", fonte: "Generated from the material",
      enunciado: "With NAPT and Easy IP, translated ports are chosen from the range 2048 to ______.",
      correta: ["65535"],
      explicacao: "The material gives the range 2048–65535 for translated ports." },
    { id: "c15-q06", cap: "cap15", topico: "visao", tipo: "multipla", fonte: "Generated from the material",
      enunciado: "Which are NAT limitations mentioned in the material?",
      opcoes: ["It makes troubleshooting harder because the endpoints do not see the real IPs", "It consumes CPU and memory and adds latency", "Some protocols, such as FTP, need ALG", "It prevents the use of private addresses"], correta: [0, 1, 2],
      explicacao: "NAT exists precisely to allow private addresses; the other three are limitations mentioned." },
    { id: "c15-q07", cap: "cap15", topico: "visao", tipo: "unica", fonte: "Generated from the material",
      enunciado: "In the NAT processing flow, what does the device do right after checking the server mapping on the inbound interface?",
      opcoes: ["Translates the source address", "Looks up a route for the packet", "Discards the packet", "Creates a nat-policy rule"], correta: [1],
      explicacao: "Order: destination NAT on the inbound interface (server mapping) → route lookup → source NAT on the outbound interface (policy) → send." },
    { id: "c15-q08", cap: "cap15", topico: "config-origem", tipo: "unica", fonte: "Generated from the material",
      enunciado: "What is the <code>route enable</code> command in the NAT pool view for?",
      opcoes: ["It enables NAT on the interface", "It generates OPRs for the pool addresses and prevents routing loops", "It creates the default route to the ISP", "It turns on NAPT mode"], correta: [1],
      explicacao: "OPRs work like black hole routes: traffic to pool addresses with no session is discarded instead of looping." },
    { id: "c15-q09", cap: "cap15", topico: "config-origem", tipo: "lacuna", fonte: "Generated from the material",
      enunciado: "In a nat-policy rule, the action that performs Easy IP is <code>action source-nat ______</code>.",
      correta: ["easy-ip"],
      explicacao: "<code>action source-nat easy-ip</code>. With <code>address-group</code> the result is NAPT; <code>no-nat</code> does not translate." },
    { id: "c15-q10", cap: "cap15", topico: "destino", tipo: "vf", fonte: "Generated from the material",
      enunciado: "Without the <code>no-reverse</code> parameter, NAT Server generates both obverse and reverse entries in the server mapping table.",
      correta: true,
      explicacao: "True. <code>no-reverse</code> exists precisely to avoid generating the reverse entry." },
    { id: "c15-q11", cap: "cap15", topico: "bidirecional", tipo: "unica", fonte: "Generated from the material",
      enunciado: "Bidirectional NAT is implemented by combining:",
      opcoes: ["NAPT and Easy IP", "Source NAT and NAT Server", "No-PAT and ALG", "Two destination NAT policies"], correta: [1],
      explicacao: "It is not a standalone feature: it combines source NAT and NAT Server, translating source and destination." },
//@pt:glossario
    { termo: "NAPT", nome: "Network Address and Port Translation", definicao: "NAT de origem que traduz IP e porta (2048–65535) a partir de um pool; muitos hosts compartilham um IP público.", cap: "cap15" },
    { termo: "No-PAT", nome: "No-Port Address Translation", definicao: "NAT de origem que só traduz o endereço: cada IP privado recebe um IP público dedicado do pool.", cap: "cap15" },
    { termo: "Easy IP", nome: "Easy IP", definicao: "NAT de origem que traduz IP e porta usando o endereço da interface de saída, sem pool.", cap: "cap15" },
    { termo: "NAT Server", nome: "NAT Server", definicao: "NAT de destino estático: mapeia [IP público:porta] para [IP privado:porta], permitindo acesso da Internet a servidores internos.", cap: "cap15" },
    { termo: "ALG", nome: "Application Level Gateway", definicao: "Recurso do dispositivo NAT necessário para protocolos com portas dinâmicas, como o FTP.", cap: "cap15" },
    { termo: "OPR", nome: "Open Programming Route", definicao: "Rota parecida com buraco negro gerada para os endereços do pool (route enable) para evitar loops.", cap: "cap15" },
//@en:glossario
    { termo: "NAPT", nome: "Network Address and Port Translation", definicao: "Source NAT that translates IP and port (2048–65535) from a pool; many hosts share one public IP.", cap: "cap15" },
    { termo: "No-PAT", nome: "No-Port Address Translation", definicao: "Source NAT that translates only the address: each private IP gets a dedicated public IP from the pool.", cap: "cap15" },
    { termo: "Easy IP", nome: "Easy IP", definicao: "Source NAT that translates IP and port using the outbound interface address, with no pool.", cap: "cap15" },
    { termo: "NAT Server", nome: "NAT Server", definicao: "Static destination NAT: maps [public IP:port] to [private IP:port], allowing Internet access to internal servers.", cap: "cap15" },
    { termo: "ALG", nome: "Application Level Gateway", definicao: "NAT device feature needed for protocols with dynamic ports, such as FTP.", cap: "cap15" },
    { termo: "OPR", nome: "Open Programming Route", definicao: "Black hole–like route generated for the pool addresses (route enable) to prevent loops.", cap: "cap15" },
//@pt:comandos
    { tema: "NAT", cap: "cap15", itens: [
      { cmd: "nat enable", desc: "Habilita o NAT na interface (visão da interface)." },
      { cmd: "nat address-group addressgroup1", desc: "Cria o pool de NAT de origem." },
      { cmd: "section 1.1.1.10 1.1.1.15", desc: "Faixa de endereços do pool." },
      { cmd: "mode pat", desc: "Pool em modo NAPT (endereço + porta)." },
      { cmd: "route enable", desc: "Gera OPRs para os endereços do pool (evita loops)." },
      { cmd: "nat-policy", desc: "Entra na política de NAT." },
      { cmd: "rule name policy_nat1", desc: "Cria uma regra da política." },
      { cmd: "source-address 192.168.1.0 24", desc: "Condição: endereço de origem." },
      { cmd: "action source-nat address-group addressgroup1", desc: "Ação: NAPT com o pool." },
      { cmd: "action source-nat easy-ip", desc: "Ação: Easy IP (endereço da interface de saída)." },
      { cmd: "action no-nat", desc: "Ação: não traduzir." },
      { cmd: "nat server policy_web protocol tcp global 1.1.1.1 8080 inside 192.168.1.1 www route", desc: "NAT Server: 1.1.1.1:8080 → 192.168.1.1:80." },
      { cmd: "display session all verbose", desc: "Tabela de sessões com as informações de NAT." }
    ]},
//@en:comandos
    { tema: "NAT", cap: "cap15", itens: [
      { cmd: "nat enable", desc: "Enables NAT on the interface (interface view)." },
      { cmd: "nat address-group addressgroup1", desc: "Creates the source NAT pool." },
      { cmd: "section 1.1.1.10 1.1.1.15", desc: "Address range of the pool." },
      { cmd: "mode pat", desc: "Pool in NAPT mode (address + port)." },
      { cmd: "route enable", desc: "Generates OPRs for the pool addresses (prevents loops)." },
      { cmd: "nat-policy", desc: "Enters the NAT policy." },
      { cmd: "rule name policy_nat1", desc: "Creates a policy rule." },
      { cmd: "source-address 192.168.1.0 24", desc: "Condition: source address." },
      { cmd: "action source-nat address-group addressgroup1", desc: "Action: NAPT with the pool." },
      { cmd: "action source-nat easy-ip", desc: "Action: Easy IP (outbound interface address)." },
      { cmd: "action no-nat", desc: "Action: do not translate." },
      { cmd: "nat server policy_web protocol tcp global 1.1.1.1 8080 inside 192.168.1.1 www route", desc: "NAT Server: 1.1.1.1:8080 → 192.168.1.1:80." },
      { cmd: "display session all verbose", desc: "Session table with the NAT information." }
    ]},
//@pt:comparacoes
    { titulo: "No-PAT x NAPT x Easy IP x NAT Server", cap: "cap15", cabecalho: ["", "No-PAT", "NAPT", "Easy IP", "NAT Server"], linhas: [
      ["Traduz", "IP de origem", "IP e porta de origem", "IP e porta de origem", "IP (e porta) de destino"],
      ["Endereço público", "Pool (um IP por host)", "Pool compartilhado", "Interface de saída", "Mapeamento fixo"],
      ["Tabela usada", "Server mapping + sessão", "Sessão", "Sessão", "Server mapping + sessão"],
      ["Cenário", "Muitos IPs públicos", "Poucos IPs públicos", "IP público dinâmico (DHCP/PPPoE)", "Servidor interno para a Internet"]
    ]},
//@en:comparacoes
    { titulo: "No-PAT vs. NAPT vs. Easy IP vs. NAT Server", cap: "cap15", cabecalho: ["", "No-PAT", "NAPT", "Easy IP", "NAT Server"], linhas: [
      ["Translates", "Source IP", "Source IP and port", "Source IP and port", "Destination IP (and port)"],
      ["Public address", "Pool (one IP per host)", "Shared pool", "Outbound interface", "Fixed mapping"],
      ["Table used", "Server mapping + session", "Session", "Session", "Server mapping + session"],
      ["Scenario", "Plenty of public IPs", "Few public IPs", "Dynamic public IP (DHCP/PPPoE)", "Internal server for the Internet"]
    ]},
