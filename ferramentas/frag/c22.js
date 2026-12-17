//@pt:capitulos
    /* ============================== CAPÍTULO 22 ============================== */
    {
      id: "cap22",
      numero: 22,
      titulo: "Troubleshooting de redes",
      fonte: "HCIA-Datacom V2.0, curso “Network Troubleshooting”",
      introducao: "O procedimento geral de troubleshooting (gravidade, coleta de informações, localização, correção, verificação), os comandos de manutenção (display, ping, tracert) e casos típicos: falha ao obter IP, falha de comunicação na mesma VLAN, falha de ping, AP que não entra no WAC e STA que não acessa a WLAN.",
      topicos: [
        {
          id: "procedimento",
          titulo: "Procedimento geral de troubleshooting",
          blocos: [
            { tipo: "texto", html: "Falha de rede é quando a rede deixa de entregar funções essenciais e afeta os serviços; para o usuário, qualquer coisa que atrapalhe o serviço é falha. Sintomas comuns: alarme, loop, serviço inalcançável, interrupção, interrupção transitória, perda de pacotes, anomalia ou flapping de protocolo, anomalia de roteamento. Categorias: hardware, configuração, rede, desempenho, software, interconexão e outras." },
            { tipo: "lista", titulo: "Cinco passos", ordenada: true, itens: [
              "<strong>Determinar a gravidade</strong>: todos os usuários afetados? Verifique outros dispositivos ligados ao mesmo equipamento superior. Só alguns? Veja o tipo de serviço e se afetados e normais estão na mesma porta.",
              "<strong>Coletar informações</strong>: topologia (vizinhos e interfaces), estado antes/depois e logs, sintomas e hora, modelo/versão/estado do hardware e <code>display current-configuration</code>.",
              "<strong>Localizar a causa</strong>.",
              "<strong>Corrigir</strong>: isolar a falha para não espalhar; hardware → reiniciar ou trocar a peça; configuração → corrigir dados ou atualizar o software.",
              "<strong>Verificar o serviço</strong>: confirmar que voltou, que não surgiram novos problemas e escrever o relatório."
            ]},
            { tipo: "tabela", titulo: "Níveis de gravidade", cabecalho: ["Nível", "Alcance"], linhas: [
              ["Crítico", "Queda de serviço em larga escala em toda a área"],
              ["Grave (major)", "Sites médios ou alguns sites VIP"],
              ["Leve (minor)", "Sites pequenos"],
              ["Aviso (warning)", "Sites esparsos ou cobertura degradada"]
            ]},
            { tipo: "tabela", titulo: "Localização preliminar", cabecalho: ["Sintoma", "Causa provável"], linhas: [
              ["Falha em um dispositivo", "Terminal ou cabo, porta do switch, alimentação"],
              ["Falha em vários dispositivos", "Dispositivo superior com falha ou configuração errada"],
              ["Falha em todos", "Dispositivo ou linha com falha, ataque à rede"]
            ]},
            { tipo: "definicoes", itens: [
              ["Observação", "Olhar alarmes, LEDs e sinais visíveis."],
              ["Eliminação", "Software: desligar uma função suspeita e ver se a falha some. Hardware: trocar a placa suspeita."],
              ["Comparação", "Comparar com um componente ou situação normal."],
              ["Troca (swap)", "Trocar o componente suspeito por um bom e comparar o antes e o depois."]
            ]},
            { tipo: "prova", itens: [
              "Ordem dos cinco passos.",
              "Quatro métodos de localização: observação, eliminação, comparação e troca."
            ]}
          ]
        },
        {
          id: "comandos",
          titulo: "Comandos de manutenção: display, ping e tracert",
          blocos: [
            { tipo: "tabela", titulo: "Comandos display", cabecalho: ["Comando", "Mostra"], linhas: [
              ["display diagnostic-information", "Informação básica juntando vários display (version, current-configuration...)"],
              ["display device", "Tipo e estado dos componentes"],
              ["display interface", "Interfaces: falhas de interconexão e perdas"],
              ["display version", "Versão e capacidade das memórias"],
              ["display patch-information", "Patch instalado"],
              ["display elabel", "Etiqueta eletrônica (hardware)"],
              ["display health", "Temperatura, fontes, ventiladores, consumo, CPU, memória e storage"],
              ["display cpu-usage / display memory-usage", "Uso de CPU / memória"],
              ["display current-configuration / display saved-configuration", "Configuração atual (aceita expressão regular) / de inicialização"],
              ["display clock", "Data e hora"],
              ["display logfile buffer / display diag-logfile buffer", "Logs de usuário / de diagnóstico (na visão de diagnóstico)"],
              ["display trapbuffer", "Alarmes no buffer de traps"],
              ["display ap run-info / display ap all", "Operação e estado dos APs"],
              ["display access-user / display station", "Usuários de acesso"]
            ]},
            { tipo: "codigo", titulo: "ping e tracert", codigo:
`ping [-a source-ip-address | -c count | -f | -s packetsize | -t timeout] host
tracert [ -a source-ip-address | -f first-ttl | -m max-ttl | -q nqueries | -w timeout ] host` },
            { tipo: "tabela", titulo: "Parâmetros", cabecalho: ["Parâmetro", "ping", "tracert"], linhas: [
              ["-a", "IP de origem (padrão: interface de saída)", "IP de origem"],
              ["-c", "Quantidade de Echo Request (padrão <strong>5</strong>)", "—"],
              ["-f", "Não fragmentar (maior que o MTU = descartado)", "TTL inicial"],
              ["-s", "Tamanho do Echo Request (sem cabeçalhos IP e ICMP)", "—"],
              ["-t", "Timeout da resposta (padrão <strong>2 s</strong>)", "—"],
              ["-m", "—", "TTL máximo"],
              ["-q", "—", "Sondas UDP por vez"],
              ["-w", "—", "Timeout da resposta (timeout = *)"]
            ]},
            { tipo: "texto", html: "Use o <strong>ping</strong> para testar a conectividade e, se falhar, o <strong>tracert</strong> para achar onde o caminho quebra." },
            { tipo: "prova", itens: [
              "ping -c padrão 5 e -t padrão 2 s.",
              "No tracert, * indica timeout num salto."
            ]}
          ]
        },
        {
          id: "ip-vlan",
          titulo: "Falha ao obter IP e falha na mesma VLAN",
          blocos: [
            { tipo: "texto", html: "Na rede cabeada, siga a ordem: o terminal obteve IP? → fala com os vizinhos da mesma sub-rede (camada 2)? → alcança a rede externa (ping)? Na sem fio, primeiro o AP precisa estar no WAC; depois verifique o serviço WLAN." },
            { tipo: "lista", titulo: "Terminal sem IP (servidor DHCP no dispositivo)", ordenada: true, itens: [
              "<strong>Link</strong> cliente–servidor: interface física Up com erros subindo → trocar o cabo; VLANIF Down → criar a VLAN e permitir a VLAN nas interfaces.",
              "<strong>Configuração DHCP</strong> (pool global ou de interface): conferir com <code>display this</code> na VLANIF.",
              "<strong>Endereços livres</strong>: em <code>display ip pool</code>, se <strong>Idle = 0</strong> o pool acabou."
            ]},
            { tipo: "codigo", titulo: "Verificações", codigo:
`[HUAWEI] display interface brief | include up
[HUAWEI] interface vlanif 10
[HUAWEI-Vlanif10] display this
<HUAWEI> display ip pool interface vlanif10` },
            { tipo: "tabela", titulo: "Pool sem endereços livres", cabecalho: ["Solução", "Pool de interface", "Pool global"], linhas: [
              ["Mais endereços", "Máscara mais curta; mais VLANs (mais pools); mais servidores DHCP", "Idem"],
              ["Lease menor", "<code>dhcp server lease</code> na visão da interface", "<code>lease</code> na visão do pool global"]
            ]},
            { tipo: "lista", titulo: "Usuários da mesma VLAN não se comunicam", itens: [
              "Causas: link com falha, interface desligada ou danificada, MAC aprendido errado, isolamento de porta, ARP estático errado no host, mapeamento interface–MAC errado.",
              "Passos: interfaces de entrada e saída <strong>Up</strong> → VLAN <strong>criada</strong> (<code>display vlan 10</code>) → interfaces <strong>na VLAN</strong> e com tipo correto → estado STP <strong>FORWARDING</strong> (<code>display stp brief</code>)."
            ]},
            { tipo: "prova", itens: [
              "Idle = 0 em display ip pool = pool esgotado.",
              "Na mesma VLAN, porta em DISCARDING no STP descarta os pacotes."
            ]}
          ]
        },
        {
          id: "ping",
          titulo: "Falha de ping entre vizinhos",
          blocos: [
            { tipo: "texto", html: "Causas possíveis: parâmetros errados no ping, configuração errada, link físico anormal, problema de rotas, ARP errado, IP do outro lado em lista negra, anomalia de envio ou recepção. O material foca no ping entre dispositivos <strong>diretamente ligados</strong>." },
            { tipo: "lista", titulo: "Verificações em ordem", ordenada: true, itens: [
              "<strong>Configuração</strong>: o IP do PC está na mesma rede da VLANIF da sua VLAN? Entre equipamentos, tipos de porta e VLANs iguais nas duas pontas e VLANIFs na mesma rede (<code>display port vlan</code>, <code>display ip interface brief</code>).",
              "<strong>Link físico</strong>: cabo e porta corretos; a VLANIF precisa estar Up (se está Down, nenhuma porta da VLAN está Up). Com tudo Up, veja se STP ou Smart Link bloqueou a porta (DISCARDING).",
              "<strong>Rotas</strong>: terminal com gateway correto; equipamento com rota de volta (<code>display ip routing-table 192.168.1.11</code>; Proto Direct = rota direta).",
              "<strong>ARP</strong>: <code>display arp</code> aprendeu o vizinho? A interface do MAC em <code>display mac-address</code> é a mesma da entrada ARP? Se não, procure loop ou conflito de MAC."
            ]},
            { tipo: "codigo", titulo: "Comandos usados", codigo:
`<HUAWEI> display port vlan
<HUAWEI> display ip interface brief
<HUAWEI> display interface brief
<HUAWEI> display stp brief
<HUAWEI> display ip routing-table 192.168.1.11
<HUAWEI> display arp | include 192.168.1.11
<HUAWEI> display mac-address 4c1f-cc2f-3634` },
            { tipo: "prova", itens: [
              "Ordem: configuração → link → rotas → ARP.",
              "VLANIF Down = nenhuma porta da VLAN Up."
            ]}
          ]
        },
        {
          id: "wlan",
          titulo: "AP que não entra no WAC e STA que não acessa",
          blocos: [
            { tipo: "lista", titulo: "Causas de falha de entrada do AP", itens: [
              "AP sem IP ou com IP estático errado.",
              "Rede entre AP e WAC interrompida por configuração errada.",
              "Falha na autenticação por MAC ou SN.",
              "Número de APs no limite da <strong>licença</strong>.",
              "AP com defeito."
            ]},
            { tipo: "tabela", titulo: "Estados do AP em display ap all", cabecalho: ["Estado", "Significado"], linhas: [
              ["normal (nor)", "AP online"],
              ["standby", "AP no WAC reserva"],
              ["idle", "Estado inicial (ex.: adicionado offline); confira a ligação física"],
              ["download", "AP fazendo upgrade; espere"],
              ["fault", "AP não conseguiu entrar"],
              ["unauth", "Falhou na autenticação"],
              ["committing", "WAC entregando os serviços"],
              ["config-failed", "Falha na configuração inicial"],
              ["name-conflicted", "Nome repetido"],
              ["ver-mismatch", "Versão do AP incompatível com a do WAC"]
            ]},
            { tipo: "codigo", titulo: "Investigar a entrada do AP", codigo:
`<WAC> display ap all
<WAC> display ap online-fail-record mac 00e0-fcb1-56a0
<WAC> display ip pool interface Vlanif1219 used | include dcd2-fc22-d880
<WAC> display license resource usage
<WAC> display ap global configuration
<WAC> display ap unauthorized record` },
            { tipo: "lista", itens: [
              "<code>display ap online-fail-record</code> mostra o motivo: licença insuficiente, fora da lista branca de SN ou MAC, na lista negra...",
              "AP não autenticado: confirme com <code>ap-confirm</code> ou coloque na lista branca com <code>ap whitelist</code>.",
              "Licença no limite (ex.: 0/256 em ResourceUsage): comprar e carregar nova licença."
            ]},
            { tipo: "lista", titulo: "Causas de falha de acesso do STA", itens: [
              "VLAN de serviço ausente ou errada no perfil VAP.",
              "VLAN pool com VLANs desabilitadas.",
              "Lista negra ou branca de STAs.",
              "Utilização do canal do rádio muito alta (interface aérea ocupada)."
            ]},
            { tipo: "codigo", titulo: "Investigar o acesso do STA", codigo:
`[WAC-wlan] display station online-fail-record all
<WAC> display ip pool interface Vlanif100 used | include dcd2-fc9a-c800
[WAC-wlan] display radio ap-id 0` },
            { tipo: "lista", itens: [
              "Motivos comuns: timeout de autenticação, STA não autenticado, limite de STAs do AP ou do WAC, lista negra global, fora da lista branca global.",
              "VLAN de serviço diferente da de gerenciamento. No <strong>encaminhamento direto</strong>, a VLAN de serviço precisa existir e passar nos equipamentos entre AP e gateway; no <strong>por túnel</strong> com o WAC como DHCP, precisa existir no WAC.",
              "Utilização do canal (CU em <code>display radio</code>) deve ficar <strong>abaixo de 80%</strong>; acima de <strong>85%</strong> a interface aérea é afetada: verifique interferência, carga e broadcast/multicast."
            ]},
            { tipo: "alerta", html: "O material dá dois números para a utilização do canal: “deve ficar abaixo de 80%” e “acima de 85% a transmissão é afetada”, sem dizer o que fazer entre 80% e 85%. Trate essa faixa como sinal de atenção." },
            { tipo: "prova", itens: [
              "Comando para ver por que o STA não acessa: <code>display station online-fail-record</code>.",
              "Por que o AP não entra: <code>display ap online-fail-record</code>."
            ]}
          ]
        }
      ]
    },
