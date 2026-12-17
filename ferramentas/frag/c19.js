//@pt:capitulos
    /* ============================== CAPÍTULO 19 ============================== */
    {
      id: "cap19",
      numero: 19,
      titulo: "Fundamentos e configuração de WLAN",
      fonte: "HCIA-Datacom V2.0, curso “WLAN Fundamentals and Configuration”",
      introducao: "Como funciona a WLAN centralizada (WAC + Fit AP): entrada do AP na rede (IP, descoberta do WAC, túnel CAPWAP, controle de acesso, upgrade, manutenção), acesso do STA (varredura, autenticação de enlace, associação), modos de encaminhamento de dados, perfis WLAN e configuração pela CLI.",
      topicos: [
        {
          id: "onboarding",
          titulo: "Entrada do AP na rede: IP e descoberta do WAC",
          blocos: [
            { tipo: "texto", html: "Na arquitetura centralizada, o processo da WLAN tem três etapas: <strong>entrada do AP</strong> (o AP obtém IP, descobre o WAC e recebe a configuração), <strong>acesso do STA</strong> (o STA vê o SSID e se conecta) e <strong>encaminhamento de dados</strong>." },
            { tipo: "lista", titulo: "Etapas da entrada do AP", ordenada: true, itens: [
              "Obtenção de IP pelo AP.",
              "Estabelecimento do túnel CAPWAP.",
              "Controle de acesso do AP.",
              "Upgrade de software do AP.",
              "Verificação do estado de configuração.",
              "Manutenção do túnel CAPWAP.",
              "Entrega da configuração de serviço pelo WAC."
            ]},
            { tipo: "definicoes", itens: [
              ["IP do AP", "Estático, por <strong>DHCP</strong> (o mais usado; servidor dedicado, o próprio WAC ou um switch de núcleo) ou SLAAC (só IPv6)."],
              ["Descoberta estática", "A lista de IPs de WACs vem pré-configurada no AP, que envia Discovery Request unicast a cada um."],
              ["Descoberta por DHCP", "O servidor DHCP coloca o IP do WAC na <strong>Option 43</strong> (IPv4) ou <strong>Option 52</strong> (DHCPv6)."],
              ["Descoberta por DNS", "O DHCP entrega o domínio do WAC na <strong>Option 15</strong> (ou 24 no DHCPv6); o AP acrescenta o prefixo <strong>huawei-wlan-controller</strong> (ex.: huawei-wlan-controller.ac.test.com) e consulta o DNS."],
              ["Descoberta por broadcast", "O AP envia Discovery Request em broadcast; WAC e AP precisam estar no mesmo domínio de broadcast."]
            ]},
            { tipo: "lista", titulo: "Tentativas e escolha do WAC", itens: [
              "Sem IP de WAC: broadcast; sem resposta duas vezes, falha, e o AP repete periodicamente.",
              "Com IP de WAC: três Discovery Request unicast; sem resposta, tenta broadcast; repete; após duas rodadas sem resposta, falha e tenta de novo periodicamente.",
              "Com várias respostas, o AP escolhe o WAC que aceita <strong>mais APs</strong>; empate, o que aceita <strong>mais STAs</strong>; empate, o de <strong>menor IP</strong>.",
              "O túnel CAPWAP pode usar <strong>DTLS</strong>."
            ]},
            { tipo: "prova", itens: [
              "Option 43 (IP do WAC) e Option 15 (domínio do WAC) no DHCP.",
              "Prefixo huawei-wlan-controller na descoberta por DNS.",
              "Critérios de escolha do WAC: mais APs → mais STAs → menor IP."
            ]}
          ]
        },
        {
          id: "controle-ap",
          titulo: "Controle de acesso, upgrade e manutenção do túnel",
          blocos: [
            { tipo: "texto", html: "Depois da descoberta, o AP envia <strong>Join Request</strong> e o WAC responde com <strong>Join Response</strong>, que leva o modo de upgrade e a versão configurada." },
            { tipo: "lista", titulo: "Como o WAC decide se o AP entra", ordenada: true, itens: [
              "A versão de IP (IPv4/IPv6) do AP é permitida? Se não, nega.",
              "O MAC ou SN está na <strong>lista negra</strong>? Se sim, nega.",
              "Modo <strong>sem autenticação</strong>: entra.",
              "Modo <strong>MAC</strong> (padrão) ou <strong>SN</strong>: entra se foi importado offline ou está na lista branca; senão vai para a <strong>lista de não autorizados</strong>, onde pode ser confirmado manualmente."
            ]},
            { tipo: "tabela", titulo: "Modos de upgrade do AP", cabecalho: ["Modo", "Quando usar"], linhas: [
              ["AC", "Sem servidor de arquivos: o AP baixa do WAC (Image Data Request/Response) e reinicia"],
              ["FTP", "Sem exigência de segurança (texto claro)"],
              ["SFTP", "Alta segurança, com cifração e integridade"]
            ]},
            { tipo: "definicoes", itens: [
              ["Configuration Status", "O AP pede a configuração inicial (Configuration Status Request/Response) e depois informa o resultado com Change State Event Request/Response."],
              ["Echo", "Testa o <strong>túnel de controle</strong> (UDP 5246)."],
              ["Keepalive", "Testa o <strong>túnel de dados</strong> (UDP 5247)."],
              ["Heartbeat", "Intervalo padrão <strong>25 s</strong> e <strong>6</strong> tentativas; sem resposta, o túnel é refeito."],
              ["Configuration Update", "Quando a configuração muda, o WAC envia Configuration Update Request e entrega a configuração de serviço."]
            ]},
            { tipo: "prova", itens: [
              "Echo = controle (5246); Keepalive = dados (5247). É falso que Echo testa os dois túneis.",
              "Modos de autenticação do AP: MAC (padrão), SN e sem autenticação."
            ]}
          ]
        },
        {
          id: "sta",
          titulo: "Acesso do STA",
          blocos: [
            { tipo: "texto", html: "O acesso do STA tem três fases: <strong>varredura</strong>, <strong>autenticação de enlace</strong> e <strong>associação</strong>. Pode ser limitado pelo máximo de STAs do WAC e do AP, pelo limite de STAs por SSID num AP (VAP), pelo CAC por rádio e por listas negra/branca de STAs." },
            { tipo: "definicoes", itens: [
              ["Varredura ativa com SSID", "O STA envia Probe Request com o SSID em cada canal; só o AP com aquele SSID responde."],
              ["Varredura ativa sem SSID", "Probe Request com SSID nulo; todos os APs respondem com o que oferecem."],
              ["Varredura passiva", "O STA escuta os <strong>Beacons</strong> que os APs enviam periodicamente; poupa energia (ex.: telefones VoIP)."],
              ["Open system", "Sem autenticação: qualquer STA passa (o MAC é a identidade)."],
              ["Shared-key", "Chave igual no STA e no AP: o AP envia um desafio, o STA cifra e devolve, o AP confere. Exige <strong>WEP</strong> estático."],
              ["Associação", "Negociação do enlace: o STA envia Association Request (taxas, canais, algoritmos); o AP encapsula em CAPWAP e manda ao WAC, que responde com Association Response."]
            ]},
            { tipo: "prova", itens: [
              "Ordem: varredura → autenticação de enlace → associação.",
              "Shared-key exige WEP."
            ]}
          ]
        },
        {
          id: "encaminhamento",
          titulo: "Encaminhamento dos dados",
          blocos: [
            { tipo: "tabela", titulo: "Direto x por túnel", cabecalho: ["", "Direto (local)", "Por túnel (centralizado)"], linhas: [
              ["Caminho dos dados", "O AP manda direto para a rede, sem CAPWAP", "O AP encapsula no túnel de dados CAPWAP até o WAC, que encaminha"],
              ["Carga no WAC", "Menor", "Todo o tráfego passa pelo WAC"],
              ["Vantagem", "Sem gargalo de banda; aproveita políticas de segurança existentes", "Controle de segurança centralizado"],
              ["Uso típico", "In-path pequeno/médio; off-path em campus grande ou matriz-filial", "Off-path"]
            ]},
            { tipo: "lista", itens: [
              "Pacotes de controle sempre vão pelo túnel de controle.",
              "O túnel de dados (e o DTLS dele) só vale no encaminhamento por túnel.",
              "No modo por túnel, só a VLAN de gerenciamento precisa passar entre AP, switch e WAC; no modo direto, a VLAN de serviço precisa chegar à rede."
            ]},
            { tipo: "prova", itens: [
              "Encaminhamento direto = local; por túnel = centralizado."
            ]}
          ]
        },
        {
          id: "perfis",
          titulo: "Perfis WLAN e configuração",
          blocos: [
            { tipo: "texto", html: "A configuração é feita por <strong>perfis</strong> que se referenciam. Ao AP ou grupo de APs ligam-se o perfil de domínio regulatório, o de sistema do AP, o de porta cabeada, o de rádio e o <strong>VAP</strong>; o VAP referencia o <strong>SSID</strong>, o de <strong>segurança</strong> e o de autenticação. O fluxo básico: entrada do AP → configurar perfis → ligar perfis." },
            { tipo: "definicoes", itens: [
              ["Grupo de APs", "Cada AP entra em <strong>um e só um</strong> grupo. Configuração específica do AP tem prioridade sobre a do grupo."],
              ["Domínio regulatório", "Código do país: define potência e canais permitidos."],
              ["Perfil SSID", "Nome do SSID, ocultação de SSID, máximo de STAs por VAP e ocultar ao atingir o máximo."],
              ["Perfil de segurança", "Política: open, WPA, WPA2, WPA3, WPA-WPA2 ou WPA2-WPA3."],
              ["Perfil VAP", "Modo de encaminhamento e VLAN de serviço; referencia os perfis SSID e de segurança."]
            ]},
            { tipo: "codigo", titulo: "Entrada do AP", codigo:
`<WAC> system-view
[WAC] wlan
[WAC-wlan] ap-group name group-name
[WAC] capwap source interface { loopback loopback-number | vlanif vlan-id }
[WAC] capwap source ip-address ip-address
[WAC] capwap dtls no-auth enable
[WAC-wlan] ap auth-mode { mac-auth | sn-auth | no-auth }
[WAC-wlan] ap-id ap-id [ type-id type-id | ap-type ap-type ] { ap-mac ap-mac | ap-sn ap-sn }
[WAC-wlan-ap-ap-id] ap-name ap-name
[WAC-wlan-ap-ap-id] ap-group ap-group
[WAC] display ap { all | ap-group ap-group }` },
            { tipo: "codigo", titulo: "Perfis e ligação", codigo:
`[WAC-wlan] regulatory-domain-profile name profile-name
[WAC-wlan-regulatory-domain-profile-name] country-code country-code
[WAC-wlan] ssid-profile name profile-name
[WAC-wlan-ssid-prof-profile-name] ssid ssid
[WAC-wlan] security-profile name profile-name
[WAC-wlan-sec-prof-profile-name] security open
[WAC-wlan] vap-profile name profile-name
[WAC-wlan-vap-prof-profile-name] forward-mode { direct-forward | tunnel }
[WAC-wlan-vap-prof-profile-name] service-vlan { vlan-id vlan-id-value | vlan-pool pool-name }
[WAC-wlan-vap-prof-profile-name] security-profile profile-name
[WAC-wlan-vap-prof-profile-name] ssid-profile profile-name
[WAC-wlan] ap-group name group-name
[WAC-wlan-ap-group-group-name] vap-profile profile-name wlan wlan-id radio { radio-id | all }
[WAC] display vap { all | ssid ssid }` },
            { tipo: "lista", itens: [
              "O WAC aceita uma <strong>VLANIF</strong> ou <strong>loopback</strong> como interface de origem do CAPWAP; sem ela os APs não estabelecem o túnel.",
              "APs entram por importação offline, descoberta automática ou confirmação manual na lista de não autorizados.",
              "O VAP pode ser ligado ao grupo <strong>ou a um AP específico</strong>.",
              "O SSID diferencia maiúsculas: <code>ssid Employee</code> gera o nome Employee."
            ]},
            { tipo: "prova", itens: [
              "Comando do nome do SSID: <code>ssid nome</code> (sem a palavra name), no perfil SSID.",
              "VAP profile pode ser ligado a grupo ou a AP: “só a grupo” é falso."
            ]}
          ]
        },
        {
          id: "exemplo",
          titulo: "Exemplo: camada 2 in-path com encaminhamento por túnel",
          blocos: [
            { tipo: "tabela", titulo: "Planejamento do material", cabecalho: ["Item", "Valor"], linhas: [
              ["DHCP", "O WAC é servidor DHCP e gateway de APs e STAs"],
              ["Pool dos APs (gerenciamento)", "VLAN 100: 10.1.100.2–10.1.100.254/24"],
              ["Pool dos STAs (serviço)", "VLAN 101: 10.1.101.2–10.1.101.254/24"],
              ["Origem do CAPWAP", "VLANIF 100: 10.1.100.1/24"],
              ["Grupo de APs", "ap-group1 (VAP e domínio regulatório)"],
              ["Domínio regulatório", "domain, país CN"],
              ["SSID / segurança", "employee; WPA-WPA2 + PSK + AES, senha a1234567"],
              ["VAP", "employee: túnel, VLAN de serviço 101"]
            ]},
            { tipo: "codigo", titulo: "Conectividade (WAC e switch)", codigo:
`[WAC] dhcp enable
[WAC] interface Vlanif 100
[WAC-Vlanif100] ip address 10.1.100.1 24
[WAC-Vlanif100] dhcp select interface
[WAC-Vlanif100] quit
[WAC] interface Vlanif 101
[WAC-Vlanif101] ip address 10.1.101.1 24
[WAC-Vlanif101] dhcp select interface
[WAC-Vlanif101] quit
[SW] vlan batch 100
[SW] interface gigabitethernet 0/0/1
[SW-GigabitEthernet0/0/1] port link-type trunk
[SW-GigabitEthernet0/0/1] port trunk pvid 100
[SW-GigabitEthernet0/0/1] port trunk allow-pass vlan 100
[SW-GigabitEthernet0/0/1] quit
[SW] interface gigabitethernet 0/0/2
[SW-GigabitEthernet0/0/2] port link-type trunk
[SW-GigabitEthernet0/0/2] port trunk allow-pass vlan 100
[WAC] vlan batch 100 101
[WAC] interface gigabitethernet 0/0/1
[WAC-GigabitEthernet0/0/1] port link-type trunk
[WAC-GigabitEthernet0/0/1] port trunk allow-pass vlan 100` },
            { tipo: "codigo", titulo: "Entrada do AP e serviço", codigo:
`[WAC] capwap source interface vlanif 100
[WAC] wlan
[WAC-wlan] ap-group name ap-group1
[WAC-wlan-ap-group-ap-group1] quit
[WAC] capwap dtls no-auth enable
[WAC] wlan
[WAC-wlan] ap auth-mode mac-auth
[WAC-wlan] ap-id 0 ap-mac 00e0-fc44-4270
[WAC-wlan-ap-0] ap-name ap1
[WAC-wlan-ap-0] ap-group ap-group1
[WAC-wlan-ap-0] quit
[WAC] display ap all
[WAC-wlan] regulatory-domain-profile name domain
[WAC-wlan-regulate-domain-domain] country-code CN
[WAC-wlan-regulate-domain-domain] quit
[WAC-wlan] ssid-profile name employee
[WAC-wlan-ssid-prof-employee] ssid employee
[WAC-wlan-ssid-prof-employee] quit
[WAC-wlan] security-profile name employee
[WAC-wlan-sec-prof-employee] security wpa-wpa2 psk pass-phrase a1234567 aes
[WAC-wlan-sec-prof-employee] quit
[WAC-wlan] vap-profile name employee
[WAC-wlan-vap-prof-employee] forward-mode tunnel
[WAC-wlan-vap-prof-employee] service-vlan vlan-id 101
[WAC-wlan-vap-prof-employee] security-profile employee
[WAC-wlan-vap-prof-employee] ssid-profile employee
[WAC-wlan-vap-prof-employee] quit
[WAC-wlan] ap-group name ap-group1
[WAC-wlan-ap-group-ap-group1] vap-profile employee wlan 1 radio all
[WAC-wlan-ap-group-ap-group1] regulatory-domain-profile domain
[WAC-wlan] display vap ssid employee` },
            { tipo: "lista", itens: [
              "Ao configurar a origem do CAPWAP, o sistema pede a PSK do DTLS, usuário e senha dos Fit APs e a PSK da VAP de gerenciamento offline.",
              "Como o encaminhamento é por túnel, só a VLAN 100 (gerenciamento) passa pelos troncos.",
              "No <code>display ap all</code>, State <strong>nor</strong> (normal) = AP online. No <code>display vap ssid employee</code>, Status <strong>ON</strong> = VAPs criadas nos rádios."
            ]},
            { tipo: "alerta", html: "Inconsistências no exemplo do material: (1) o AP é importado com o MAC <code>00e0-fc44-4270</code>, mas o <code>display ap all</code> mostra o MAC <code>fa46-0442-0020</code>; use o MAC real do seu AP. (2) Um prompt aparece como <code>[AC-wlan]</code> no meio dos <code>[WAC-wlan]</code>. (3) O exemplo usa <code>interface gigabitethernet 0/0/1</code> e o prompt do domínio regulatório <code>[WAC-wlan-regulate-domain-domain]</code>, diferente da sintaxe geral. A forma exata depende do modelo e da versão; confira com <code>?</code>." },
            { tipo: "prova", itens: [
              "Ordem: conectividade e DHCP → origem do CAPWAP → grupo e AP → perfis (domínio, SSID, segurança, VAP) → ligar ao grupo → verificar.",
              "State nor e Status ON indicam sucesso."
            ]}
          ]
        }
      ]
    },
