//@pt:capitulos
    /* ============================== CAPÍTULO 20 ============================== */
    {
      id: "cap20",
      numero: 20,
      titulo: "Gerenciamento de dispositivos de rede",
      fonte: "HCIA-Datacom V2.0, curso “Network Device Management”",
      introducao: "Conceitos de gerenciamento de rede (NMS, agente, cinco funções), SNMP (MIB, versões, operações, configuração do SNMPv3), NETCONF (camadas, datastores, operações, Option 148), RESTCONF (métodos HTTP) e o iMaster NCE-Campus.",
      topicos: [
        {
          id: "conceitos",
          titulo: "Conceitos de gerenciamento de rede",
          blocos: [
            { tipo: "texto", html: "Gerenciar a rede é monitorar, testar, configurar, analisar, avaliar e controlar o hardware e o software da rede. A arquitetura típica tem o <strong>dispositivo gerenciador (NMS)</strong> — cliente na máquina do administrador e servidor numa máquina física ou virtual — e os <strong>dispositivos gerenciados (agentes)</strong>, como switches e roteadores, que conversam por um <strong>protocolo de gerenciamento</strong>." },
            { tipo: "tabela", titulo: "As cinco funções (ISO/IEC 7498-4)", cabecalho: ["Função", "O que faz"], linhas: [
              ["Configuração", "Configura os dispositivos para suportar os serviços"],
              ["Desempenho", "Coleta e mede métricas para otimizar a rede"],
              ["Falhas", "Detecta, isola e resolve falhas"],
              ["Segurança", "Impede acesso não autorizado e protege contra ataques"],
              ["Contabilização", "Mede o uso de recursos e seu custo"]
            ]},
            { tipo: "alerta", html: "O material cita a norma como “ISO/IEC <strong>7984</strong>-4”. O número correto da série do modelo OSI é <strong>7498</strong> (o próprio material usa ISO/IEC 7498-1 no capítulo 2); a tabela acima usa a forma correta." },
            { tipo: "tabela", titulo: "Ferramentas de gerenciamento", cabecalho: ["Configuração", "Monitoramento"], linhas: [
              ["CLI (Telnet/SSH)", "CLI (Telnet/SSH)"],
              ["Web (HTTP no servidor web do dispositivo)", "SNMP (Trap)"],
              ["SNMP (Set)", "NETCONF (Get)"],
              ["NETCONF (Edit)", "Telemetria (coleta remota rápida)"],
              ["RESTCONF (HTTP, interfaces RESTful)", "Syslog (logs)"]
            ]},
            { tipo: "texto", html: "CLI e web servem bem a redes pequenas (sem software extra, baixo custo), mas exigem conhecer os comandos de cada fabricante e não escalam para redes grandes e heterogêneas. O resumo do material também cita quatro modelos de gerenciamento: organização, informação, comunicação e funcional." },
            { tipo: "prova", itens: [
              "As cinco funções: configuração, desempenho, falhas, segurança e contabilização.",
              "NMS = gerenciador; agente = processo no dispositivo gerenciado."
            ]}
          ]
        },
        {
          id: "snmp",
          titulo: "SNMP",
          blocos: [
            { tipo: "texto", html: "O <strong>SNMP</strong> é o protocolo padrão de gerenciamento em redes TCP/IP: um NMS central gerencia elementos de vários tipos e fabricantes, abstraindo as diferenças. Roda sobre <strong>UDP</strong>, por isso é simples e amplamente suportado. O <strong>processo agente</strong> em cada dispositivo responde ao NMS e envia <strong>traps</strong> por conta própria." },
            { tipo: "definicoes", itens: [
              ["MIB", "Base de informações de gerenciamento: árvore de objetos (árvore de nomes) com OID, status, permissão de acesso e tipo de dado."],
              ["OID", "Identificador do objeto na árvore, ex.: 1.3.6.1.2 (mgmt)."],
              ["MIB pública / privada", "Pública: definida em RFCs. Privada: do fabricante, para funções próprias; a da Huawei é <strong>1.3.6.1.4.1.2011</strong>."]
            ]},
            { tipo: "tabela", titulo: "Versões", cabecalho: ["Versão", "Origem", "Características", "Uso indicado"], linhas: [
              ["SNMPv1", "RFC 1157 (1990)", "Autenticação por community string (fraca); poucos códigos de erro", "Redes pequenas, simples e estáveis"],
              ["SNMPv2c", "RFC 1901 (1996)", "Mais códigos de erro, tipos Counter32/Counter64, operações <strong>Get-Bulk</strong> e <strong>Inform</strong>; ainda sem segurança", "Redes médias e grandes sem exigência de segurança"],
              ["SNMPv3", "2002", "<strong>USM</strong> (autenticação e criptografia) e <strong>VACM</strong> (controle de acesso por visão)", "Recomendado para qualquer tamanho, sobretudo com segurança"]
            ]},
            { tipo: "tabela", titulo: "Operações", cabecalho: ["Operação", "Função"], linhas: [
              ["Get", "NMS lê valores da MIB do agente"],
              ["Get-Next", "Lê o próximo valor em ordem lexicográfica"],
              ["Set", "NMS altera valores (configuração)"],
              ["Response", "Resposta do agente às três anteriores"],
              ["Trap", "Agente avisa eventos ao NMS por conta própria (sem confirmação)"],
              ["Get-Bulk (v2c)", "Junta vários Get-Next numa só requisição"],
              ["Inform (v2c)", "Como o Trap, mas exige confirmação; sem resposta, retransmite"]
            ]},
            { tipo: "texto", html: "O SNMPv3 tem quatro modelos: processamento e controle de mensagens, processamento local (controle de acesso), <strong>USM</strong> (NMS e agente compartilham chaves) e <strong>VACM</strong>." },
            { tipo: "alerta", html: "O material atribui o SNMPv2 de 1996 de duas formas: num trecho à <strong>IETF</strong> (RFC 1901) e, na comparação com o NETCONF, à <strong>IAB</strong>. Para a prova, guarde: SNMPv2c = RFC 1901, 1996." },
            { tipo: "codigo", titulo: "Configuração do SNMPv3", codigo:
`[HUAWEI] snmp-agent
[HUAWEI] snmp-agent sys-info version v3
[HUAWEI] snmp-agent protocol source-interface { protocol-interface-type protocol-interface-number | protocol-interface-name }
[HUAWEI] snmp-agent mib-view type view-name oid-tree
[HUAWEI] snmp-agent group v3 group-name { authentication | privacy | noauthentication } [ read-view read-view | write-view write-view | notify-view notify-view ] * [ acl { acl-number | acl-name } ]
[HUAWEI] snmp-agent [ remote-engineid engine-Id ] usm-user v3 user-name [ group group-name | acl { acl-number | aclName } ] *
[HUAWEI] snmp-agent [ remote-engineid engine-Id ] usm-user v3 user-name authentication-mode authen-protocol [ localized-configuration ] cipher authKey
[HUAWEI] snmp-agent [ remote-engineid engine-Id ] usm-user v3 user-name privacy-mode privacy-protocol [ localized-configuration ] cipher privKey
[HUAWEI] snmp-agent target-host [ host-name host-name ] trap address udp-domain ip-address params securityname { security-name [ [ v1 | v2c | v3 [ authentication | privacy ] ]}
[HUAWEI] snmp-agent trap enable` },
            { tipo: "codigo", titulo: "Exemplo do material (S1, NMS 192.168.1.1)", codigo:
`[S1] snmp-agent
[S1] snmp-agent sys-info version v3
[S1] snmp-agent protocol source-interface vlanif10
[S1] snmp-agent mib-view included iso iso
[S1] snmp-agent group v3 admin privacy write-view iso notify-view iso read-view iso
[S1] snmp-agent usm-user v3 nms-admin group admin
[S1] snmp-agent usm-user v3 nms-admin authentication-mode sha2-256
[S1] snmp-agent usm-user v3 nms-admin privacy-mode aes128
[S1] snmp-agent target-host trap address udp-domain 192.168.1.1 params securityname nms-admin v3 privacy
[S1] snmp-agent trap enable` },
            { tipo: "lista", itens: [
              "<code>mib-view</code>: tipo <code>included</code> ou <code>excluded</code> da subárvore.",
              "<code>snmp-agent trap enable</code> só funciona junto com <code>snmp-agent target-host</code>."
            ]},
            { tipo: "prova", itens: [
              "Get-Bulk e Inform surgiram no SNMPv2c; USM e VACM no SNMPv3.",
              "Trap não é confirmado; Inform é.",
              "OID privado da Huawei: 1.3.6.1.4.1.2011."
            ]}
          ]
        },
        {
          id: "netconf",
          titulo: "NETCONF",
          blocos: [
            { tipo: "tabela", titulo: "Por que NETCONF além do SNMP", cabecalho: ["", "SNMP", "NETCONF"], linhas: [
              ["Configuração concorrente", "Sem mecanismo de bloqueio", "Tem <strong>lock</strong>"],
              ["Consulta", "Várias interações para ler uma tabela", "Lê a configuração inteira e filtra"],
              ["Escalabilidade", "Ruim", "Alta: camadas independentes e codificação <strong>XML</strong>"],
              ["Segurança", "Melhorias limitadas", "Usa protocolos de segurança existentes, sem se prender a um"]
            ]},
            { tipo: "tabela", titulo: "Quatro camadas", cabecalho: ["Camada", "Função"], linhas: [
              ["Content", "Dados de configuração e de estado; modelos como <strong>YANG</strong> e Schema"],
              ["Operations", "Operações básicas: &lt;get-config&gt;, &lt;edit-config&gt;..."],
              ["Messages", "RPC: pedido em &lt;rpc&gt;, resposta em &lt;rpc-reply&gt;; &lt;notification&gt;"],
              ["Secure Transport", "SSH (o usado pela Huawei), BEEP, SOAP, TLS"]
            ]},
            { tipo: "lista", titulo: "Interação", ordenada: true, itens: [
              "Conexão SSH entre NMS (cliente NETCONF) e dispositivo (servidor NETCONF).",
              "Troca de <strong>Hello</strong> com as capacidades suportadas.",
              "Pedidos de operação e respostas.",
              "Pedido e resposta para fechar a sessão."
            ]},
            { tipo: "tabela", titulo: "Datastores", cabecalho: ["Datastore", "Descrição"], linhas: [
              ["&lt;running/&gt;", "Configuração em vigor; mudanças valem na hora. <strong>Único obrigatório</strong>"],
              ["&lt;candidate/&gt;", "Configuração candidata; só vale depois de ser confirmada (commit) no &lt;running/&gt;"],
              ["&lt;startup/&gt;", "Configuração do próximo boot; só pode ser substituída inteira (&lt;copy-config&gt;). No boot, é copiada para o &lt;running/&gt;"]
            ]},
            { tipo: "tabela", titulo: "Operações", cabecalho: ["Operação", "Função"], linhas: [
              ["&lt;get-config&gt;", "Lê configuração de running, candidate ou startup"],
              ["&lt;get&gt;", "Lê configuração em vigor ou estado do &lt;running/&gt;"],
              ["&lt;edit-config&gt;", "Cria, altera ou apaga dados em running ou candidate"],
              ["&lt;copy-config&gt;", "Substitui o datastore de destino pelo de origem"],
              ["&lt;delete-config&gt;", "Apaga um datastore (não vale para o running)"],
              ["&lt;lock&gt; / &lt;unlock&gt;", "Bloqueia para uso exclusivo / libera só o próprio bloqueio"],
              ["&lt;close-session&gt; / &lt;kill-session&gt;", "Fecha a sessão / força o fechamento (só administrador)"]
            ]},
            { tipo: "codigo", titulo: "Configuração do NETCONF", codigo:
`[HUAWEI] snetconf server enable
[HUAWEI] protocol inbound ssh port 830
[HUAWEI] netconf
[HUAWEI-netconf] callhome callhome-name
[HUAWEI-Netconf-callhome-name] endpoint endpoint-name
[HUAWEI-Netconf-callhome-name-endpoint-name] peer-ip ip-address port port-number` },
            { tipo: "lista", itens: [
              "Com os dois primeiros comandos, o cliente conecta pela porta <strong>22 e pela 830</strong>.",
              "<strong>Callhome</strong> (registro proativo): o dispositivo abre a conexão NETCONF com o NMS ao ficar online; útil quando o NMS não descobre dispositivos sozinho.",
              "Outra forma: VLAN de gerenciamento + DHCP com a <strong>Option 148</strong>, que leva a ativação do NETCONF e o IP/URL e porta do iMaster NCE-Campus."
            ]},
            { tipo: "codigo", titulo: "Exemplo do material: núcleo por CLI, acesso por DHCP (Option 148)", codigo:
`[Core] snetconf server enable
[Core] netconf
[Core-netconf] callhome NCE-Campus
[Core-netconf-callhome-NCE-Campus] endpoint Campus01
[Core-netconf-callhome-NCE-Campus-endpoint-Campus01] peer-ip 192.168.1.1 port 10020
[Core] dhcp enable
[Core] ip pool pool1
[Core-ip-pool-pool1] gateway-list 10.1.2.1
[Core-ip-pool-pool1] network 10.1.2.0 mask 255.255.255.0
[Core-ip-pool-pool1] option 148 ascii agilemanage-mode=ip;agilemanage-domain=192.168.1.1;agilemanage-port=10020
[Core] vlan batch 10
[Core] interface ge 1/0/3
[Core-GE1/0/3] port link-type trunk
[Core-GE1/0/3] port trunk allow-pass vlan 10
[Core] interface vlanif 10
[Core-Vlanif10] ip address 10.1.2.1 24
[Core-Vlanif10] dhcp select global` },
            { tipo: "texto", html: "Na Option 148: <code>agilemanage-mode</code> = ip ou domain; <code>agilemanage-domain</code> = IP ou URL do NCE (vários separados por &amp;); <code>agilemanage-port</code> = porta." },
            { tipo: "prova", itens: [
              "&lt;running/&gt; é o único datastore obrigatório.",
              "NETCONF na Huawei usa SSH; portas 22 e 830.",
              "Option 148 leva o endereço do iMaster NCE-Campus."
            ]}
          ]
        },
        {
          id: "restconf",
          titulo: "RESTCONF",
          blocos: [
            { tipo: "texto", html: "O <strong>RESTCONF</strong> junta os conceitos do NETCONF ao <strong>HTTP</strong>: oferece criar, ler, alterar e apagar dados do dispositivo com métodos HTTP, em estilo RESTful, para aplicações web. Cliente e servidor conversam por requisição/resposta em <strong>XML ou JSON</strong>, numa sessão segura orientada a conexão." },
            { tipo: "tabela", titulo: "NETCONF x RESTCONF", cabecalho: ["", "NETCONF", "RESTCONF"], linhas: [
              ["Transporte", "Preferencialmente SSH", "HTTP"],
              ["Formato", "XML", "XML ou JSON"],
              ["Datastores", "Vários (running, candidate, startup) e rollback", "Só o &lt;running/&gt;"],
              ["Efeito", "Commit em duas fases", "Imediato, sem commit em duas fases"],
              ["Complexidade", "Maior", "Menor"]
            ]},
            { tipo: "tabela", titulo: "Métodos RESTCONF e equivalentes NETCONF", cabecalho: ["RESTCONF", "Função", "NETCONF"], linhas: [
              ["OPTIONS", "Pergunta quais métodos o servidor suporta", "—"],
              ["HEAD", "Verifica se os dados existem", "&lt;get-config&gt;, &lt;get&gt;"],
              ["GET", "Lê configuração ou estado", "&lt;get-config&gt;, &lt;get&gt;"],
              ["POST", "Cria configuração ou chama uma RPC", "&lt;edit-config&gt; (create) ou RPC"],
              ["PUT", "Atualiza ou substitui", "&lt;edit-config&gt; (replace)"],
              ["PATCH", "Modifica", "&lt;edit-config&gt; (merge)"],
              ["DELETE", "Apaga", "&lt;edit-config&gt; (delete)"]
            ]},
            { tipo: "codigo", titulo: "Configuração do RESTCONF (HTTP)", codigo:
`[HUAWEI] http
[HUAWEI-http] service restconf
[HUAWEI-http-restconf] server enable
[HUAWEI-http-restconf] server-source { interface-name | interface-type interface-number }` },
            { tipo: "codigo", titulo: "Exemplo do material", codigo:
`[HUAWEI] http
[HUAWEI-http] service restconf
[HUAWEI-http-service-restconf] server enable
[HUAWEI-http-service-restconf] server-source vlanif20
[HUAWEI-http-service-restconf] quit
[HUAWEI-http] quit` },
            { tipo: "alerta", html: "O prompt muda entre a sintaxe (<code>[HUAWEI-http-restconf]</code>) e o exemplo (<code>[HUAWEI-http-service-restconf]</code>) do material; os comandos são os mesmos. O cliente HTTP mais usado é o Postman; o HTTPS e o usuário AAA não são detalhados no material." },
            { tipo: "prova", itens: [
              "RESTCONF só trabalha no &lt;running/&gt;: a afirmação “NETCONF e RESTCONF alteram o &lt;candidate/&gt;” é falsa.",
              "Associar métodos HTTP às operações."
            ]}
          ]
        },
        {
          id: "nce",
          titulo: "iMaster NCE",
          blocos: [
            { tipo: "texto", html: "O <strong>iMaster NCE</strong> é o “cérebro” das redes em nuvem: junta gerenciamento, controle de serviço e análise (automação + inteligência), com plataforma em nuvem, APIs REST abertas e suporte a vários domínios, camadas e fabricantes. O <strong>iMaster NCE-Campus</strong> é a plataforma de configuração e gerência da solução de campus da Huawei e gerencia dispositivos por <strong>SNMP, NETCONF, HTTP e SSH</strong>." },
            { tipo: "lista", titulo: "Características do iMaster NCE-Campus", itens: [
              "<strong>Simplificado</strong>: planejamento com WLAN Planner, implantação plug-and-play com <strong>ZTP</strong> (zero-touch provisioning), provisionamento automático e O&amp;M com topologia e mapa GIS.",
              "<strong>Elástico</strong>: expansão sob demanda, multitenant, gestão própria ou por MSP.",
              "<strong>Aberto</strong>: dados de rede e APIs northbound padrão para aplicações de terceiros."
            ]},
            { tipo: "prova", itens: [
              "Protocolos southbound do NCE-Campus: SNMP, NETCONF, HTTP, SSH."
            ]}
          ]
        }
      ]
    },