//@en:capitulos
    /* ============================== CHAPTER 22 ============================== */
    {
      id: "cap22",
      numero: 22,
      titulo: "Network troubleshooting",
      fonte: "HCIA-Datacom V2.0, course “Network Troubleshooting”",
      introducao: "The general troubleshooting procedure (severity, information collection, locating, fixing, verification), maintenance commands (display, ping, tracert) and typical cases: IP acquisition failure, intra-VLAN communication failure, ping failure, AP onboarding failure and STA access failure.",
      topicos: [
        {
          id: "procedimento",
          titulo: "General troubleshooting procedure",
          blocos: [
            { tipo: "texto", html: "A network fault is when the network stops delivering essential functions and services are affected; for users, anything that disrupts a service is a fault. Common symptoms: alarm, loop, service unreachable, interruption, transient interruption, packet loss, protocol anomaly or flapping, routing anomaly. Categories: hardware, configuration, network, performance, software, interconnection and others." },
            { tipo: "lista", titulo: "Five steps", ordenada: true, itens: [
              "<strong>Determine the severity</strong>: are all users affected? Check other devices attached to the same upper-layer device. Only some? Check the service type and whether affected and normal users are on the same port.",
              "<strong>Collect information</strong>: topology (neighbors and interfaces), status before/after and logs, symptoms and time, hardware model/version/status and <code>display current-configuration</code>.",
              "<strong>Locate the cause</strong>.",
              "<strong>Rectify</strong>: isolate the fault so it does not spread; hardware → reset or replace the part; configuration → fix the data or upgrade the software.",
              "<strong>Verify the service</strong>: confirm it is back, that no new problems appeared, and write the report."
            ]},
            { tipo: "tabela", titulo: "Severity levels", cabecalho: ["Level", "Scope"], linhas: [
              ["Critical", "Large-scale service outage across the whole area"],
              ["Major", "Medium sites or some VIP sites"],
              ["Minor", "Small sites"],
              ["Warning", "Scattered sites or degraded coverage"]
            ]},
            { tipo: "tabela", titulo: "Preliminary locating", cabecalho: ["Symptom", "Likely cause"], linhas: [
              ["Failure on one device", "Terminal or cable, switch port, power supply"],
              ["Failure on several devices", "Faulty upper-layer device or wrong configuration"],
              ["Failure on all devices", "Faulty device or line, network attack"]
            ]},
            { tipo: "definicoes", itens: [
              ["Observation", "Look at alarms, LEDs and visible signs."],
              ["Elimination", "Software: turn off a suspicious function and see if the fault goes away. Hardware: replace the suspicious card."],
              ["Comparison", "Compare with a normal component or situation."],
              ["Swap", "Replace the suspicious component with a good one and compare before and after."]
            ]},
            { tipo: "prova", itens: [
              "Order of the five steps.",
              "Four locating methods: observation, elimination, comparison and swap."
            ]}
          ]
        },
        {
          id: "comandos",
          titulo: "Maintenance commands: display, ping and tracert",
          blocos: [
            { tipo: "tabela", titulo: "display commands", cabecalho: ["Command", "Shows"], linhas: [
              ["display diagnostic-information", "Basic information combining several display commands (version, current-configuration...)"],
              ["display device", "Component types and status"],
              ["display interface", "Interfaces: interconnection faults and packet loss"],
              ["display version", "Version and storage capacity"],
              ["display patch-information", "Installed patch"],
              ["display elabel", "Electronic label (hardware)"],
              ["display health", "Temperature, power modules, fans, power consumption, CPU, memory and storage"],
              ["display cpu-usage / display memory-usage", "CPU / memory usage"],
              ["display current-configuration / display saved-configuration", "Current configuration (accepts regular expressions) / startup configuration"],
              ["display clock", "Date and time"],
              ["display logfile buffer / display diag-logfile buffer", "User / diagnostic logs (in the diagnostic view)"],
              ["display trapbuffer", "Alarms in the trap buffer"],
              ["display ap run-info / display ap all", "AP operation and status"],
              ["display access-user / display station", "Access users"]
            ]},
            { tipo: "codigo", titulo: "ping and tracert", codigo:
`ping [-a source-ip-address | -c count | -f | -s packetsize | -t timeout] host
tracert [ -a source-ip-address | -f first-ttl | -m max-ttl | -q nqueries | -w timeout ] host` },
            { tipo: "tabela", titulo: "Parameters", cabecalho: ["Parameter", "ping", "tracert"], linhas: [
              ["-a", "Source IP (default: outbound interface)", "Source IP"],
              ["-c", "Number of Echo Requests (default <strong>5</strong>)", "—"],
              ["-f", "Do not fragment (larger than MTU = discarded)", "Initial TTL"],
              ["-s", "Echo Request size (excluding IP and ICMP headers)", "—"],
              ["-t", "Reply timeout (default <strong>2 s</strong>)", "—"],
              ["-m", "—", "Maximum TTL"],
              ["-q", "—", "UDP probes per round"],
              ["-w", "—", "Reply timeout (timeout = *)"]
            ]},
            { tipo: "texto", html: "Use <strong>ping</strong> to test connectivity and, if it fails, <strong>tracert</strong> to find where the path breaks." },
            { tipo: "prova", itens: [
              "ping -c defaults to 5 and -t to 2 s.",
              "In tracert, * means a timeout at a hop."
            ]}
          ]
        },
        {
          id: "ip-vlan",
          titulo: "IP acquisition failure and intra-VLAN failure",
          blocos: [
            { tipo: "texto", html: "On a wired network, follow this order: did the terminal get an IP? → can it talk to neighbors on the same subnet (Layer 2)? → can it reach the external network (ping)? On a wireless network, the AP must first be on the WAC; then check the WLAN service." },
            { tipo: "lista", titulo: "Terminal without an IP (DHCP server on the device)", ordenada: true, itens: [
              "<strong>Link</strong> between client and server: physical interface Up with rising errors → replace the cable; VLANIF Down → create the VLAN and allow it on the interfaces.",
              "<strong>DHCP configuration</strong> (global or interface pool): check with <code>display this</code> on the VLANIF.",
              "<strong>Free addresses</strong>: in <code>display ip pool</code>, if <strong>Idle = 0</strong> the pool is exhausted."
            ]},
            { tipo: "codigo", titulo: "Checks", codigo:
`[HUAWEI] display interface brief | include up
[HUAWEI] interface vlanif 10
[HUAWEI-Vlanif10] display this
<HUAWEI> display ip pool interface vlanif10` },
            { tipo: "tabela", titulo: "Pool with no free addresses", cabecalho: ["Solution", "Interface pool", "Global pool"], linhas: [
              ["More addresses", "Shorter mask; more VLANs (more pools); more DHCP servers", "Same"],
              ["Shorter lease", "<code>dhcp server lease</code> in the interface view", "<code>lease</code> in the global pool view"]
            ]},
            { tipo: "lista", titulo: "Users in the same VLAN cannot communicate", itens: [
              "Causes: link failure, interface shut down or damaged, wrong MAC learned, port isolation, wrong static ARP on the host, wrong interface–MAC mapping.",
              "Steps: inbound and outbound interfaces <strong>Up</strong> → VLAN <strong>created</strong> (<code>display vlan 10</code>) → interfaces <strong>in the VLAN</strong> with the right type → STP state <strong>FORWARDING</strong> (<code>display stp brief</code>)."
            ]},
            { tipo: "prova", itens: [
              "Idle = 0 in display ip pool = exhausted pool.",
              "In the same VLAN, a port in STP DISCARDING drops the packets."
            ]}
          ]
        },
        {
          id: "ping",
          titulo: "Ping failure between neighbors",
          blocos: [
            { tipo: "texto", html: "Possible causes: wrong ping parameters, wrong configuration, abnormal physical link, routing issues, wrong ARP, the peer IP on a blacklist, abnormal sending or receiving. The material focuses on ping between <strong>directly connected</strong> devices." },
            { tipo: "lista", titulo: "Checks in order", ordenada: true, itens: [
              "<strong>Configuration</strong>: is the PC's IP on the same network as the VLANIF of its VLAN? Between devices, the same port types and VLANs at both ends and VLANIFs on the same network (<code>display port vlan</code>, <code>display ip interface brief</code>).",
              "<strong>Physical link</strong>: right cable and port; the VLANIF must be Up (if it is Down, no port in the VLAN is Up). With everything Up, see whether STP or Smart Link blocked the port (DISCARDING).",
              "<strong>Routes</strong>: terminal with the right gateway; device with a return route (<code>display ip routing-table 192.168.1.11</code>; Proto Direct = direct route).",
              "<strong>ARP</strong>: did <code>display arp</code> learn the neighbor? Is the MAC's interface in <code>display mac-address</code> the same as the ARP entry's? If not, look for a loop or MAC conflict."
            ]},
            { tipo: "codigo", titulo: "Commands used", codigo:
`<HUAWEI> display port vlan
<HUAWEI> display ip interface brief
<HUAWEI> display interface brief
<HUAWEI> display stp brief
<HUAWEI> display ip routing-table 192.168.1.11
<HUAWEI> display arp | include 192.168.1.11
<HUAWEI> display mac-address 4c1f-cc2f-3634` },
            { tipo: "prova", itens: [
              "Order: configuration → link → routes → ARP.",
              "VLANIF Down = no port in the VLAN is Up."
            ]}
          ]
        },
        {
          id: "wlan",
          titulo: "AP onboarding failure and STA access failure",
          blocos: [
            { tipo: "lista", titulo: "Causes of AP onboarding failure", itens: [
              "The AP has no IP or a wrong static IP.",
              "The network between AP and WAC is broken by a wrong configuration.",
              "MAC or SN authentication failure.",
              "The number of APs has reached the <strong>license</strong> limit.",
              "Faulty AP."
            ]},
            { tipo: "tabela", titulo: "AP states in display ap all", cabecalho: ["State", "Meaning"], linhas: [
              ["normal (nor)", "AP online"],
              ["standby", "AP on the standby WAC"],
              ["idle", "Initial state (e.g. added offline); check the physical connection"],
              ["download", "AP upgrading; wait"],
              ["fault", "The AP failed to go online"],
              ["unauth", "Authentication failed"],
              ["committing", "The WAC is delivering services"],
              ["config-failed", "Initial configuration failed"],
              ["name-conflicted", "Duplicate name"],
              ["ver-mismatch", "AP version incompatible with the WAC's"]
            ]},
            { tipo: "codigo", titulo: "Investigate AP onboarding", codigo:
`<WAC> display ap all
<WAC> display ap online-fail-record mac 00e0-fcb1-56a0
<WAC> display ip pool interface Vlanif1219 used | include dcd2-fc22-d880
<WAC> display license resource usage
<WAC> display ap global configuration
<WAC> display ap unauthorized record` },
            { tipo: "lista", itens: [
              "<code>display ap online-fail-record</code> shows the reason: insufficient license, not on the SN or MAC whitelist, on the blacklist...",
              "Unauthenticated AP: confirm it with <code>ap-confirm</code> or whitelist it with <code>ap whitelist</code>.",
              "License at the limit (e.g. 0/256 in ResourceUsage): buy and load a new license."
            ]},
            { tipo: "lista", titulo: "Causes of STA access failure", itens: [
              "Missing or wrong service VLAN in the VAP profile.",
              "VLAN pool with disabled VLANs.",
              "STA blacklist or whitelist.",
              "Radio channel utilization too high (busy air interface)."
            ]},
            { tipo: "codigo", titulo: "Investigate STA access", codigo:
`[WAC-wlan] display station online-fail-record all
<WAC> display ip pool interface Vlanif100 used | include dcd2-fc9a-c800
[WAC-wlan] display radio ap-id 0` },
            { tipo: "lista", itens: [
              "Common reasons: authentication timeout, STA not authenticated, AP or WAC STA limit, global blacklist, not on the global whitelist.",
              "Service VLAN different from the management VLAN. With <strong>direct forwarding</strong>, the service VLAN must exist and pass on the devices between the AP and the gateway; with <strong>tunnel forwarding</strong> and the WAC as DHCP server, it must exist on the WAC.",
              "Channel utilization (CU in <code>display radio</code>) should stay <strong>below 80%</strong>; above <strong>85%</strong> the air interface is affected: check interference, load and broadcast/multicast."
            ]},
            { tipo: "alerta", html: "The material gives two numbers for channel utilization: “should stay below 80%” and “above 85% transmission is affected”, without saying what to do between 80% and 85%. Treat that range as a warning sign." },
            { tipo: "prova", itens: [
              "Command to see why a STA cannot access: <code>display station online-fail-record</code>.",
              "Why the AP will not go online: <code>display ap online-fail-record</code>."
            ]}
          ]
        }
      ]
    },