//@en:capitulos
    /* ============================== CHAPTER 19 ============================== */
    {
      id: "cap19",
      numero: 19,
      titulo: "WLAN fundamentals and configuration",
      fonte: "HCIA-Datacom V2.0, course “WLAN Fundamentals and Configuration”",
      introducao: "How a centralized WLAN (WAC + Fit AP) works: AP onboarding (IP, WAC discovery, CAPWAP tunnel, access control, upgrade, maintenance), STA access (scanning, link authentication, association), data forwarding modes, WLAN profiles and configuration through the CLI.",
      topicos: [
        {
          id: "onboarding",
          titulo: "AP onboarding: IP and WAC discovery",
          blocos: [
            { tipo: "texto", html: "In the centralized architecture, the WLAN process has three stages: <strong>AP onboarding</strong> (the AP gets an IP, discovers the WAC and receives its configuration), <strong>STA access</strong> (the STA sees the SSID and connects) and <strong>data forwarding</strong>." },
            { tipo: "lista", titulo: "AP onboarding steps", ordenada: true, itens: [
              "IP address allocation for the AP.",
              "CAPWAP tunnel establishment.",
              "AP access control.",
              "AP software upgrade.",
              "Configuration status check.",
              "CAPWAP tunnel maintenance.",
              "Service configuration delivery by the WAC."
            ]},
            { tipo: "definicoes", itens: [
              ["AP IP address", "Static, through <strong>DHCP</strong> (the most used; a dedicated server, the WAC itself or a core switch) or SLAAC (IPv6 only)."],
              ["Static discovery", "The list of WAC IPs is preconfigured on the AP, which sends a unicast Discovery Request to each one."],
              ["DHCP discovery", "The DHCP server puts the WAC IP in <strong>Option 43</strong> (IPv4) or <strong>Option 52</strong> (DHCPv6)."],
              ["DNS discovery", "DHCP delivers the WAC domain name in <strong>Option 15</strong> (or 24 in DHCPv6); the AP adds the prefix <strong>huawei-wlan-controller</strong> (e.g. huawei-wlan-controller.ac.test.com) and queries DNS."],
              ["Broadcast discovery", "The AP sends a broadcast Discovery Request; WAC and AP must be in the same broadcast domain."]
            ]},
            { tipo: "lista", titulo: "Retries and WAC selection", itens: [
              "With no WAC IP: broadcast; no answer twice means failure, and the AP retries periodically.",
              "With a WAC IP: three unicast Discovery Requests; with no answer, it tries broadcast; it repeats; after two rounds with no answer, it fails and retries periodically.",
              "With several answers, the AP picks the WAC that accepts <strong>the most APs</strong>; tie, the one that accepts <strong>the most STAs</strong>; tie, the one with the <strong>lowest IP</strong>.",
              "The CAPWAP tunnel can use <strong>DTLS</strong>."
            ]},
            { tipo: "prova", itens: [
              "Option 43 (WAC IP) and Option 15 (WAC domain name) in DHCP.",
              "Prefix huawei-wlan-controller in DNS discovery.",
              "WAC selection criteria: most APs → most STAs → lowest IP."
            ]}
          ]
        },
        {
          id: "controle-ap",
          titulo: "Access control, upgrade and tunnel maintenance",
          blocos: [
            { tipo: "texto", html: "After discovery, the AP sends a <strong>Join Request</strong> and the WAC replies with a <strong>Join Response</strong>, which carries the upgrade mode and the configured version." },
            { tipo: "lista", titulo: "How the WAC decides whether the AP gets in", ordenada: true, itens: [
              "Is the AP's IP version (IPv4/IPv6) allowed? If not, deny.",
              "Is the MAC or SN on the <strong>blacklist</strong>? If so, deny.",
              "<strong>No-authentication</strong> mode: allowed.",
              "<strong>MAC</strong> (default) or <strong>SN</strong> mode: allowed if imported offline or on the whitelist; otherwise it goes to the <strong>unauthorized list</strong>, where it can be confirmed manually."
            ]},
            { tipo: "tabela", titulo: "AP upgrade modes", cabecalho: ["Mode", "When to use"], linhas: [
              ["AC", "No file server: the AP downloads from the WAC (Image Data Request/Response) and restarts"],
              ["FTP", "No security requirement (plaintext)"],
              ["SFTP", "High security, with encryption and integrity"]
            ]},
            { tipo: "definicoes", itens: [
              ["Configuration Status", "The AP asks for the initial configuration (Configuration Status Request/Response) and then reports the result with Change State Event Request/Response."],
              ["Echo", "Tests the <strong>control tunnel</strong> (UDP 5246)."],
              ["Keepalive", "Tests the <strong>data tunnel</strong> (UDP 5247)."],
              ["Heartbeat", "Default interval <strong>25 s</strong> and <strong>6</strong> attempts; with no answer, the tunnel is re-established."],
              ["Configuration Update", "When the configuration changes, the WAC sends a Configuration Update Request and delivers the service configuration."]
            ]},
            { tipo: "prova", itens: [
              "Echo = control (5246); Keepalive = data (5247). It is false that Echo tests both tunnels.",
              "AP authentication modes: MAC (default), SN and no authentication."
            ]}
          ]
        },
        {
          id: "sta",
          titulo: "STA access",
          blocos: [
            { tipo: "texto", html: "STA access has three phases: <strong>scanning</strong>, <strong>link authentication</strong> and <strong>association</strong>. It can be limited by the maximum STAs of the WAC and AP, by the limit of STAs per SSID on an AP (VAP), by per-radio CAC and by STA blacklists/whitelists." },
            { tipo: "definicoes", itens: [
              ["Active scanning with SSID", "The STA sends a Probe Request with the SSID on each channel; only the AP with that SSID replies."],
              ["Active scanning without SSID", "Probe Request with a null SSID; all APs reply with what they offer."],
              ["Passive scanning", "The STA listens to the <strong>Beacons</strong> that APs send periodically; saves power (e.g. VoIP phones)."],
              ["Open system", "No authentication: any STA passes (the MAC is the identity)."],
              ["Shared-key", "Same key on the STA and the AP: the AP sends a challenge, the STA encrypts and returns it, the AP checks it. Requires static <strong>WEP</strong>."],
              ["Association", "Link negotiation: the STA sends an Association Request (rates, channels, algorithms); the AP encapsulates it in CAPWAP and sends it to the WAC, which replies with an Association Response."]
            ]},
            { tipo: "prova", itens: [
              "Order: scanning → link authentication → association.",
              "Shared-key requires WEP."
            ]}
          ]
        },
        {
          id: "encaminhamento",
          titulo: "Data forwarding",
          blocos: [
            { tipo: "tabela", titulo: "Direct vs. tunnel", cabecalho: ["", "Direct (local)", "Tunnel (centralized)"], linhas: [
              ["Data path", "The AP sends straight to the network, without CAPWAP", "The AP encapsulates into the CAPWAP data tunnel to the WAC, which forwards"],
              ["Load on the WAC", "Lower", "All traffic goes through the WAC"],
              ["Advantage", "No bandwidth bottleneck; reuses existing security policies", "Centralized security control"],
              ["Typical use", "Small/medium in-path; off-path on a large campus or HQ-branch", "Off-path"]
            ]},
            { tipo: "lista", itens: [
              "Control packets always go through the control tunnel.",
              "The data tunnel (and its DTLS) only applies to tunnel forwarding.",
              "In tunnel mode, only the management VLAN needs to pass between AP, switch and WAC; in direct mode, the service VLAN must reach the network."
            ]},
            { tipo: "prova", itens: [
              "Direct forwarding = local; tunnel forwarding = centralized."
            ]}
          ]
        },
        {
          id: "perfis",
          titulo: "WLAN profiles and configuration",
          blocos: [
            { tipo: "texto", html: "Configuration is done through <strong>profiles</strong> that reference each other. Bound to the AP or AP group are the regulatory domain profile, AP system profile, wired port profile, radio profile and <strong>VAP</strong> profile; the VAP references the <strong>SSID</strong>, <strong>security</strong> and authentication profiles. Basic flow: AP onboarding → configure profiles → bind profiles." },
            { tipo: "definicoes", itens: [
              ["AP group", "Each AP joins <strong>one and only one</strong> group. AP-specific configuration takes priority over the group's."],
              ["Regulatory domain", "Country code: defines allowed power and channels."],
              ["SSID profile", "SSID name, SSID hiding, maximum STAs per VAP and hiding when the maximum is reached."],
              ["Security profile", "Policy: open, WPA, WPA2, WPA3, WPA-WPA2 or WPA2-WPA3."],
              ["VAP profile", "Forwarding mode and service VLAN; references the SSID and security profiles."]
            ]},
            { tipo: "codigo", titulo: "AP onboarding", codigo:
`<WAC> system-view
[WAC] wlan
[WAC-wlan] ap-group name group-name
[WAC] capwap source interface { loopback loopback-number | vlanif vlan-id }
[WAC] capwap source ip-address ip-address
[WAC] capwap dtls no-auth enable
[WAC-wlan] ap auth-mode { mac-auth | sn-auth | no-auth }
[WAC-wlan] ap-id ap-id [ type-id type-id | ap-type ap-type ] { ap-mac ap-mac | ap-sn ap-sn }
[WAC-wlan-ap-ap-id] ap-name ap-name
[WAC-wlan-ap-ap-id] ap-group ap-group
[WAC] display ap { all | ap-group ap-group }` },
            { tipo: "codigo", titulo: "Profiles and binding", codigo:
`[WAC-wlan] regulatory-domain-profile name profile-name
[WAC-wlan-regulatory-domain-profile-name] country-code country-code
[WAC-wlan] ssid-profile name profile-name
[WAC-wlan-ssid-prof-profile-name] ssid ssid
[WAC-wlan] security-profile name profile-name
[WAC-wlan-sec-prof-profile-name] security open
[WAC-wlan] vap-profile name profile-name
[WAC-wlan-vap-prof-profile-name] forward-mode { direct-forward | tunnel }
[WAC-wlan-vap-prof-profile-name] service-vlan { vlan-id vlan-id-value | vlan-pool pool-name }
[WAC-wlan-vap-prof-profile-name] security-profile profile-name
[WAC-wlan-vap-prof-profile-name] ssid-profile profile-name
[WAC-wlan] ap-group name group-name
[WAC-wlan-ap-group-group-name] vap-profile profile-name wlan wlan-id radio { radio-id | all }
[WAC] display vap { all | ssid ssid }` },
            { tipo: "lista", itens: [
              "The WAC accepts a <strong>VLANIF</strong> or <strong>loopback</strong> as the CAPWAP source interface; without it the APs cannot set up the tunnel.",
              "APs are added by offline import, automatic discovery or manual confirmation from the unauthorized list.",
              "The VAP profile can be bound to the group <strong>or to a specific AP</strong>.",
              "The SSID is case-sensitive: <code>ssid Employee</code> produces the name Employee."
            ]},
            { tipo: "prova", itens: [
              "SSID name command: <code>ssid name-of-the-ssid</code> (without the keyword name), in the SSID profile.",
              "A VAP profile can be bound to a group or to an AP: “only to a group” is false."
            ]}
          ]
        },
        {
          id: "exemplo",
          titulo: "Example: Layer 2 in-path with tunnel forwarding",
          blocos: [
            { tipo: "tabela", titulo: "The material's plan", cabecalho: ["Item", "Value"], linhas: [
              ["DHCP", "The WAC is the DHCP server and gateway for APs and STAs"],
              ["AP pool (management)", "VLAN 100: 10.1.100.2–10.1.100.254/24"],
              ["STA pool (service)", "VLAN 101: 10.1.101.2–10.1.101.254/24"],
              ["CAPWAP source", "VLANIF 100: 10.1.100.1/24"],
              ["AP group", "ap-group1 (VAP and regulatory domain)"],
              ["Regulatory domain", "domain, country CN"],
              ["SSID / security", "employee; WPA-WPA2 + PSK + AES, password a1234567"],
              ["VAP", "employee: tunnel, service VLAN 101"]
            ]},
            { tipo: "codigo", titulo: "Connectivity (WAC and switch)", codigo:
`[WAC] dhcp enable
[WAC] interface Vlanif 100
[WAC-Vlanif100] ip address 10.1.100.1 24
[WAC-Vlanif100] dhcp select interface
[WAC-Vlanif100] quit
[WAC] interface Vlanif 101
[WAC-Vlanif101] ip address 10.1.101.1 24
[WAC-Vlanif101] dhcp select interface
[WAC-Vlanif101] quit
[SW] vlan batch 100
[SW] interface gigabitethernet 0/0/1
[SW-GigabitEthernet0/0/1] port link-type trunk
[SW-GigabitEthernet0/0/1] port trunk pvid 100
[SW-GigabitEthernet0/0/1] port trunk allow-pass vlan 100
[SW-GigabitEthernet0/0/1] quit
[SW] interface gigabitethernet 0/0/2
[SW-GigabitEthernet0/0/2] port link-type trunk
[SW-GigabitEthernet0/0/2] port trunk allow-pass vlan 100
[WAC] vlan batch 100 101
[WAC] interface gigabitethernet 0/0/1
[WAC-GigabitEthernet0/0/1] port link-type trunk
[WAC-GigabitEthernet0/0/1] port trunk allow-pass vlan 100` },
            { tipo: "codigo", titulo: "AP onboarding and service", codigo:
`[WAC] capwap source interface vlanif 100
[WAC] wlan
[WAC-wlan] ap-group name ap-group1
[WAC-wlan-ap-group-ap-group1] quit
[WAC] capwap dtls no-auth enable
[WAC] wlan
[WAC-wlan] ap auth-mode mac-auth
[WAC-wlan] ap-id 0 ap-mac 00e0-fc44-4270
[WAC-wlan-ap-0] ap-name ap1
[WAC-wlan-ap-0] ap-group ap-group1
[WAC-wlan-ap-0] quit
[WAC] display ap all
[WAC-wlan] regulatory-domain-profile name domain
[WAC-wlan-regulate-domain-domain] country-code CN
[WAC-wlan-regulate-domain-domain] quit
[WAC-wlan] ssid-profile name employee
[WAC-wlan-ssid-prof-employee] ssid employee
[WAC-wlan-ssid-prof-employee] quit
[WAC-wlan] security-profile name employee
[WAC-wlan-sec-prof-employee] security wpa-wpa2 psk pass-phrase a1234567 aes
[WAC-wlan-sec-prof-employee] quit
[WAC-wlan] vap-profile name employee
[WAC-wlan-vap-prof-employee] forward-mode tunnel
[WAC-wlan-vap-prof-employee] service-vlan vlan-id 101
[WAC-wlan-vap-prof-employee] security-profile employee
[WAC-wlan-vap-prof-employee] ssid-profile employee
[WAC-wlan-vap-prof-employee] quit
[WAC-wlan] ap-group name ap-group1
[WAC-wlan-ap-group-ap-group1] vap-profile employee wlan 1 radio all
[WAC-wlan-ap-group-ap-group1] regulatory-domain-profile domain
[WAC-wlan] display vap ssid employee` },
            { tipo: "lista", itens: [
              "When you set the CAPWAP source, the system asks for the DTLS PSK, the Fit AP user name and password and the PSK of the offline management VAP.",
              "Because forwarding is through the tunnel, only VLAN 100 (management) crosses the trunks.",
              "In <code>display ap all</code>, State <strong>nor</strong> (normal) = AP online. In <code>display vap ssid employee</code>, Status <strong>ON</strong> = VAPs created on the radios."
            ]},
            { tipo: "alerta", html: "Inconsistencies in the material's example: (1) the AP is imported with MAC <code>00e0-fc44-4270</code>, but <code>display ap all</code> shows MAC <code>fa46-0442-0020</code>; use your AP's real MAC. (2) One prompt shows <code>[AC-wlan]</code> among the <code>[WAC-wlan]</code> ones. (3) The example uses <code>interface gigabitethernet 0/0/1</code> and the regulatory domain prompt <code>[WAC-wlan-regulate-domain-domain]</code>, unlike the general syntax. The exact form depends on model and version; check with <code>?</code>." },
            { tipo: "prova", itens: [
              "Order: connectivity and DHCP → CAPWAP source → group and AP → profiles (domain, SSID, security, VAP) → bind to the group → verify.",
              "State nor and Status ON mean success."
            ]}
          ]
        }
      ]
    },