//@en:capitulos
    /* ============================== CHAPTER 20 ============================== */
    {
      id: "cap20",
      numero: 20,
      titulo: "Network device management",
      fonte: "HCIA-Datacom V2.0, course “Network Device Management”",
      introducao: "Network management concepts (NMS, agent, five functions), SNMP (MIB, versions, operations, SNMPv3 configuration), NETCONF (layers, datastores, operations, Option 148), RESTCONF (HTTP methods) and iMaster NCE-Campus.",
      topicos: [
        {
          id: "conceitos",
          titulo: "Network management concepts",
          blocos: [
            { tipo: "texto", html: "Managing a network means monitoring, testing, configuring, analyzing, evaluating and controlling its hardware and software. The typical architecture has the <strong>managing device (NMS)</strong> — a client on the administrator's computer and a server on a physical or virtual machine — and the <strong>managed devices (agents)</strong>, such as switches and routers, which talk through a <strong>network management protocol</strong>." },
            { tipo: "tabela", titulo: "The five functions (ISO/IEC 7498-4)", cabecalho: ["Function", "What it does"], linhas: [
              ["Configuration", "Configures devices to support services"],
              ["Performance", "Collects and measures metrics to optimize the network"],
              ["Fault", "Detects, isolates and resolves faults"],
              ["Security", "Prevents unauthorized access and protects against attacks"],
              ["Accounting", "Measures resource usage and its cost"]
            ]},
            { tipo: "alerta", html: "The material cites the standard as “ISO/IEC <strong>7984</strong>-4”. The correct number of the OSI model series is <strong>7498</strong> (the material itself uses ISO/IEC 7498-1 in chapter 2); the table above uses the correct form." },
            { tipo: "tabela", titulo: "Management tools", cabecalho: ["Configuration", "Monitoring"], linhas: [
              ["CLI (Telnet/SSH)", "CLI (Telnet/SSH)"],
              ["Web (HTTP on the device's web server)", "SNMP (Trap)"],
              ["SNMP (Set)", "NETCONF (Get)"],
              ["NETCONF (Edit)", "Telemetry (fast remote collection)"],
              ["RESTCONF (HTTP, RESTful interfaces)", "Syslog (logs)"]
            ]},
            { tipo: "texto", html: "CLI and web suit small networks (no extra software, low cost), but require knowing each vendor's commands and do not scale to large, heterogeneous networks. The material's summary also mentions four network management models: organization, information, communication and functional." },
            { tipo: "prova", itens: [
              "The five functions: configuration, performance, fault, security and accounting.",
              "NMS = manager; agent = process on the managed device."
            ]}
          ]
        },
        {
          id: "snmp",
          titulo: "SNMP",
          blocos: [
            { tipo: "texto", html: "<strong>SNMP</strong> is the standard management protocol on TCP/IP networks: a central NMS manages elements of many types and vendors, abstracting their differences. It runs over <strong>UDP</strong>, so it is simple and widely supported. The <strong>agent process</strong> on each device answers the NMS and sends <strong>traps</strong> on its own." },
            { tipo: "definicoes", itens: [
              ["MIB", "Management information base: a tree of objects (object naming tree) with OID, status, access permission and data type."],
              ["OID", "The object's identifier in the tree, e.g. 1.3.6.1.2 (mgmt)."],
              ["Public / private MIB", "Public: defined in RFCs. Private: the vendor's, for its own functions; Huawei's is <strong>1.3.6.1.4.1.2011</strong>."]
            ]},
            { tipo: "tabela", titulo: "Versions", cabecalho: ["Version", "Origin", "Characteristics", "Recommended use"], linhas: [
              ["SNMPv1", "RFC 1157 (1990)", "Community string authentication (weak); few error codes", "Small, simple, stable networks"],
              ["SNMPv2c", "RFC 1901 (1996)", "More error codes, Counter32/Counter64 types, <strong>Get-Bulk</strong> and <strong>Inform</strong> operations; still no security", "Medium and large networks with no security requirement"],
              ["SNMPv3", "2002", "<strong>USM</strong> (authentication and encryption) and <strong>VACM</strong> (view-based access control)", "Recommended for any size, especially when security matters"]
            ]},
            { tipo: "tabela", titulo: "Operations", cabecalho: ["Operation", "Function"], linhas: [
              ["Get", "The NMS reads values from the agent's MIB"],
              ["Get-Next", "Reads the next value in lexicographical order"],
              ["Set", "The NMS changes values (configuration)"],
              ["Response", "The agent's reply to the three above"],
              ["Trap", "The agent reports events to the NMS on its own (no acknowledgment)"],
              ["Get-Bulk (v2c)", "Combines several Get-Next operations into one request"],
              ["Inform (v2c)", "Like Trap, but requires acknowledgment; with no reply, it retransmits"]
            ]},
            { tipo: "texto", html: "SNMPv3 has four models: message processing and control, local processing (access control), <strong>USM</strong> (NMS and agent share keys) and <strong>VACM</strong>." },
            { tipo: "alerta", html: "The material attributes the 1996 SNMPv2 in two ways: in one passage to the <strong>IETF</strong> (RFC 1901) and, in the comparison with NETCONF, to the <strong>IAB</strong>. For the exam, remember: SNMPv2c = RFC 1901, 1996." },
            { tipo: "codigo", titulo: "SNMPv3 configuration", codigo:
`[HUAWEI] snmp-agent
[HUAWEI] snmp-agent sys-info version v3
[HUAWEI] snmp-agent protocol source-interface { protocol-interface-type protocol-interface-number | protocol-interface-name }
[HUAWEI] snmp-agent mib-view type view-name oid-tree
[HUAWEI] snmp-agent group v3 group-name { authentication | privacy | noauthentication } [ read-view read-view | write-view write-view | notify-view notify-view ] * [ acl { acl-number | acl-name } ]
[HUAWEI] snmp-agent [ remote-engineid engine-Id ] usm-user v3 user-name [ group group-name | acl { acl-number | aclName } ] *
[HUAWEI] snmp-agent [ remote-engineid engine-Id ] usm-user v3 user-name authentication-mode authen-protocol [ localized-configuration ] cipher authKey
[HUAWEI] snmp-agent [ remote-engineid engine-Id ] usm-user v3 user-name privacy-mode privacy-protocol [ localized-configuration ] cipher privKey
[HUAWEI] snmp-agent target-host [ host-name host-name ] trap address udp-domain ip-address params securityname { security-name [ [ v1 | v2c | v3 [ authentication | privacy ] ]}
[HUAWEI] snmp-agent trap enable` },
            { tipo: "codigo", titulo: "Example from the material (S1, NMS 192.168.1.1)", codigo:
`[S1] snmp-agent
[S1] snmp-agent sys-info version v3
[S1] snmp-agent protocol source-interface vlanif10
[S1] snmp-agent mib-view included iso iso
[S1] snmp-agent group v3 admin privacy write-view iso notify-view iso read-view iso
[S1] snmp-agent usm-user v3 nms-admin group admin
[S1] snmp-agent usm-user v3 nms-admin authentication-mode sha2-256
[S1] snmp-agent usm-user v3 nms-admin privacy-mode aes128
[S1] snmp-agent target-host trap address udp-domain 192.168.1.1 params securityname nms-admin v3 privacy
[S1] snmp-agent trap enable` },
            { tipo: "lista", itens: [
              "<code>mib-view</code>: type <code>included</code> or <code>excluded</code> for the subtree.",
              "<code>snmp-agent trap enable</code> only works together with <code>snmp-agent target-host</code>."
            ]},
            { tipo: "prova", itens: [
              "Get-Bulk and Inform appeared in SNMPv2c; USM and VACM in SNMPv3.",
              "Trap is not acknowledged; Inform is.",
              "Huawei's private OID: 1.3.6.1.4.1.2011."
            ]}
          ]
        },
        {
          id: "netconf",
          titulo: "NETCONF",
          blocos: [
            { tipo: "tabela", titulo: "Why NETCONF on top of SNMP", cabecalho: ["", "SNMP", "NETCONF"], linhas: [
              ["Concurrent configuration", "No locking mechanism", "Has <strong>lock</strong>"],
              ["Query", "Several interactions to read a table", "Reads the whole configuration and filters"],
              ["Scalability", "Poor", "High: independent layers and <strong>XML</strong> encoding"],
              ["Security", "Limited improvements", "Uses existing security protocols, without being tied to one"]
            ]},
            { tipo: "tabela", titulo: "Four layers", cabecalho: ["Layer", "Function"], linhas: [
              ["Content", "Configuration and state data; models such as <strong>YANG</strong> and Schema"],
              ["Operations", "Basic operations: &lt;get-config&gt;, &lt;edit-config&gt;..."],
              ["Messages", "RPC: request in &lt;rpc&gt;, reply in &lt;rpc-reply&gt;; &lt;notification&gt;"],
              ["Secure Transport", "SSH (used by Huawei), BEEP, SOAP, TLS"]
            ]},
            { tipo: "lista", titulo: "Interaction", ordenada: true, itens: [
              "SSH connection between the NMS (NETCONF client) and the device (NETCONF server).",
              "Exchange of <strong>Hello</strong> messages with the supported capabilities.",
              "Operation requests and replies.",
              "Request and reply to close the session."
            ]},
            { tipo: "tabela", titulo: "Datastores", cabecalho: ["Datastore", "Description"], linhas: [
              ["&lt;running/&gt;", "Configuration in effect; changes apply immediately. <strong>The only mandatory one</strong>"],
              ["&lt;candidate/&gt;", "Candidate configuration; only takes effect after being committed to &lt;running/&gt;"],
              ["&lt;startup/&gt;", "Next-startup configuration; can only be replaced as a whole (&lt;copy-config&gt;). At boot, it is copied into &lt;running/&gt;"]
            ]},
            { tipo: "tabela", titulo: "Operations", cabecalho: ["Operation", "Function"], linhas: [
              ["&lt;get-config&gt;", "Reads configuration from running, candidate or startup"],
              ["&lt;get&gt;", "Reads in-effect configuration or state from &lt;running/&gt;"],
              ["&lt;edit-config&gt;", "Creates, changes or deletes data in running or candidate"],
              ["&lt;copy-config&gt;", "Replaces the target datastore with the source"],
              ["&lt;delete-config&gt;", "Deletes a datastore (not applicable to running)"],
              ["&lt;lock&gt; / &lt;unlock&gt;", "Locks for exclusive use / releases only one's own lock"],
              ["&lt;close-session&gt; / &lt;kill-session&gt;", "Closes the session / forces it closed (administrator only)"]
            ]},
            { tipo: "codigo", titulo: "NETCONF configuration", codigo:
`[HUAWEI] snetconf server enable
[HUAWEI] protocol inbound ssh port 830
[HUAWEI] netconf
[HUAWEI-netconf] callhome callhome-name
[HUAWEI-Netconf-callhome-name] endpoint endpoint-name
[HUAWEI-Netconf-callhome-name-endpoint-name] peer-ip ip-address port port-number` },
            { tipo: "lista", itens: [
              "With the first two commands, the client connects on ports <strong>22 and 830</strong>.",
              "<strong>Callhome</strong> (proactive registration): the device opens the NETCONF connection to the NMS when it comes online; useful when the NMS cannot discover devices by itself.",
              "Another way: management VLAN + DHCP with <strong>Option 148</strong>, which carries NETCONF activation and the IP/URL and port of iMaster NCE-Campus."
            ]},
            { tipo: "codigo", titulo: "Example from the material: core via CLI, access via DHCP (Option 148)", codigo:
`[Core] snetconf server enable
[Core] netconf
[Core-netconf] callhome NCE-Campus
[Core-netconf-callhome-NCE-Campus] endpoint Campus01
[Core-netconf-callhome-NCE-Campus-endpoint-Campus01] peer-ip 192.168.1.1 port 10020
[Core] dhcp enable
[Core] ip pool pool1
[Core-ip-pool-pool1] gateway-list 10.1.2.1
[Core-ip-pool-pool1] network 10.1.2.0 mask 255.255.255.0
[Core-ip-pool-pool1] option 148 ascii agilemanage-mode=ip;agilemanage-domain=192.168.1.1;agilemanage-port=10020
[Core] vlan batch 10
[Core] interface ge 1/0/3
[Core-GE1/0/3] port link-type trunk
[Core-GE1/0/3] port trunk allow-pass vlan 10
[Core] interface vlanif 10
[Core-Vlanif10] ip address 10.1.2.1 24
[Core-Vlanif10] dhcp select global` },
            { tipo: "texto", html: "In Option 148: <code>agilemanage-mode</code> = ip or domain; <code>agilemanage-domain</code> = the NCE's IP or URL (several separated by &amp;); <code>agilemanage-port</code> = port." },
            { tipo: "prova", itens: [
              "&lt;running/&gt; is the only mandatory datastore.",
              "NETCONF on Huawei uses SSH; ports 22 and 830.",
              "Option 148 carries the iMaster NCE-Campus address."
            ]}
          ]
        },
        {
          id: "restconf",
          titulo: "RESTCONF",
          blocos: [
            { tipo: "texto", html: "<strong>RESTCONF</strong> combines NETCONF concepts with <strong>HTTP</strong>: it offers create, read, update and delete on device data through HTTP methods, in RESTful style, for web applications. Client and server talk by request/response in <strong>XML or JSON</strong>, over a secure connection-oriented session." },
            { tipo: "tabela", titulo: "NETCONF vs. RESTCONF", cabecalho: ["", "NETCONF", "RESTCONF"], linhas: [
              ["Transport", "Preferably SSH", "HTTP"],
              ["Format", "XML", "XML or JSON"],
              ["Datastores", "Several (running, candidate, startup) and rollback", "Only &lt;running/&gt;"],
              ["Effect", "Two-phase commit", "Immediate, no two-phase commit"],
              ["Complexity", "Higher", "Lower"]
            ]},
            { tipo: "tabela", titulo: "RESTCONF methods and NETCONF equivalents", cabecalho: ["RESTCONF", "Function", "NETCONF"], linhas: [
              ["OPTIONS", "Asks which methods the server supports", "—"],
              ["HEAD", "Checks whether the data exists", "&lt;get-config&gt;, &lt;get&gt;"],
              ["GET", "Reads configuration or state", "&lt;get-config&gt;, &lt;get&gt;"],
              ["POST", "Creates configuration or invokes an RPC", "&lt;edit-config&gt; (create) or RPC"],
              ["PUT", "Updates or replaces", "&lt;edit-config&gt; (replace)"],
              ["PATCH", "Modifies", "&lt;edit-config&gt; (merge)"],
              ["DELETE", "Deletes", "&lt;edit-config&gt; (delete)"]
            ]},
            { tipo: "codigo", titulo: "RESTCONF configuration (HTTP)", codigo:
`[HUAWEI] http
[HUAWEI-http] service restconf
[HUAWEI-http-restconf] server enable
[HUAWEI-http-restconf] server-source { interface-name | interface-type interface-number }` },
            { tipo: "codigo", titulo: "Example from the material", codigo:
`[HUAWEI] http
[HUAWEI-http] service restconf
[HUAWEI-http-service-restconf] server enable
[HUAWEI-http-service-restconf] server-source vlanif20
[HUAWEI-http-service-restconf] quit
[HUAWEI-http] quit` },
            { tipo: "alerta", html: "The prompt changes between the material's syntax (<code>[HUAWEI-http-restconf]</code>) and its example (<code>[HUAWEI-http-service-restconf]</code>); the commands are the same. The most used HTTP client is Postman; HTTPS and the AAA user are not detailed in the material." },
            { tipo: "prova", itens: [
              "RESTCONF only works on &lt;running/&gt;: the statement “NETCONF and RESTCONF both change &lt;candidate/&gt;” is false.",
              "Match HTTP methods to operations."
            ]}
          ]
        },
        {
          id: "nce",
          titulo: "iMaster NCE",
          blocos: [
            { tipo: "texto", html: "<strong>iMaster NCE</strong> is the “brain” of cloud-based networks: it combines management, service control and analysis (automation + intelligence), with a cloud platform, open REST APIs and support for multiple domains, layers and vendors. <strong>iMaster NCE-Campus</strong> is the configuration and management platform of Huawei's campus solution and manages devices through <strong>SNMP, NETCONF, HTTP and SSH</strong>." },
            { tipo: "lista", titulo: "iMaster NCE-Campus characteristics", itens: [
              "<strong>Simplified</strong>: planning with WLAN Planner, plug-and-play deployment with <strong>ZTP</strong> (zero-touch provisioning), automatic provisioning and O&amp;M with topology and GIS map.",
              "<strong>Elastic</strong>: on-demand expansion, multi-tenant, self-managed or through an MSP.",
              "<strong>Open</strong>: network data and standard northbound APIs for third-party applications."
            ]},
            { tipo: "prova", itens: [
              "NCE-Campus southbound protocols: SNMP, NETCONF, HTTP, SSH."
            ]}
          ]
        }
      ]
    },