//@pt:flashcards
    // Capítulo 22
    { id: "c22-f01", cap: "cap22", topico: "procedimento", frente: "Cinco passos do troubleshooting?", verso: "Determinar a gravidade, coletar informações, localizar a causa, corrigir e verificar o serviço." },
    { id: "c22-f02", cap: "cap22", topico: "procedimento", frente: "Quatro níveis de gravidade de falha?", verso: "Crítico, grave (major), leve (minor) e aviso (warning)." },
    { id: "c22-f03", cap: "cap22", topico: "procedimento", frente: "Quatro métodos para localizar falhas?", verso: "Observação, eliminação, comparação e troca (swap)." },
    { id: "c22-f04", cap: "cap22", topico: "procedimento", frente: "Falha em todos os dispositivos: causa provável?", verso: "Dispositivo ou linha com falha, ou ataque à rede." },
    { id: "c22-f05", cap: "cap22", topico: "procedimento", frente: "O que fazer primeiro ao corrigir uma falha?", verso: "Isolar a falha para não espalhar; depois corrigir (hardware: reiniciar ou trocar; configuração: corrigir ou atualizar)." },
    { id: "c22-f06", cap: "cap22", topico: "comandos", frente: "O que mostra display health?", verso: "Temperatura, fontes, ventiladores, consumo, CPU, memória e armazenamento." },
    { id: "c22-f07", cap: "cap22", topico: "comandos", frente: "Valores padrão de ping -c e -t?", verso: "-c: 5 pacotes. -t: 2 segundos de timeout." },
    { id: "c22-f08", cap: "cap22", topico: "comandos", frente: "O que significa * na saída do tracert?", verso: "Timeout da resposta naquele salto." },
    { id: "c22-f09", cap: "cap22", topico: "ip-vlan", frente: "Três causas de terminal sem IP com servidor DHCP no dispositivo?", verso: "Link anormal entre cliente e servidor, configuração DHCP errada e pool sem endereços livres." },
    { id: "c22-f10", cap: "cap22", topico: "ip-vlan", frente: "Como saber se o pool DHCP acabou?", verso: "Em display ip pool, o campo Idle igual a 0." },
    { id: "c22-f11", cap: "cap22", topico: "ip-vlan", frente: "Como resolver pool DHCP sem endereços?", verso: "Aumentar o número de endereços (máscara menor, mais VLANs/pools, mais servidores) ou reduzir o lease." },
    { id: "c22-f12", cap: "cap22", topico: "ip-vlan", frente: "Sequência para falha de comunicação na mesma VLAN?", verso: "Interfaces Up → VLAN criada → interfaces na VLAN com o tipo certo → STP em FORWARDING." },
    { id: "c22-f13", cap: "cap22", topico: "ping", frente: "Ordem de verificação numa falha de ping entre vizinhos?", verso: "Configuração → link físico → rotas → ARP." },
    { id: "c22-f14", cap: "cap22", topico: "ping", frente: "O que indica uma VLANIF Down?", verso: "Que nenhuma porta membro da VLAN está Up." },
    { id: "c22-f15", cap: "cap22", topico: "ping", frente: "ARP aprendido, mas o MAC aparece em outra interface: o que suspeitar?", verso: "Loop ou conflito de endereço MAC." },
    { id: "c22-f16", cap: "cap22", topico: "wlan", frente: "Cinco causas de AP que não entra no WAC?", verso: "Sem IP, rede AP–WAC interrompida, falha de autenticação MAC/SN, licença no limite e AP com defeito." },
    { id: "c22-f17", cap: "cap22", topico: "wlan", frente: "Comando para ver por que o AP não entrou?", verso: "display ap online-fail-record." },
    { id: "c22-f18", cap: "cap22", topico: "wlan", frente: "Comando para ver por que o STA não acessou?", verso: "display station online-fail-record." },
    { id: "c22-f19", cap: "cap22", topico: "wlan", frente: "Limite recomendado de utilização do canal do AP?", verso: "Abaixo de 80%; acima de 85% a interface aérea é afetada." },