//@pt:flashcards
    // Capítulo 19
    { id: "c19-f01", cap: "cap19", topico: "onboarding", frente: "Três etapas do funcionamento da WLAN centralizada?", verso: "Entrada do AP na rede, acesso do STA e encaminhamento de dados." },
    { id: "c19-f02", cap: "cap19", topico: "onboarding", frente: "Formas de o AP obter IP?", verso: "Estático, DHCP (a mais usada) ou SLAAC (só IPv6)." },
    { id: "c19-f03", cap: "cap19", topico: "onboarding", frente: "Que option do DHCP leva o IP do WAC ao AP?", verso: "Option 43 (IPv4); no DHCPv6, Option 52." },
    { id: "c19-f04", cap: "cap19", topico: "onboarding", frente: "Como funciona a descoberta do WAC por DNS?", verso: "O DHCP entrega o domínio do WAC (Option 15 ou 24); o AP acrescenta o prefixo huawei-wlan-controller e consulta o DNS." },
    { id: "c19-f05", cap: "cap19", topico: "onboarding", frente: "Critérios do AP para escolher o WAC?", verso: "Mais APs suportados; empate, mais STAs suportados; empate, menor IP." },
    { id: "c19-f06", cap: "cap19", topico: "controle-ap", frente: "Modos de autenticação do AP no WAC?", verso: "MAC (padrão), SN e sem autenticação." },
    { id: "c19-f07", cap: "cap19", topico: "controle-ap", frente: "O que acontece com um AP não importado e fora da lista branca?", verso: "Vai para a lista de não autorizados e só entra se for confirmado manualmente." },
    { id: "c19-f08", cap: "cap19", topico: "controle-ap", frente: "Modos de upgrade do AP?", verso: "AC (baixa do WAC, sem servidor de arquivos), FTP (sem segurança) e SFTP (alta segurança)." },
    { id: "c19-f09", cap: "cap19", topico: "controle-ap", frente: "Echo e Keepalive testam quais túneis CAPWAP?", verso: "Echo: túnel de controle (UDP 5246). Keepalive: túnel de dados (UDP 5247)." },
    { id: "c19-f10", cap: "cap19", topico: "controle-ap", frente: "Valores padrão do heartbeat CAPWAP?", verso: "Intervalo de 25 s e 6 tentativas." },
    { id: "c19-f11", cap: "cap19", topico: "sta", frente: "Três fases do acesso do STA?", verso: "Varredura, autenticação de enlace e associação." },
    { id: "c19-f12", cap: "cap19", topico: "sta", frente: "Varredura ativa x passiva?", verso: "Ativa: o STA envia Probe Request (com ou sem SSID). Passiva: o STA escuta os Beacons dos APs (economiza energia)." },
    { id: "c19-f13", cap: "cap19", topico: "sta", frente: "Dois mecanismos de autenticação de enlace do 802.11?", verso: "Open system (sem autenticação) e shared-key (desafio cifrado; exige WEP)." },
    { id: "c19-f14", cap: "cap19", topico: "encaminhamento", frente: "Encaminhamento direto x por túnel?", verso: "Direto (local): o AP manda os dados direto à rede. Por túnel (centralizado): os dados vão pelo túnel CAPWAP até o WAC." },
    { id: "c19-f15", cap: "cap19", topico: "perfis", frente: "Quantos grupos de APs um AP pode ter?", verso: "Um e só um. Configuração específica do AP tem prioridade sobre a do grupo." },
    { id: "c19-f16", cap: "cap19", topico: "perfis", frente: "Para que serve o perfil de domínio regulatório?", verso: "Define o código do país, que determina potência e canais permitidos." },
    { id: "c19-f17", cap: "cap19", topico: "perfis", frente: "O que se configura no perfil VAP?", verso: "Modo de encaminhamento, VLAN de serviço e a ligação dos perfis SSID e de segurança." },
    { id: "c19-f18", cap: "cap19", topico: "perfis", frente: "Comando para definir o SSID Employee?", verso: "No perfil SSID: ssid Employee (o nome diferencia maiúsculas)." },
    { id: "c19-f19", cap: "cap19", topico: "perfis", frente: "Comando que liga o VAP aos rádios do grupo?", verso: "vap-profile employee wlan 1 radio all (na visão do ap-group)." },
    { id: "c19-f20", cap: "cap19", topico: "exemplo", frente: "Como confirmar que o AP entrou e que as VAPs foram criadas?", verso: "display ap all com State nor; display vap ssid employee com Status ON." },