//@pt:flashcards
    // Capítulo 20
    { id: "c20-f01", cap: "cap20", topico: "conceitos", frente: "Cinco funções do gerenciamento de rede?", verso: "Configuração, desempenho, falhas, segurança e contabilização." },
    { id: "c20-f02", cap: "cap20", topico: "conceitos", frente: "Dois componentes da arquitetura de gerenciamento?", verso: "Dispositivo gerenciador (NMS, cliente/servidor) e dispositivo gerenciado (agente)." },
    { id: "c20-f03", cap: "cap20", topico: "conceitos", frente: "Ferramentas de monitoramento citadas no material?", verso: "CLI, SNMP (Trap), NETCONF (Get), telemetria e Syslog." },
    { id: "c20-f04", cap: "cap20", topico: "snmp", frente: "Sobre qual transporte o SNMP roda?", verso: "UDP." },
    { id: "c20-f05", cap: "cap20", topico: "snmp", frente: "O que é a MIB?", verso: "Base de informações de gerenciamento: árvore de objetos com OID, status, permissão e tipo de dado." },
    { id: "c20-f06", cap: "cap20", topico: "snmp", frente: "OID da MIB privada da Huawei?", verso: "1.3.6.1.4.1.2011." },
    { id: "c20-f07", cap: "cap20", topico: "snmp", frente: "Cinco operações do SNMPv1?", verso: "Get, Get-Next, Set, Response e Trap." },
    { id: "c20-f08", cap: "cap20", topico: "snmp", frente: "Operações novas do SNMPv2c?", verso: "Get-Bulk (vários Get-Next numa requisição) e Inform (trap com confirmação)." },
    { id: "c20-f09", cap: "cap20", topico: "snmp", frente: "O que USM e VACM fazem no SNMPv3?", verso: "USM: autenticação e criptografia (chaves compartilhadas). VACM: controle de acesso por visão." },
    { id: "c20-f10", cap: "cap20", topico: "snmp", frente: "Trap x Inform?", verso: "Trap não é confirmado. Inform exige resposta do NMS e é retransmitido até receber confirmação ou atingir o limite." },
    { id: "c20-f11", cap: "cap20", topico: "netconf", frente: "Quatro camadas do NETCONF?", verso: "Content (YANG), Operations, Messages (RPC) e Secure Transport (SSH na Huawei)." },
    { id: "c20-f12", cap: "cap20", topico: "netconf", frente: "Três datastores do NETCONF e qual é obrigatório?", verso: "running (obrigatório), candidate e startup." },
    { id: "c20-f13", cap: "cap20", topico: "netconf", frente: "Diferença entre <get-config> e <get>?", verso: "<get-config> lê configuração de running, candidate ou startup. <get> lê configuração em vigor ou estado do running." },
    { id: "c20-f14", cap: "cap20", topico: "netconf", frente: "Comandos que habilitam o NETCONF e portas?", verso: "snetconf server enable e protocol inbound ssh port 830; o cliente usa as portas 22 e 830." },
    { id: "c20-f15", cap: "cap20", topico: "netconf", frente: "Para que serve a DHCP Option 148?", verso: "Leva a ativação do NETCONF e o IP/URL e porta do iMaster NCE-Campus para o dispositivo se registrar." },
    { id: "c20-f16", cap: "cap20", topico: "restconf", frente: "NETCONF x RESTCONF (transporte, formato, datastore)?", verso: "NETCONF: SSH, XML, vários datastores e commit em duas fases. RESTCONF: HTTP, XML ou JSON, só running, efeito imediato." },
    { id: "c20-f17", cap: "cap20", topico: "restconf", frente: "Métodos PUT, PATCH e DELETE do RESTCONF?", verso: "PUT substitui (replace), PATCH modifica (merge), DELETE apaga." },
    { id: "c20-f18", cap: "cap20", topico: "restconf", frente: "Comandos para habilitar o RESTCONF por HTTP?", verso: "http; service restconf; server enable; server-source vlanif20." },
    { id: "c20-f19", cap: "cap20", topico: "nce", frente: "Protocolos com que o iMaster NCE-Campus gerencia dispositivos?", verso: "SNMP, NETCONF, HTTP e SSH." },