//@en:flashcards
    // Chapter 22
    { id: "c22-f01", cap: "cap22", topico: "procedimento", frente: "Five troubleshooting steps?", verso: "Determine severity, collect information, locate the cause, rectify and verify the service." },
    { id: "c22-f02", cap: "cap22", topico: "procedimento", frente: "Four fault severity levels?", verso: "Critical, major, minor and warning." },
    { id: "c22-f03", cap: "cap22", topico: "procedimento", frente: "Four methods for locating faults?", verso: "Observation, elimination, comparison and swap." },
    { id: "c22-f04", cap: "cap22", topico: "procedimento", frente: "Failure on all devices: likely cause?", verso: "A faulty device or line, or a network attack." },
    { id: "c22-f05", cap: "cap22", topico: "procedimento", frente: "What do you do first when rectifying a fault?", verso: "Isolate it so it does not spread; then fix it (hardware: reset or replace; configuration: correct or upgrade)." },
    { id: "c22-f06", cap: "cap22", topico: "comandos", frente: "What does display health show?", verso: "Temperature, power modules, fans, power consumption, CPU, memory and storage." },
    { id: "c22-f07", cap: "cap22", topico: "comandos", frente: "Default values of ping -c and -t?", verso: "-c: 5 packets. -t: 2-second timeout." },
    { id: "c22-f08", cap: "cap22", topico: "comandos", frente: "What does * mean in tracert output?", verso: "A reply timeout at that hop." },
    { id: "c22-f09", cap: "cap22", topico: "ip-vlan", frente: "Three causes of a terminal without an IP with the DHCP server on the device?", verso: "Abnormal link between client and server, wrong DHCP configuration and a pool with no free addresses." },
    { id: "c22-f10", cap: "cap22", topico: "ip-vlan", frente: "How do you know the DHCP pool is exhausted?", verso: "In display ip pool, the Idle field equals 0." },
    { id: "c22-f11", cap: "cap22", topico: "ip-vlan", frente: "How do you fix a DHCP pool with no addresses?", verso: "Increase the number of addresses (shorter mask, more VLANs/pools, more servers) or shorten the lease." },
    { id: "c22-f12", cap: "cap22", topico: "ip-vlan", frente: "Sequence for an intra-VLAN communication failure?", verso: "Interfaces Up → VLAN created → interfaces in the VLAN with the right type → STP in FORWARDING." },
    { id: "c22-f13", cap: "cap22", topico: "ping", frente: "Order of checks for a ping failure between neighbors?", verso: "Configuration → physical link → routes → ARP." },
    { id: "c22-f14", cap: "cap22", topico: "ping", frente: "What does a VLANIF in Down state indicate?", verso: "That no member port of the VLAN is Up." },
    { id: "c22-f15", cap: "cap22", topico: "ping", frente: "ARP learned, but the MAC shows on another interface: what should you suspect?", verso: "A loop or a MAC address conflict." },
    { id: "c22-f16", cap: "cap22", topico: "wlan", frente: "Five causes of an AP that does not go online on the WAC?", verso: "No IP, broken AP–WAC network, MAC/SN authentication failure, license limit reached and faulty AP." },
    { id: "c22-f17", cap: "cap22", topico: "wlan", frente: "Command to see why the AP did not go online?", verso: "display ap online-fail-record." },
    { id: "c22-f18", cap: "cap22", topico: "wlan", frente: "Command to see why the STA failed to access?", verso: "display station online-fail-record." },
    { id: "c22-f19", cap: "cap22", topico: "wlan", frente: "Recommended limit for AP channel utilization?", verso: "Below 80%; above 85% the air interface is affected." },