//@en:flashcards
    // Chapter 19
    { id: "c19-f01", cap: "cap19", topico: "onboarding", frente: "Three stages of how a centralized WLAN works?", verso: "AP onboarding, STA access and data forwarding." },
    { id: "c19-f02", cap: "cap19", topico: "onboarding", frente: "Ways for an AP to get an IP?", verso: "Static, DHCP (the most used) or SLAAC (IPv6 only)." },
    { id: "c19-f03", cap: "cap19", topico: "onboarding", frente: "Which DHCP option carries the WAC IP to the AP?", verso: "Option 43 (IPv4); with DHCPv6, Option 52." },
    { id: "c19-f04", cap: "cap19", topico: "onboarding", frente: "How does WAC discovery through DNS work?", verso: "DHCP delivers the WAC domain name (Option 15 or 24); the AP adds the prefix huawei-wlan-controller and queries DNS." },
    { id: "c19-f05", cap: "cap19", topico: "onboarding", frente: "The AP's criteria for choosing a WAC?", verso: "Most APs supported; tie, most STAs supported; tie, lowest IP." },
    { id: "c19-f06", cap: "cap19", topico: "controle-ap", frente: "AP authentication modes on the WAC?", verso: "MAC (default), SN and no authentication." },
    { id: "c19-f07", cap: "cap19", topico: "controle-ap", frente: "What happens to an AP that was not imported and is not whitelisted?", verso: "It goes to the unauthorized list and only gets in if confirmed manually." },
    { id: "c19-f08", cap: "cap19", topico: "controle-ap", frente: "AP upgrade modes?", verso: "AC (downloads from the WAC, no file server), FTP (no security) and SFTP (high security)." },
    { id: "c19-f09", cap: "cap19", topico: "controle-ap", frente: "Which CAPWAP tunnels do Echo and Keepalive test?", verso: "Echo: control tunnel (UDP 5246). Keepalive: data tunnel (UDP 5247)." },
    { id: "c19-f10", cap: "cap19", topico: "controle-ap", frente: "Default CAPWAP heartbeat values?", verso: "25 s interval and 6 attempts." },
    { id: "c19-f11", cap: "cap19", topico: "sta", frente: "Three phases of STA access?", verso: "Scanning, link authentication and association." },
    { id: "c19-f12", cap: "cap19", topico: "sta", frente: "Active vs. passive scanning?", verso: "Active: the STA sends a Probe Request (with or without SSID). Passive: the STA listens to the APs' Beacons (saves power)." },
    { id: "c19-f13", cap: "cap19", topico: "sta", frente: "Two 802.11 link authentication mechanisms?", verso: "Open system (no authentication) and shared-key (encrypted challenge; requires WEP)." },
    { id: "c19-f14", cap: "cap19", topico: "encaminhamento", frente: "Direct vs. tunnel forwarding?", verso: "Direct (local): the AP sends data straight to the network. Tunnel (centralized): data goes through the CAPWAP tunnel to the WAC." },
    { id: "c19-f15", cap: "cap19", topico: "perfis", frente: "How many AP groups can an AP belong to?", verso: "One and only one. AP-specific configuration takes priority over the group's." },
    { id: "c19-f16", cap: "cap19", topico: "perfis", frente: "What is the regulatory domain profile for?", verso: "It sets the country code, which determines the allowed power and channels." },
    { id: "c19-f17", cap: "cap19", topico: "perfis", frente: "What is configured in the VAP profile?", verso: "Forwarding mode, service VLAN and the binding of the SSID and security profiles." },
    { id: "c19-f18", cap: "cap19", topico: "perfis", frente: "Command to set the SSID Employee?", verso: "In the SSID profile: ssid Employee (the name is case-sensitive)." },
    { id: "c19-f19", cap: "cap19", topico: "perfis", frente: "Command that binds the VAP to the group's radios?", verso: "vap-profile employee wlan 1 radio all (in the ap-group view)." },
    { id: "c19-f20", cap: "cap19", topico: "exemplo", frente: "How do you confirm the AP is online and the VAPs were created?", verso: "display ap all with State nor; display vap ssid employee with Status ON." },