//@en:flashcards
    // Chapter 20
    { id: "c20-f01", cap: "cap20", topico: "conceitos", frente: "Five functions of network management?", verso: "Configuration, performance, fault, security and accounting." },
    { id: "c20-f02", cap: "cap20", topico: "conceitos", frente: "Two components of the management architecture?", verso: "Managing device (NMS, client/server) and managed device (agent)." },
    { id: "c20-f03", cap: "cap20", topico: "conceitos", frente: "Monitoring tools mentioned in the material?", verso: "CLI, SNMP (Trap), NETCONF (Get), telemetry and Syslog." },
    { id: "c20-f04", cap: "cap20", topico: "snmp", frente: "Which transport does SNMP run over?", verso: "UDP." },
    { id: "c20-f05", cap: "cap20", topico: "snmp", frente: "What is the MIB?", verso: "Management information base: a tree of objects with OID, status, permission and data type." },
    { id: "c20-f06", cap: "cap20", topico: "snmp", frente: "OID of Huawei's private MIB?", verso: "1.3.6.1.4.1.2011." },
    { id: "c20-f07", cap: "cap20", topico: "snmp", frente: "Five SNMPv1 operations?", verso: "Get, Get-Next, Set, Response and Trap." },
    { id: "c20-f08", cap: "cap20", topico: "snmp", frente: "New SNMPv2c operations?", verso: "Get-Bulk (several Get-Next in one request) and Inform (trap with acknowledgment)." },
    { id: "c20-f09", cap: "cap20", topico: "snmp", frente: "What do USM and VACM do in SNMPv3?", verso: "USM: authentication and encryption (shared keys). VACM: view-based access control." },
    { id: "c20-f10", cap: "cap20", topico: "snmp", frente: "Trap vs. Inform?", verso: "Trap is not acknowledged. Inform requires a reply from the NMS and is retransmitted until acknowledged or the limit is reached." },
    { id: "c20-f11", cap: "cap20", topico: "netconf", frente: "Four NETCONF layers?", verso: "Content (YANG), Operations, Messages (RPC) and Secure Transport (SSH on Huawei)." },
    { id: "c20-f12", cap: "cap20", topico: "netconf", frente: "Three NETCONF datastores and which is mandatory?", verso: "running (mandatory), candidate and startup." },
    { id: "c20-f13", cap: "cap20", topico: "netconf", frente: "Difference between <get-config> and <get>?", verso: "<get-config> reads configuration from running, candidate or startup. <get> reads in-effect configuration or state from running." },
    { id: "c20-f14", cap: "cap20", topico: "netconf", frente: "Commands that enable NETCONF, and ports?", verso: "snetconf server enable and protocol inbound ssh port 830; the client uses ports 22 and 830." },
    { id: "c20-f15", cap: "cap20", topico: "netconf", frente: "What is DHCP Option 148 for?", verso: "It carries NETCONF activation and the iMaster NCE-Campus IP/URL and port so the device can register." },
    { id: "c20-f16", cap: "cap20", topico: "restconf", frente: "NETCONF vs. RESTCONF (transport, format, datastore)?", verso: "NETCONF: SSH, XML, several datastores and two-phase commit. RESTCONF: HTTP, XML or JSON, running only, immediate effect." },
    { id: "c20-f17", cap: "cap20", topico: "restconf", frente: "RESTCONF PUT, PATCH and DELETE methods?", verso: "PUT replaces, PATCH modifies (merge), DELETE deletes." },
    { id: "c20-f18", cap: "cap20", topico: "restconf", frente: "Commands to enable RESTCONF over HTTP?", verso: "http; service restconf; server enable; server-source vlanif20." },
    { id: "c20-f19", cap: "cap20", topico: "nce", frente: "Protocols iMaster NCE-Campus uses to manage devices?", verso: "SNMP, NETCONF, HTTP and SSH." },