//@pt:questoes
    // Capítulo 22
    { id: "c22-q01", cap: "cap22", topico: "wlan", tipo: "unica", fonte: "Quiz do material",
      enunciado: "Qual comando é usado nos WACs Huawei para ver as causas de falha de acesso de STAs?",
      opcoes: ["display ap online-fail-record", "display vap create-fail-record", "display station offline-record", "display station online-fail-record"], correta: [3],
      explicacao: "display station online-fail-record mostra a distribuição e os registros recentes de falhas de acesso de STAs. display ap online-fail-record é para APs." },
    { id: "c22-q02", cap: "cap22", topico: "procedimento", tipo: "unica", fonte: "Gerada a partir do material",
      enunciado: "Qual é o primeiro passo do procedimento geral de troubleshooting?",
      opcoes: ["Coletar informações", "Determinar a gravidade da falha", "Trocar o hardware suspeito", "Verificar o serviço"], correta: [1],
      explicacao: "Ordem: determinar a gravidade → coletar informações → localizar a causa → corrigir → verificar o serviço." },
    { id: "c22-q03", cap: "cap22", topico: "procedimento", tipo: "multipla", fonte: "Gerada a partir do material",
      enunciado: "Quais são métodos de localização de falhas citados no material?",
      opcoes: ["Observação", "Eliminação", "Comparação", "Troca (swap)"], correta: [0, 1, 2, 3],
      explicacao: "Os quatro: observação, eliminação, comparação e troca." },
    { id: "c22-q04", cap: "cap22", topico: "comandos", tipo: "lacuna", fonte: "Gerada a partir do material",
      enunciado: "O número padrão de pacotes ICMP Echo Request enviados pelo comando ping (parâmetro -c) é ______.",
      correta: ["5", "cinco"],
      explicacao: "-c padrão 5; o timeout (-t) padrão é 2 segundos." },
    { id: "c22-q05", cap: "cap22", topico: "comandos", tipo: "unica", fonte: "Gerada a partir do material",
      enunciado: "Qual comando mostra temperatura, fontes, ventiladores, CPU, memória e armazenamento do dispositivo?",
      opcoes: ["display device", "display health", "display elabel", "display clock"], correta: [1],
      explicacao: "display health. display device mostra componentes; display elabel, a etiqueta eletrônica; display clock, a hora." },
    { id: "c22-q06", cap: "cap22", topico: "ip-vlan", tipo: "vf", fonte: "Gerada a partir do material",
      enunciado: "Se em <code>display ip pool</code> o campo Idle for 0, o pool de endereços do servidor DHCP está esgotado.",
      correta: true,
      explicacao: "Verdadeiro. Soluções: aumentar os endereços ou reduzir o lease." },
    { id: "c22-q07", cap: "cap22", topico: "ip-vlan", tipo: "unica", fonte: "Gerada a partir do material",
      enunciado: "Dois PCs da VLAN 10 não se comunicam; as interfaces estão Up, a VLAN existe e as portas estão nela. O que verificar em seguida?",
      opcoes: ["O estado STP das interfaces (deve ser FORWARDING)", "A licença do WAC", "O lease do DHCP", "O código do país"], correta: [0],
      explicacao: "Último passo do fluxo: se o STP estiver ativo, as interfaces precisam estar em FORWARDING; em DISCARDING os pacotes são descartados." },
    { id: "c22-q08", cap: "cap22", topico: "ping", tipo: "unica", fonte: "Gerada a partir do material",
      enunciado: "Na falha de ping entre vizinhos, qual é a ordem de verificação do material?",
      opcoes: ["ARP → rotas → link → configuração", "Configuração → link → rotas → ARP", "Link → ARP → configuração → rotas", "Rotas → configuração → ARP → link"], correta: [1],
      explicacao: "Configuração → link físico → rotas → ARP." },
    { id: "c22-q09", cap: "cap22", topico: "wlan", tipo: "unica", fonte: "Gerada a partir do material",
      enunciado: "Em <code>display ap all</code>, um AP aparece com estado ver-mismatch. O que isso indica?",
      opcoes: ["O AP está em upgrade", "A versão do AP não é compatível com a do WAC", "O nome do AP está repetido", "O AP está no WAC reserva"], correta: [1],
      explicacao: "ver-mismatch = versões incompatíveis. download = upgrade; name-conflicted = nome repetido; standby = WAC reserva." },
    { id: "c22-q10", cap: "cap22", topico: "wlan", tipo: "multipla", fonte: "Gerada a partir do material",
      enunciado: "Quais são causas de falha de entrada de AP no WAC?",
      opcoes: ["AP sem IP", "Falha de autenticação por MAC ou SN", "Número de APs no limite da licença", "SSID oculto"], correta: [0, 1, 2],
      explicacao: "SSID oculto afeta a descoberta pelos STAs, não a entrada do AP. As outras causas estão no material, junto com rede AP–WAC interrompida e AP com defeito." },
    { id: "c22-q11", cap: "cap22", topico: "wlan", tipo: "lacuna", fonte: "Gerada a partir do material",
      enunciado: "Para deixar entrar um AP que falhou na autenticação, pode-se confirmá-lo com o comando ______ ou colocá-lo na lista branca.",
      correta: ["ap-confirm"],
      explicacao: "<code>ap-confirm</code> confirma o AP não autorizado; <code>ap whitelist</code> o coloca na lista branca." },