//@pt:questoes
    // Capítulo 19
    { id: "c19-q01", cap: "cap19", topico: "perfis", tipo: "vf", fonte: "Quiz do material",
      enunciado: "Um perfil VAP só pode ser ligado a um grupo de APs, nunca a um AP específico.",
      correta: false,
      explicacao: "Falso. Os perfis podem ser ligados a um grupo ou a um AP específico; a configuração específica do AP tem prioridade." },
    { id: "c19-q02", cap: "cap19", topico: "perfis", tipo: "unica", fonte: "Quiz do material",
      enunciado: "Um engenheiro configura serviços WLAN básicos num WAC Huawei e precisa que o nome da rede sem fio seja Employee. Qual configuração está correta?",
      opcoes: ["[WAC-wlan-ssid-prof-employee] ssid employee", "[WAC-wlan-ssid-prof-employee] ssid Employee", "[WAC-wlan-ssid-prof-employee] ssid name employee", "[WAC-wlan-ssid-prof-employee] ssid name Employee"], correta: [1],
      explicacao: "O comando é <code>ssid</code> seguido do nome, que diferencia maiúsculas. Não existe a palavra-chave <code>name</code> nesse comando." },
    { id: "c19-q03", cap: "cap19", topico: "onboarding", tipo: "multipla", fonte: "Quiz do material",
      enunciado: "Na arquitetura centralizada, sobre a entrada dos Fit APs no WAC, quais afirmações estão corretas?",
      opcoes: ["APs obtêm IP por configuração estática ou DHCP", "O WAC gerencia e controla os APs pelo túnel CAPWAP", "APs descobrem WACs em modo estático ou dinâmico", "WAC e APs trocam mensagens Echo para testar os túneis de controle e de dados"], correta: [0, 1, 2],
      explicacao: "Resposta ABC. Echo testa só o túnel de controle; o túnel de dados é testado por Keepalive." },
    { id: "c19-q04", cap: "cap19", topico: "onboarding", tipo: "lacuna", fonte: "Gerada a partir do material",
      enunciado: "Na descoberta do WAC por DHCP em IPv4, o servidor DHCP envia o IP do WAC na Option ______.",
      correta: ["43"],
      explicacao: "Option 43 em IPv4 (Option 52 no DHCPv6). A Option 15 leva o domínio do WAC, usado na descoberta por DNS." },
    { id: "c19-q05", cap: "cap19", topico: "onboarding", tipo: "unica", fonte: "Gerada a partir do material",
      enunciado: "Um AP recebe Discovery Response de vários WACs. Qual é o primeiro critério para escolher o WAC?",
      opcoes: ["Menor endereço IP", "Maior número de APs suportados", "Maior número de STAs suportados", "Primeira resposta recebida"], correta: [1],
      explicacao: "Ordem: mais APs suportados → mais STAs suportados → menor IP." },
    { id: "c19-q06", cap: "cap19", topico: "controle-ap", tipo: "unica", fonte: "Gerada a partir do material",
      enunciado: "Qual mensagem verifica a conectividade do túnel de dados CAPWAP?",
      opcoes: ["Echo", "Keepalive", "Join Request", "Configuration Update"], correta: [1],
      explicacao: "Keepalive (UDP 5247) testa o túnel de dados; Echo (UDP 5246) testa o de controle." },
    { id: "c19-q07", cap: "cap19", topico: "controle-ap", tipo: "vf", fonte: "Gerada a partir do material",
      enunciado: "O modo de autenticação de AP padrão no WAC é a autenticação por MAC.",
      correta: true,
      explicacao: "Verdadeiro. Os modos são MAC (padrão), SN e sem autenticação (<code>ap auth-mode</code>)." },
    { id: "c19-q08", cap: "cap19", topico: "sta", tipo: "unica", fonte: "Gerada a partir do material",
      enunciado: "Qual é a ordem das fases de acesso do STA?",
      opcoes: ["Associação → varredura → autenticação de enlace", "Varredura → autenticação de enlace → associação", "Autenticação de enlace → varredura → associação", "Varredura → associação → autenticação de enlace"], correta: [1],
      explicacao: "O STA primeiro encontra as redes (varredura), autentica o enlace e então se associa." },
    { id: "c19-q09", cap: "cap19", topico: "sta", tipo: "unica", fonte: "Gerada a partir do material",
      enunciado: "Qual método de autenticação de enlace exige a política de segurança WEP estática?",
      opcoes: ["Open system", "Shared-key", "WPA3", "802.1X"], correta: [1],
      explicacao: "A shared-key usa um desafio cifrado com a chave pré-configurada e só funciona com WEP." },
    { id: "c19-q10", cap: "cap19", topico: "encaminhamento", tipo: "unica", fonte: "Gerada a partir do material",
      enunciado: "Em qual modo os dados de serviço passam pelo túnel CAPWAP até o WAC?",
      opcoes: ["Encaminhamento direto", "Encaminhamento por túnel", "Modo bridge do Fat AP", "Varredura passiva"], correta: [1],
      explicacao: "No encaminhamento por túnel (centralizado), dados e gerenciamento passam pelo WAC." },
    { id: "c19-q11", cap: "cap19", topico: "perfis", tipo: "lacuna", fonte: "Gerada a partir do material",
      enunciado: "No perfil VAP, o comando <code>forward-mode ______</code> configura o encaminhamento direto.",
      correta: ["direct-forward"],
      explicacao: "<code>forward-mode { direct-forward | tunnel }</code>." },
    { id: "c19-q12", cap: "cap19", topico: "exemplo", tipo: "multipla", fonte: "Gerada a partir do material",
      enunciado: "No exemplo do material (camada 2 in-path, encaminhamento por túnel), quais afirmações estão corretas?",
      opcoes: ["O WAC é o servidor DHCP de APs e STAs", "Só a VLAN de gerenciamento 100 precisa passar pelos troncos", "A VLAN de serviço é a 101", "O AP usa autenticação SN"], correta: [0, 1, 2],
      explicacao: "O exemplo usa <code>ap auth-mode mac-auth</code> e importa o AP pelo MAC." },