//@pt:questoes
    // Capítulo 20
    { id: "c20-q01", cap: "cap20", topico: "conceitos", tipo: "multipla", fonte: "Quiz do material",
      enunciado: "Quais são funções básicas do gerenciamento de rede?",
      opcoes: ["Gerenciamento de configuração", "Gerenciamento de desempenho", "Gerenciamento de falhas", "Gerenciamento de segurança", "Gerenciamento de contabilização"], correta: [0, 1, 2, 3, 4],
      explicacao: "Resposta ABCDE: as cinco funções da norma de gerenciamento (ISO/IEC 7498-4)." },
    { id: "c20-q02", cap: "cap20", topico: "restconf", tipo: "vf", fonte: "Quiz do material",
      enunciado: "Tanto o NETCONF quanto o RESTCONF permitem modificar, configurar, apagar e consultar o datastore &lt;candidate/&gt; dos dispositivos.",
      correta: false,
      explicacao: "Falso. O RESTCONF só trabalha com o &lt;running/&gt;; o NETCONF é que suporta vários datastores." },
    { id: "c20-q03", cap: "cap20", topico: "snmp", tipo: "unica", fonte: "Gerada a partir do material",
      enunciado: "Qual operação SNMP exige que o NMS confirme o recebimento do aviso enviado pelo dispositivo?",
      opcoes: ["Trap", "Inform", "Get-Bulk", "Set"], correta: [1],
      explicacao: "O Inform (SNMPv2c) exige resposta e é retransmitido se não houver confirmação. O Trap não é confirmado." },
    { id: "c20-q04", cap: "cap20", topico: "snmp", tipo: "unica", fonte: "Gerada a partir do material",
      enunciado: "Qual versão do SNMP introduziu autenticação e criptografia com USM?",
      opcoes: ["SNMPv1", "SNMPv2c", "SNMPv3", "Todas"], correta: [2],
      explicacao: "O SNMPv3 trouxe o USM (autenticação e criptografia) e o VACM (controle de acesso)." },
    { id: "c20-q05", cap: "cap20", topico: "snmp", tipo: "lacuna", fonte: "Gerada a partir do material",
      enunciado: "O OID da MIB privada da Huawei é 1.3.6.1.4.1.______.",
      correta: ["2011"],
      explicacao: "1.3.6.1.4.1.2011." },
    { id: "c20-q06", cap: "cap20", topico: "snmp", tipo: "vf", fonte: "Gerada a partir do material",
      enunciado: "O comando <code>snmp-agent trap enable</code> sozinho já faz o dispositivo enviar traps ao NMS.",
      correta: false,
      explicacao: "Falso. Ele precisa ser usado com <code>snmp-agent target-host</code>, que define o destino dos traps." },
    { id: "c20-q07", cap: "cap20", topico: "netconf", tipo: "unica", fonte: "Gerada a partir do material",
      enunciado: "Qual é o único datastore obrigatório do NETCONF?",
      opcoes: ["&lt;candidate/&gt;", "&lt;startup/&gt;", "&lt;running/&gt;", "&lt;backup/&gt;"], correta: [2],
      explicacao: "O &lt;running/&gt; é o único obrigatório; o &lt;candidate/&gt; precisa de commit e o &lt;startup/&gt; vale no próximo boot." },
    { id: "c20-q08", cap: "cap20", topico: "netconf", tipo: "multipla", fonte: "Gerada a partir do material",
      enunciado: "Quais são vantagens do NETCONF em relação ao SNMP para configuração?",
      opcoes: ["Mecanismo de bloqueio contra operações concorrentes", "Consulta da configuração inteira com filtragem", "Camadas independentes e codificação XML", "Transporte obrigatório por UDP"], correta: [0, 1, 2],
      explicacao: "O NETCONF usa transporte seguro (SSH na Huawei), não UDP. As outras três são vantagens citadas." },
    { id: "c20-q09", cap: "cap20", topico: "netconf", tipo: "lacuna", fonte: "Gerada a partir do material",
      enunciado: "No registro automático pelo DHCP, o endereço e a porta do iMaster NCE-Campus vão na Option ______.",
      correta: ["148"],
      explicacao: "Option 148, com agilemanage-mode, agilemanage-domain e agilemanage-port." },
    { id: "c20-q10", cap: "cap20", topico: "restconf", tipo: "unica", fonte: "Gerada a partir do material",
      enunciado: "Qual método RESTCONF corresponde ao &lt;edit-config&gt; com operação merge?",
      opcoes: ["PUT", "PATCH", "POST", "DELETE"], correta: [1],
      explicacao: "PATCH = merge; PUT = replace; POST = create ou RPC; DELETE = delete." },
    { id: "c20-q11", cap: "cap20", topico: "nce", tipo: "unica", fonte: "Gerada a partir do material",
      enunciado: "Qual recurso do iMaster NCE-Campus permite que dispositivos novos se registrem sozinhos e recebam a configuração (implantação sem toque)?",
      opcoes: ["ZTP", "VACM", "Get-Bulk", "WLAN Planner"], correta: [0],
      explicacao: "Zero-touch provisioning (ZTP) faz a implantação plug-and-play. O WLAN Planner é de planejamento." },