//@en:questoes
    // Chapter 22
    { id: "c22-q01", cap: "cap22", topico: "wlan", tipo: "unica", fonte: "Material quiz",
      enunciado: "Which command is used on Huawei WACs to check the causes of STA access failures?",
      opcoes: ["display ap online-fail-record", "display vap create-fail-record", "display station offline-record", "display station online-fail-record"], correta: [3],
      explicacao: "display station online-fail-record shows the distribution and recent records of STA access failures. display ap online-fail-record is for APs." },
    { id: "c22-q02", cap: "cap22", topico: "procedimento", tipo: "unica", fonte: "Generated from the material",
      enunciado: "What is the first step of the general troubleshooting procedure?",
      opcoes: ["Collect information", "Determine the fault severity", "Replace the suspicious hardware", "Verify the service"], correta: [1],
      explicacao: "Order: determine severity → collect information → locate the cause → rectify → verify the service." },
    { id: "c22-q03", cap: "cap22", topico: "procedimento", tipo: "multipla", fonte: "Generated from the material",
      enunciado: "Which are fault-locating methods mentioned in the material?",
      opcoes: ["Observation", "Elimination", "Comparison", "Swap"], correta: [0, 1, 2, 3],
      explicacao: "All four: observation, elimination, comparison and swap." },
    { id: "c22-q04", cap: "cap22", topico: "comandos", tipo: "lacuna", fonte: "Generated from the material",
      enunciado: "The default number of ICMP Echo Request packets sent by the ping command (parameter -c) is ______.",
      correta: ["5", "five"],
      explicacao: "-c defaults to 5; the timeout (-t) defaults to 2 seconds." },
    { id: "c22-q05", cap: "cap22", topico: "comandos", tipo: "unica", fonte: "Generated from the material",
      enunciado: "Which command shows the device's temperature, power modules, fans, CPU, memory and storage?",
      opcoes: ["display device", "display health", "display elabel", "display clock"], correta: [1],
      explicacao: "display health. display device shows components; display elabel, the electronic label; display clock, the time." },
    { id: "c22-q06", cap: "cap22", topico: "ip-vlan", tipo: "vf", fonte: "Generated from the material",
      enunciado: "If the Idle field in <code>display ip pool</code> is 0, the DHCP server's address pool is exhausted.",
      correta: true,
      explicacao: "True. Solutions: increase the addresses or shorten the lease." },
    { id: "c22-q07", cap: "cap22", topico: "ip-vlan", tipo: "unica", fonte: "Generated from the material",
      enunciado: "Two PCs in VLAN 10 cannot communicate; the interfaces are Up, the VLAN exists and the ports are in it. What should be checked next?",
      opcoes: ["The interfaces' STP state (it must be FORWARDING)", "The WAC license", "The DHCP lease", "The country code"], correta: [0],
      explicacao: "Last step of the flow: if STP is enabled, the interfaces must be in FORWARDING; in DISCARDING the packets are dropped." },
    { id: "c22-q08", cap: "cap22", topico: "ping", tipo: "unica", fonte: "Generated from the material",
      enunciado: "For a ping failure between neighbors, what is the material's order of checks?",
      opcoes: ["ARP → routes → link → configuration", "Configuration → link → routes → ARP", "Link → ARP → configuration → routes", "Routes → configuration → ARP → link"], correta: [1],
      explicacao: "Configuration → physical link → routes → ARP." },
    { id: "c22-q09", cap: "cap22", topico: "wlan", tipo: "unica", fonte: "Generated from the material",
      enunciado: "In <code>display ap all</code>, an AP shows the state ver-mismatch. What does it indicate?",
      opcoes: ["The AP is upgrading", "The AP version is not compatible with the WAC's", "The AP name is duplicated", "The AP is on the standby WAC"], correta: [1],
      explicacao: "ver-mismatch = incompatible versions. download = upgrade; name-conflicted = duplicate name; standby = standby WAC." },
    { id: "c22-q10", cap: "cap22", topico: "wlan", tipo: "multipla", fonte: "Generated from the material",
      enunciado: "Which are causes of an AP failing to go online on the WAC?",
      opcoes: ["The AP has no IP", "MAC or SN authentication failure", "The number of APs is at the license limit", "Hidden SSID"], correta: [0, 1, 2],
      explicacao: "A hidden SSID affects discovery by STAs, not AP onboarding. The other causes are in the material, along with a broken AP–WAC network and a faulty AP." },
    { id: "c22-q11", cap: "cap22", topico: "wlan", tipo: "lacuna", fonte: "Generated from the material",
      enunciado: "To let in an AP that failed authentication, you can confirm it with the command ______ or add it to the whitelist.",
      correta: ["ap-confirm"],
      explicacao: "<code>ap-confirm</code> confirms the unauthorized AP; <code>ap whitelist</code> adds it to the whitelist." },