//@en:questoes
    // Chapter 19
    { id: "c19-q01", cap: "cap19", topico: "perfis", tipo: "vf", fonte: "Material quiz",
      enunciado: "A VAP profile can be bound only to an AP group, never to a single AP.",
      correta: false,
      explicacao: "False. Profiles can be bound to a group or to a specific AP; AP-specific configuration takes priority." },
    { id: "c19-q02", cap: "cap19", topico: "perfis", tipo: "unica", fonte: "Material quiz",
      enunciado: "An engineer is configuring basic WLAN services on a Huawei WAC and needs the wireless network name to be Employee. Which configuration is correct?",
      opcoes: ["[WAC-wlan-ssid-prof-employee] ssid employee", "[WAC-wlan-ssid-prof-employee] ssid Employee", "[WAC-wlan-ssid-prof-employee] ssid name employee", "[WAC-wlan-ssid-prof-employee] ssid name Employee"], correta: [1],
      explicacao: "The command is <code>ssid</code> followed by the name, which is case-sensitive. There is no <code>name</code> keyword in this command." },
    { id: "c19-q03", cap: "cap19", topico: "onboarding", tipo: "multipla", fonte: "Material quiz",
      enunciado: "In the centralized architecture, which statements about Fit AP onboarding on the WAC are true?",
      opcoes: ["APs obtain IPs through static configuration or DHCP", "The WAC manages and controls APs through the CAPWAP tunnel", "APs discover WACs in static or dynamic mode", "The WAC and APs exchange Echo messages to test both the control and data tunnels"], correta: [0, 1, 2],
      explicacao: "Answer ABC. Echo tests only the control tunnel; the data tunnel is tested by Keepalive." },
    { id: "c19-q04", cap: "cap19", topico: "onboarding", tipo: "lacuna", fonte: "Generated from the material",
      enunciado: "For WAC discovery through DHCP over IPv4, the DHCP server sends the WAC IP in Option ______.",
      correta: ["43"],
      explicacao: "Option 43 for IPv4 (Option 52 for DHCPv6). Option 15 carries the WAC domain name, used for DNS discovery." },
    { id: "c19-q05", cap: "cap19", topico: "onboarding", tipo: "unica", fonte: "Generated from the material",
      enunciado: "An AP receives Discovery Responses from several WACs. What is the first criterion for choosing the WAC?",
      opcoes: ["Lowest IP address", "Highest number of APs supported", "Highest number of STAs supported", "First response received"], correta: [1],
      explicacao: "Order: most APs supported → most STAs supported → lowest IP." },
    { id: "c19-q06", cap: "cap19", topico: "controle-ap", tipo: "unica", fonte: "Generated from the material",
      enunciado: "Which message checks the connectivity of the CAPWAP data tunnel?",
      opcoes: ["Echo", "Keepalive", "Join Request", "Configuration Update"], correta: [1],
      explicacao: "Keepalive (UDP 5247) tests the data tunnel; Echo (UDP 5246) tests the control tunnel." },
    { id: "c19-q07", cap: "cap19", topico: "controle-ap", tipo: "vf", fonte: "Generated from the material",
      enunciado: "The default AP authentication mode on the WAC is MAC address authentication.",
      correta: true,
      explicacao: "True. The modes are MAC (default), SN and no authentication (<code>ap auth-mode</code>)." },
    { id: "c19-q08", cap: "cap19", topico: "sta", tipo: "unica", fonte: "Generated from the material",
      enunciado: "What is the order of the STA access phases?",
      opcoes: ["Association → scanning → link authentication", "Scanning → link authentication → association", "Link authentication → scanning → association", "Scanning → association → link authentication"], correta: [1],
      explicacao: "The STA first finds the networks (scanning), authenticates the link and then associates." },
    { id: "c19-q09", cap: "cap19", topico: "sta", tipo: "unica", fonte: "Generated from the material",
      enunciado: "Which link authentication method requires the static WEP security policy?",
      opcoes: ["Open system", "Shared-key", "WPA3", "802.1X"], correta: [1],
      explicacao: "Shared-key uses a challenge encrypted with the preconfigured key and only works with WEP." },
    { id: "c19-q10", cap: "cap19", topico: "encaminhamento", tipo: "unica", fonte: "Generated from the material",
      enunciado: "In which mode does service data go through the CAPWAP tunnel to the WAC?",
      opcoes: ["Direct forwarding", "Tunnel forwarding", "Fat AP bridge mode", "Passive scanning"], correta: [1],
      explicacao: "With tunnel (centralized) forwarding, data and management go through the WAC." },
    { id: "c19-q11", cap: "cap19", topico: "perfis", tipo: "lacuna", fonte: "Generated from the material",
      enunciado: "In the VAP profile, the command <code>forward-mode ______</code> sets direct forwarding.",
      correta: ["direct-forward"],
      explicacao: "<code>forward-mode { direct-forward | tunnel }</code>." },
    { id: "c19-q12", cap: "cap19", topico: "exemplo", tipo: "multipla", fonte: "Generated from the material",
      enunciado: "In the material's example (Layer 2 in-path, tunnel forwarding), which statements are correct?",
      opcoes: ["The WAC is the DHCP server for APs and STAs", "Only management VLAN 100 needs to cross the trunks", "The service VLAN is 101", "The AP uses SN authentication"], correta: [0, 1, 2],
      explicacao: "The example uses <code>ap auth-mode mac-auth</code> and imports the AP by MAC." },