//@en:questoes
    // Chapter 20
    { id: "c20-q01", cap: "cap20", topico: "conceitos", tipo: "multipla", fonte: "Material quiz",
      enunciado: "Which of the following are basic functions of network management?",
      opcoes: ["Configuration management", "Performance management", "Fault management", "Security management", "Accounting management"], correta: [0, 1, 2, 3, 4],
      explicacao: "Answer ABCDE: the five functions of the network management standard (ISO/IEC 7498-4)." },
    { id: "c20-q02", cap: "cap20", topico: "restconf", tipo: "vf", fonte: "Material quiz",
      enunciado: "Both NETCONF and RESTCONF allow users to modify, configure, delete and query the &lt;candidate/&gt; datastore of network devices.",
      correta: false,
      explicacao: "False. RESTCONF only works with &lt;running/&gt;; it is NETCONF that supports several datastores." },
    { id: "c20-q03", cap: "cap20", topico: "snmp", tipo: "unica", fonte: "Generated from the material",
      enunciado: "Which SNMP operation requires the NMS to acknowledge the notification sent by the device?",
      opcoes: ["Trap", "Inform", "Get-Bulk", "Set"], correta: [1],
      explicacao: "Inform (SNMPv2c) requires a reply and is retransmitted if not acknowledged. Trap is not acknowledged." },
    { id: "c20-q04", cap: "cap20", topico: "snmp", tipo: "unica", fonte: "Generated from the material",
      enunciado: "Which SNMP version introduced authentication and encryption with USM?",
      opcoes: ["SNMPv1", "SNMPv2c", "SNMPv3", "All of them"], correta: [2],
      explicacao: "SNMPv3 brought USM (authentication and encryption) and VACM (access control)." },
    { id: "c20-q05", cap: "cap20", topico: "snmp", tipo: "lacuna", fonte: "Generated from the material",
      enunciado: "The OID of Huawei's private MIB is 1.3.6.1.4.1.______.",
      correta: ["2011"],
      explicacao: "1.3.6.1.4.1.2011." },
    { id: "c20-q06", cap: "cap20", topico: "snmp", tipo: "vf", fonte: "Generated from the material",
      enunciado: "The <code>snmp-agent trap enable</code> command alone makes the device send traps to the NMS.",
      correta: false,
      explicacao: "False. It must be used with <code>snmp-agent target-host</code>, which sets the trap destination." },
    { id: "c20-q07", cap: "cap20", topico: "netconf", tipo: "unica", fonte: "Generated from the material",
      enunciado: "What is the only mandatory NETCONF datastore?",
      opcoes: ["&lt;candidate/&gt;", "&lt;startup/&gt;", "&lt;running/&gt;", "&lt;backup/&gt;"], correta: [2],
      explicacao: "&lt;running/&gt; is the only mandatory one; &lt;candidate/&gt; needs a commit and &lt;startup/&gt; applies at the next boot." },
    { id: "c20-q08", cap: "cap20", topico: "netconf", tipo: "multipla", fonte: "Generated from the material",
      enunciado: "Which are advantages of NETCONF over SNMP for configuration?",
      opcoes: ["A locking mechanism against concurrent operations", "Querying the whole configuration with filtering", "Independent layers and XML encoding", "Mandatory UDP transport"], correta: [0, 1, 2],
      explicacao: "NETCONF uses a secure transport (SSH on Huawei), not UDP. The other three are advantages mentioned." },
    { id: "c20-q09", cap: "cap20", topico: "netconf", tipo: "lacuna", fonte: "Generated from the material",
      enunciado: "For automatic registration through DHCP, the iMaster NCE-Campus address and port go in Option ______.",
      correta: ["148"],
      explicacao: "Option 148, with agilemanage-mode, agilemanage-domain and agilemanage-port." },
    { id: "c20-q10", cap: "cap20", topico: "restconf", tipo: "unica", fonte: "Generated from the material",
      enunciado: "Which RESTCONF method corresponds to &lt;edit-config&gt; with the merge operation?",
      opcoes: ["PUT", "PATCH", "POST", "DELETE"], correta: [1],
      explicacao: "PATCH = merge; PUT = replace; POST = create or RPC; DELETE = delete." },
    { id: "c20-q11", cap: "cap20", topico: "nce", tipo: "unica", fonte: "Generated from the material",
      enunciado: "Which iMaster NCE-Campus feature lets new devices register on their own and receive their configuration (zero-touch deployment)?",
      opcoes: ["ZTP", "VACM", "Get-Bulk", "WLAN Planner"], correta: [0],
      explicacao: "Zero-touch provisioning (ZTP) delivers plug-and-play deployment. WLAN Planner is for planning." },