//@pt:glossario
    { termo: "Troubleshooting", nome: "Solução de problemas de rede", definicao: "Procedimento em cinco passos: gravidade, coleta de informações, localização, correção e verificação.", cap: "cap22" },
    { termo: "CU", nome: "Channel Utilization", definicao: "Utilização do canal do rádio em display radio; ideal abaixo de 80%, problemas acima de 85%.", cap: "cap22" },
//@en:glossario
    { termo: "Troubleshooting", nome: "Network troubleshooting", definicao: "A five-step procedure: severity, information collection, locating, rectification and verification.", cap: "cap22" },
    { termo: "CU", nome: "Channel Utilization", definicao: "Radio channel utilization in display radio; ideally below 80%, problems above 85%.", cap: "cap22" },
//@pt:comandos
    { tema: "Troubleshooting", cap: "cap22", itens: [
      { cmd: "display diagnostic-information", desc: "Informação de diagnóstico consolidada." },
      { cmd: "display health", desc: "Temperatura, fontes, ventiladores, CPU, memória, storage." },
      { cmd: "display interface brief | include up", desc: "Interfaces Up e contadores de erro." },
      { cmd: "display ip pool interface vlanif10", desc: "Pool DHCP (Idle = endereços livres)." },
      { cmd: "display port vlan", desc: "Tipo de porta, PVID e VLANs permitidas." },
      { cmd: "display arp | include 192.168.1.11", desc: "Entrada ARP do vizinho." },
      { cmd: "display mac-address 4c1f-cc2f-3634", desc: "Interface em que o MAC foi aprendido." },
      { cmd: "display trapbuffer", desc: "Alarmes no buffer de traps." },
      { cmd: "display ap online-fail-record mac 00e0-fcb1-56a0", desc: "Motivo de o AP não entrar no WAC." },
      { cmd: "display license resource usage", desc: "Uso da licença de APs." },
      { cmd: "display ap unauthorized record", desc: "APs que falharam na autenticação." },
      { cmd: "ap-confirm", desc: "Confirma um AP não autorizado." },
      { cmd: "display station online-fail-record all", desc: "Motivos de falha de acesso de STAs." },
      { cmd: "display radio ap-id 0", desc: "Rádios do AP e utilização do canal (CU)." }
    ]},