//@pt:glossario
    { termo: "Option 43", nome: "Opção DHCP 43", definicao: "Leva ao AP a lista de IPs IPv4 do WAC para a descoberta por DHCP (no DHCPv6, Option 52).", cap: "cap19" },
    { termo: "DTLS", nome: "Datagram Transport Layer Security", definicao: "Cifração opcional dos túneis CAPWAP.", cap: "cap19" },
    { termo: "Beacon / Probe", nome: "Beacon frame / Probe Request e Response", definicao: "Beacon: anúncio periódico do AP (varredura passiva). Probe: pedido e resposta da varredura ativa.", cap: "cap19" },
    { termo: "WEP", nome: "Wired Equivalent Privacy", definicao: "Política de segurança estática exigida pela autenticação de enlace shared-key.", cap: "cap19" },
    { termo: "VAP profile", nome: "Perfil VAP", definicao: "Define modo de encaminhamento e VLAN de serviço e referencia os perfis SSID e de segurança.", cap: "cap19" },
//@en:glossario
    { termo: "Option 43", nome: "DHCP Option 43", definicao: "Carries the WAC IPv4 address list to the AP for DHCP discovery (with DHCPv6, Option 52).", cap: "cap19" },
    { termo: "DTLS", nome: "Datagram Transport Layer Security", definicao: "Optional encryption of CAPWAP tunnels.", cap: "cap19" },
    { termo: "Beacon / Probe", nome: "Beacon frame / Probe Request and Response", definicao: "Beacon: the AP's periodic advertisement (passive scanning). Probe: request and reply of active scanning.", cap: "cap19" },
    { termo: "WEP", nome: "Wired Equivalent Privacy", definicao: "Static security policy required by shared-key link authentication.", cap: "cap19" },
    { termo: "VAP profile", nome: "VAP profile", definicao: "Sets the forwarding mode and service VLAN and references the SSID and security profiles.", cap: "cap19" },