//@pt:glossario
    { termo: "NMS", nome: "Network Management Station / System", definicao: "Dispositivo gerenciador (cliente e servidor) que gerencia os agentes da rede.", cap: "cap20" },
    { termo: "SNMP", nome: "Simple Network Management Protocol", definicao: "Protocolo de gerenciamento sobre UDP; versões v1, v2c e v3 (USM e VACM).", cap: "cap20" },
    { termo: "MIB / OID", nome: "Management Information Base / Object Identifier", definicao: "MIB: árvore de objetos gerenciáveis. OID: identificador de cada objeto (Huawei: 1.3.6.1.4.1.2011).", cap: "cap20" },
    { termo: "NETCONF", nome: "Network Configuration Protocol", definicao: "Gerenciamento por RPC em XML sobre SSH; datastores running, candidate e startup.", cap: "cap20" },
    { termo: "RESTCONF", nome: "Representational State Transfer Configuration Protocol", definicao: "NETCONF sobre HTTP com métodos RESTful e XML/JSON; só o datastore running.", cap: "cap20" },
    { termo: "YANG", nome: "Yet Another Next Generation", definicao: "Linguagem de modelagem de dados usada pelo NETCONF e pelo RESTCONF.", cap: "cap20" },
    { termo: "iMaster NCE-Campus", nome: "iMaster NCE-Campus", definicao: "Plataforma Huawei de gerência e controle do campus; usa SNMP, NETCONF, HTTP e SSH e oferece ZTP.", cap: "cap20" },