//@en:comandos
    { tema: "Troubleshooting", cap: "cap22", itens: [
      { cmd: "display diagnostic-information", desc: "Consolidated diagnostic information." },
      { cmd: "display health", desc: "Temperature, power, fans, CPU, memory, storage." },
      { cmd: "display interface brief | include up", desc: "Up interfaces and error counters." },
      { cmd: "display ip pool interface vlanif10", desc: "DHCP pool (Idle = free addresses)." },
      { cmd: "display port vlan", desc: "Port type, PVID and allowed VLANs." },
      { cmd: "display arp | include 192.168.1.11", desc: "The neighbor's ARP entry." },
      { cmd: "display mac-address 4c1f-cc2f-3634", desc: "Interface where the MAC was learned." },
      { cmd: "display trapbuffer", desc: "Alarms in the trap buffer." },
      { cmd: "display ap online-fail-record mac 00e0-fcb1-56a0", desc: "Why the AP did not go online on the WAC." },
      { cmd: "display license resource usage", desc: "AP license usage." },
      { cmd: "display ap unauthorized record", desc: "APs that failed authentication." },
      { cmd: "ap-confirm", desc: "Confirms an unauthorized AP." },
      { cmd: "display station online-fail-record all", desc: "Reasons for STA access failures." },
      { cmd: "display radio ap-id 0", desc: "AP radios and channel utilization (CU)." }
    ]},
//@pt:comparacoes
    { titulo: "Roteiros de troubleshooting", cap: "cap22", cabecalho: ["Falha", "Ordem de verificação"], linhas: [
      ["Terminal sem IP", "Link cliente–servidor → configuração DHCP → endereços livres (Idle)"],
      ["Mesma VLAN sem comunicação", "Interfaces Up → VLAN criada → portas na VLAN → STP FORWARDING"],
      ["Ping entre vizinhos", "Configuração → link físico → rotas → ARP"],
      ["AP não entra", "Estado do AP → IP → rede AP–WAC → autenticação → licença → defeito"],
      ["STA não acessa", "Motivo registrado → IP do STA → utilização do canal → fila do driver → rede intermediária"]
    ]},
//@en:comparacoes
    { titulo: "Troubleshooting roadmaps", cap: "cap22", cabecalho: ["Fault", "Order of checks"], linhas: [
      ["Terminal without IP", "Client–server link → DHCP configuration → free addresses (Idle)"],
      ["No communication in the same VLAN", "Interfaces Up → VLAN created → ports in the VLAN → STP FORWARDING"],
      ["Ping between neighbors", "Configuration → physical link → routes → ARP"],
      ["AP does not go online", "AP state → IP → AP–WAC network → authentication → license → faulty device"],
      ["STA cannot access", "Recorded reason → STA IP → channel utilization → driver queue → intermediate network"]
    ]},