//@pt:comandos
    { tema: "WLAN (WAC + Fit AP)", cap: "cap19", itens: [
      { cmd: "wlan", desc: "Entra na visão WLAN." },
      { cmd: "capwap source interface vlanif 100", desc: "Interface de origem do CAPWAP (VLANIF ou loopback)." },
      { cmd: "capwap dtls no-auth enable", desc: "Sessões DTLS do CAPWAP sem autenticação (implantação)." },
      { cmd: "ap-group name ap-group1", desc: "Cria o grupo de APs." },
      { cmd: "ap auth-mode mac-auth", desc: "Modo de autenticação do AP (mac-auth, sn-auth, no-auth)." },
      { cmd: "ap-id 0 ap-mac 00e0-fc44-4270", desc: "Importa o AP offline pelo MAC." },
      { cmd: "ap-name ap1", desc: "Nome do AP (visão do AP)." },
      { cmd: "ap-group ap-group1", desc: "Coloca o AP no grupo (visão do AP)." },
      { cmd: "regulatory-domain-profile name domain", desc: "Perfil de domínio regulatório." },
      { cmd: "country-code CN", desc: "Código do país." },
      { cmd: "ssid-profile name employee", desc: "Perfil SSID." },
      { cmd: "ssid employee", desc: "Nome do SSID (diferencia maiúsculas)." },
      { cmd: "security-profile name employee", desc: "Perfil de segurança." },
      { cmd: "security wpa-wpa2 psk pass-phrase a1234567 aes", desc: "Política WPA-WPA2 com PSK e AES." },
      { cmd: "vap-profile name employee", desc: "Perfil VAP." },
      { cmd: "forward-mode tunnel", desc: "Encaminhamento por túnel (ou direct-forward)." },
      { cmd: "service-vlan vlan-id 101", desc: "VLAN de serviço." },
      { cmd: "vap-profile employee wlan 1 radio all", desc: "Liga o VAP a todos os rádios do grupo." },
      { cmd: "display ap all", desc: "APs e estado (nor = normal)." },
      { cmd: "display vap ssid employee", desc: "VAPs do SSID (Status ON)." }
    ]},
//@en:comandos
    { tema: "WLAN (WAC + Fit AP)", cap: "cap19", itens: [
      { cmd: "wlan", desc: "Enters the WLAN view." },
      { cmd: "capwap source interface vlanif 100", desc: "CAPWAP source interface (VLANIF or loopback)." },
      { cmd: "capwap dtls no-auth enable", desc: "CAPWAP DTLS sessions without authentication (deployment)." },
      { cmd: "ap-group name ap-group1", desc: "Creates the AP group." },
      { cmd: "ap auth-mode mac-auth", desc: "AP authentication mode (mac-auth, sn-auth, no-auth)." },
      { cmd: "ap-id 0 ap-mac 00e0-fc44-4270", desc: "Imports the AP offline by MAC." },
      { cmd: "ap-name ap1", desc: "AP name (AP view)." },
      { cmd: "ap-group ap-group1", desc: "Puts the AP in the group (AP view)." },
      { cmd: "regulatory-domain-profile name domain", desc: "Regulatory domain profile." },
      { cmd: "country-code CN", desc: "Country code." },
      { cmd: "ssid-profile name employee", desc: "SSID profile." },
      { cmd: "ssid employee", desc: "SSID name (case-sensitive)." },
      { cmd: "security-profile name employee", desc: "Security profile." },
      { cmd: "security wpa-wpa2 psk pass-phrase a1234567 aes", desc: "WPA-WPA2 policy with PSK and AES." },
      { cmd: "vap-profile name employee", desc: "VAP profile." },
      { cmd: "forward-mode tunnel", desc: "Tunnel forwarding (or direct-forward)." },
      { cmd: "service-vlan vlan-id 101", desc: "Service VLAN." },
      { cmd: "vap-profile employee wlan 1 radio all", desc: "Binds the VAP to all radios in the group." },
      { cmd: "display ap all", desc: "APs and state (nor = normal)." },
      { cmd: "display vap ssid employee", desc: "VAPs of the SSID (Status ON)." }
    ]},
//@pt:comparacoes
    { titulo: "Descoberta do WAC pelo AP", cap: "cap19", cabecalho: ["Modo", "Como o AP descobre", "Pré-requisito"], linhas: [
      ["Estático", "Lista de IPs de WAC configurada no AP", "Configurar o AP"],
      ["DHCP", "IP do WAC na Option 43 (DHCPv6: 52)", "Servidor DHCP"],
      ["DNS", "Domínio na Option 15 (DHCPv6: 24) + prefixo huawei-wlan-controller", "Servidores DHCP e DNS"],
      ["Broadcast", "Discovery Request em broadcast", "WAC e AP no mesmo domínio de broadcast"]
    ]},
//@en:comparacoes
    { titulo: "WAC discovery by the AP", cap: "cap19", cabecalho: ["Mode", "How the AP discovers", "Prerequisite"], linhas: [
      ["Static", "WAC IP list configured on the AP", "Configure the AP"],
      ["DHCP", "WAC IP in Option 43 (DHCPv6: 52)", "DHCP server"],
      ["DNS", "Domain name in Option 15 (DHCPv6: 24) + prefix huawei-wlan-controller", "DHCP and DNS servers"],
      ["Broadcast", "Broadcast Discovery Request", "WAC and AP in the same broadcast domain"]
    ]},