//@en:glossario
    { termo: "NMS", nome: "Network Management Station / System", definicao: "The managing device (client and server) that manages the network's agents.", cap: "cap20" },
    { termo: "SNMP", nome: "Simple Network Management Protocol", definicao: "Management protocol over UDP; versions v1, v2c and v3 (USM and VACM).", cap: "cap20" },
    { termo: "MIB / OID", nome: "Management Information Base / Object Identifier", definicao: "MIB: tree of manageable objects. OID: each object's identifier (Huawei: 1.3.6.1.4.1.2011).", cap: "cap20" },
    { termo: "NETCONF", nome: "Network Configuration Protocol", definicao: "Management through XML RPCs over SSH; running, candidate and startup datastores.", cap: "cap20" },
    { termo: "RESTCONF", nome: "Representational State Transfer Configuration Protocol", definicao: "NETCONF over HTTP with RESTful methods and XML/JSON; only the running datastore.", cap: "cap20" },
    { termo: "YANG", nome: "Yet Another Next Generation", definicao: "Data modeling language used by NETCONF and RESTCONF.", cap: "cap20" },
    { termo: "iMaster NCE-Campus", nome: "iMaster NCE-Campus", definicao: "Huawei's campus management and control platform; uses SNMP, NETCONF, HTTP and SSH and offers ZTP.", cap: "cap20" },
//@pt:comandos
    { tema: "SNMP, NETCONF e RESTCONF", cap: "cap20", itens: [
      { cmd: "snmp-agent", desc: "Inicia o agente SNMP." },
      { cmd: "snmp-agent sys-info version v3", desc: "Versão do SNMP." },
      { cmd: "snmp-agent protocol source-interface vlanif10", desc: "Interface de origem para atender o NMS." },
      { cmd: "snmp-agent mib-view included iso iso", desc: "Visão da MIB (included/excluded)." },
      { cmd: "snmp-agent group v3 admin privacy write-view iso notify-view iso read-view iso", desc: "Grupo SNMPv3 com autenticação e criptografia." },
      { cmd: "snmp-agent usm-user v3 nms-admin group admin", desc: "Usuário SNMPv3 no grupo." },
      { cmd: "snmp-agent usm-user v3 nms-admin authentication-mode sha2-256", desc: "Senha de autenticação do usuário." },
      { cmd: "snmp-agent usm-user v3 nms-admin privacy-mode aes128", desc: "Senha de criptografia do usuário." },
      { cmd: "snmp-agent target-host trap address udp-domain 192.168.1.1 params securityname nms-admin v3 privacy", desc: "Destino dos traps." },
      { cmd: "snmp-agent trap enable", desc: "Habilita o envio de traps (exige target-host)." },
      { cmd: "snetconf server enable", desc: "Habilita o NETCONF (porta 22)." },
      { cmd: "protocol inbound ssh port 830", desc: "Habilita o NETCONF na porta 830." },
      { cmd: "callhome NCE-Campus", desc: "Template de registro proativo (visão netconf)." },
      { cmd: "peer-ip 192.168.1.1 port 10020", desc: "IP e porta do NMS no endpoint." },
      { cmd: "option 148 ascii agilemanage-mode=ip;agilemanage-domain=192.168.1.1;agilemanage-port=10020", desc: "DHCP Option 148 com o endereço do NCE." },
      { cmd: "service restconf", desc: "Visão do RESTCONF (dentro de http)." },
      { cmd: "server enable", desc: "Habilita o RESTCONF por HTTP." },
      { cmd: "server-source vlanif20", desc: "Interface de origem do servidor HTTP." }
    ]},
//@en:comandos
    { tema: "SNMP, NETCONF and RESTCONF", cap: "cap20", itens: [
      { cmd: "snmp-agent", desc: "Starts the SNMP agent." },
      { cmd: "snmp-agent sys-info version v3", desc: "SNMP version." },
      { cmd: "snmp-agent protocol source-interface vlanif10", desc: "Source interface to serve the NMS." },
      { cmd: "snmp-agent mib-view included iso iso", desc: "MIB view (included/excluded)." },
      { cmd: "snmp-agent group v3 admin privacy write-view iso notify-view iso read-view iso", desc: "SNMPv3 group with authentication and encryption." },
      { cmd: "snmp-agent usm-user v3 nms-admin group admin", desc: "SNMPv3 user in the group." },
      { cmd: "snmp-agent usm-user v3 nms-admin authentication-mode sha2-256", desc: "User authentication password." },
      { cmd: "snmp-agent usm-user v3 nms-admin privacy-mode aes128", desc: "User encryption password." },
      { cmd: "snmp-agent target-host trap address udp-domain 192.168.1.1 params securityname nms-admin v3 privacy", desc: "Trap destination." },
      { cmd: "snmp-agent trap enable", desc: "Enables sending traps (requires target-host)." },
      { cmd: "snetconf server enable", desc: "Enables NETCONF (port 22)." },
      { cmd: "protocol inbound ssh port 830", desc: "Enables NETCONF on port 830." },
      { cmd: "callhome NCE-Campus", desc: "Proactive registration template (netconf view)." },
      { cmd: "peer-ip 192.168.1.1 port 10020", desc: "NMS IP and port in the endpoint." },
      { cmd: "option 148 ascii agilemanage-mode=ip;agilemanage-domain=192.168.1.1;agilemanage-port=10020", desc: "DHCP Option 148 with the NCE address." },
      { cmd: "service restconf", desc: "RESTCONF view (inside http)." },
      { cmd: "server enable", desc: "Enables RESTCONF over HTTP." },
      { cmd: "server-source vlanif20", desc: "HTTP server source interface." }
    ]},
//@pt:comparacoes
    { titulo: "SNMPv1 x SNMPv2c x SNMPv3", cap: "cap20", cabecalho: ["", "SNMPv1", "SNMPv2c", "SNMPv3"], linhas: [
      ["Segurança", "Community string (fraca)", "Community string (fraca)", "USM: autenticação e criptografia; VACM"],
      ["Operações", "Get, Get-Next, Set, Response, Trap", "+ Get-Bulk e Inform", "Iguais às do v2c"],
      ["Uso indicado", "Redes pequenas e estáveis", "Redes médias e grandes sem exigência de segurança", "Qualquer rede, sobretudo com segurança"]
    ]},
    { titulo: "SNMP x NETCONF x RESTCONF", cap: "cap20", cabecalho: ["", "SNMP", "NETCONF", "RESTCONF"], linhas: [
      ["Transporte", "UDP", "SSH (Huawei)", "HTTP"],
      ["Codificação", "MIB/OID", "XML", "XML ou JSON"],
      ["Bloqueio", "Não", "Sim (&lt;lock&gt;)", "—"],
      ["Datastores", "—", "running, candidate, startup", "Só running"]
    ]},
//@en:comparacoes
    { titulo: "SNMPv1 vs. SNMPv2c vs. SNMPv3", cap: "cap20", cabecalho: ["", "SNMPv1", "SNMPv2c", "SNMPv3"], linhas: [
      ["Security", "Community string (weak)", "Community string (weak)", "USM: authentication and encryption; VACM"],
      ["Operations", "Get, Get-Next, Set, Response, Trap", "+ Get-Bulk and Inform", "Same as v2c"],
      ["Recommended use", "Small, stable networks", "Medium and large networks with no security requirement", "Any network, especially with security needs"]
    ]},
    { titulo: "SNMP vs. NETCONF vs. RESTCONF", cap: "cap20", cabecalho: ["", "SNMP", "NETCONF", "RESTCONF"], linhas: [
      ["Transport", "UDP", "SSH (Huawei)", "HTTP"],
      ["Encoding", "MIB/OID", "XML", "XML or JSON"],
      ["Locking", "No", "Yes (&lt;lock&gt;)", "—"],
      ["Datastores", "—", "running, candidate, startup", "Running only"]
    ]},
